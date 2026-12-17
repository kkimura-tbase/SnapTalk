import { topics } from "./topics.js?v=6";

export const durations = new Map([[30,"30秒"],[60,"1分"],[90,"1分30秒"],[120,"2分"],[180,"3分"],[300,"5分"],[0,"制限なし"]]);
export const formatTime = seconds => `${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,"0")}`;
export function remaining(s,now=Date.now()) {
  if(s.phase!=="prep" || !s.duration) return null;
  return Math.min(s.duration,Math.max(0,Math.ceil((s.until-now)/1000)));
}
export const phases = ["choose","stance","prep","claim","counter","reply","review"];
export const other = seat => seat === "host" ? "guest" : "host";
export const drills = [
  ["claim","主張全体","claim"], ["reason","理由","claim"], ["example","具体例","claim"],
  ["counter","反論","counter"], ["reply","切り返し","reply"]
];
export const drill = id => drills.find(([key])=>id===key);
export const targets = ["主張","理由","具体例"];
const seats = ["host","guest"];
export const initial = () => ({
  rev: 0, round: 1, phase: "choose", speaker: "guest", topic: -1,
  previous: -1, stance: "", duration: 60, until: 0, ready: [],
  run: 0, show: [], request: null, drill: "", target: -1
});
export function validState(s) {
  return s && Number.isSafeInteger(s.rev) && s.rev >= 0 && [1,2].includes(s.round)
    && phases.includes(s.phase) && s.speaker === (s.round === 1 ? "guest" : "host")
    && Number.isInteger(s.previous) && s.previous >= -1 && s.previous < topics.length
    && (s.phase === "choose" ? s.topic === -1 && s.stance === "" :
      Number.isInteger(s.topic) && !!topics[s.topic] && (s.phase==="stance" ? s.stance==="" : ["pro","con"].includes(s.stance)))
    && durations.has(s.duration) && Number.isSafeInteger(s.until)
    && (s.phase==="prep" && s.duration ? s.until>0 : s.until===0) && Array.isArray(s.ready)
    && s.ready.length <= 1 && s.ready.every(x=>seats.includes(x))
    && Number.isSafeInteger(s.run) && s.run>=0 && s.run<=s.rev
    && Number.isInteger(s.target) && s.target>=-1 && s.target<targets.length
    && Array.isArray(s.show) && s.show.length<=2 && new Set(s.show).size===s.show.length && s.show.every(x=>seats.includes(x))
    && (s.drill==="" || (!!drill(s.drill) && drill(s.drill)[2]===s.phase))
    && (s.request===null || (s.phase==="review" && seats.includes(s.request.by) && !!drill(s.request.id)))
    && (!s.show.length || s.phase==="review" || !!s.drill)
    && (!s.ready.length || (s.phase==="review" && !s.request));
}
export function owner(s) {
  if (s.phase === "review") return null;
  return ["choose","counter"].includes(s.phase) ? other(s.speaker) : s.speaker;
}
// Only the room creator advances this state. A repeated or out-of-turn action is ignored.
export function advance(s, seat, a, now = Date.now()) {
  if (!["host","guest"].includes(seat) || !a) return s;
  // Both devices can confirm the same review step at nearly the same time.
  const simultaneous = s.phase==="review" && !s.request && a.rev===s.rev-1 &&
    ((a.kind==="ready" && s.ready.includes(other(seat))) ||
     (a.kind==="share" && s.show.includes(other(seat))));
  if (s.rev !== a.rev && !simultaneous) return s;
  const changed = fields => ({...s, ...fields, rev:s.rev+1});
  if (s.phase === "review") {
    // Only permissions enter the synchronized game state, never free text.
    if(a.kind==="share" && !s.show.includes(seat))
      return changed({show:[...s.show,seat]});
    if(a.kind==="unshare" && s.show.length===1 && s.show[0]===seat)
      return changed({show:[]});
    if(s.request){
      if(a.kind==="cancel")return changed({request:null});
      if(a.kind!=="accept" || seat===s.request.by)return s;
      const id=s.request.id;
      return changed({phase:drill(id)[2],drill:id,request:null});
    }
    if(a.kind==="offer" && drill(a.id))
      return changed({request:{id:a.id,by:seat},ready:[]});
    if(a.kind==="wait" && s.ready.includes(seat))return changed({ready:[]});
    if(a.kind!=="ready" || s.ready.includes(seat))return s;
    if(!s.ready.length)return changed({ready:[seat]});
    return changed({...initial(), duration:s.duration, round:s.round===1?2:1, speaker:other(s.speaker), previous:s.topic});
  }
  if (a.kind === "time" && seat === "host" && s.phase === "prep" && s.duration>0 && now >= s.until) {
    return changed({phase:"claim",until:0});
  }
  if (s.phase === "stance" && a.kind === "repick" && seat === other(s.speaker)) {
    return changed({phase:"choose",topic:-1});
  }
  if (seat !== owner(s)) return s;
  if (s.phase === "choose") {
    if (a.kind !== "pick" || !Number.isInteger(a.topic) || !topics[a.topic]
      || (s.round===2 && s.previous===a.topic)) return s;
    return changed({phase:"stance",topic:a.topic});
  }
  if (s.phase === "stance") {
    if (a.kind !== "side" || !["pro","con"].includes(a.stance)) return s;
    const duration=a.duration===undefined ? s.duration : a.duration;
    if(!durations.has(duration)) return s;
    return changed({phase:"prep",run:s.rev+1,stance:a.stance,duration,until:duration ? now+duration*1000 : 0});
  }
  if (s.phase === "prep" && a.kind === "retime") {
    if(!durations.has(a.duration)) return s;
    return changed({duration:a.duration,until:a.duration ? now+a.duration*1000 : 0});
  }
  if (s.phase === "prep" && a.kind === "rethink") {
    return changed({phase:"stance",stance:"",until:0});
  }
  if (a.kind !== "next") return s;
  if(s.drill)return changed({phase:"review",drill:""});
  const target=s.phase==="counter" && Number.isInteger(a.target) && targets[a.target] ? a.target : s.target;
  return changed({phase:phases[phases.indexOf(s.phase)+1],until:0,target});
}
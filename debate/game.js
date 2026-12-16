import { topics } from "./topics.js?v=5";

export const durations = new Map([[30,"30秒"],[60,"1分"],[90,"1分30秒"],[120,"2分"],[180,"3分"],[300,"5分"],[0,"制限なし"]]);
export const formatTime = seconds => `${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,"0")}`;
export function remaining(s,now=Date.now()) {
  if(s.phase!=="prep" || !s.duration) return null;
  return Math.min(s.duration,Math.max(0,Math.ceil((s.until-now)/1000)));
}
export const phases = ["choose","stance","prep","claim","counter","reply","review"];
export const other = seat => seat === "host" ? "guest" : "host";
export const initial = () => ({
  rev: 0, round: 1, phase: "choose", speaker: "guest", topic: -1,
  previous: -1, stance: "", duration: 60, until: 0, ready: []
});
export function validState(s) {
  return s && Number.isSafeInteger(s.rev) && s.rev >= 0 && [1,2].includes(s.round)
    && phases.includes(s.phase) && s.speaker === (s.round === 1 ? "guest" : "host")
    && Number.isInteger(s.previous) && s.previous >= -1 && s.previous < topics.length
    && (s.phase === "choose" ? s.topic === -1 && s.stance === "" :
      Number.isInteger(s.topic) && !!topics[s.topic] && (s.phase==="stance" ? s.stance==="" : ["pro","con"].includes(s.stance)))
    && durations.has(s.duration) && Number.isSafeInteger(s.until)
    && (s.phase==="prep" && s.duration ? s.until>0 : s.until===0) && Array.isArray(s.ready)
    && s.ready.length <= 1 && s.ready.every(x => ["host","guest"].includes(x));
}
export function owner(s) {
  if (s.phase === "review") return null;
  return ["choose","counter"].includes(s.phase) ? other(s.speaker) : s.speaker;
}
// Only the room creator advances this state. A repeated or out-of-turn action is ignored.
export function advance(s, seat, a, now = Date.now()) {
  if (!["host","guest"].includes(seat) || !a) return s;
  // Both students can tap "ready" before either sees the other student's action.
  const simultaneous = a.kind === "ready" && s.phase === "review"
    && s.ready[0] === other(seat) && a.rev === s.rev - 1;
  if (s.rev !== a.rev && !simultaneous) return s;
  const changed = fields => ({...s, ...fields, rev:s.rev+1});
  if (s.phase === "review") {
    if (a.kind !== "ready" || s.ready.includes(seat)) return s;
    if (!s.ready.length) return changed({ready:[seat]});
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
    return changed({phase:"prep",stance:a.stance,duration,until:duration ? now+duration*1000 : 0});
  }
  if (s.phase === "prep" && a.kind === "retime") {
    if(!durations.has(a.duration)) return s;
    return changed({duration:a.duration,until:a.duration ? now+a.duration*1000 : 0});
  }
  if (s.phase === "prep" && a.kind === "rethink") {
    return changed({phase:"stance",stance:"",until:0});
  }
  if (a.kind !== "next") return s;
  return changed({phase:phases[phases.indexOf(s.phase)+1],until:0});
}
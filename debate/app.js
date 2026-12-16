import { topics } from "./topics.js?v=4";
import { initial, advance, validState, owner, other, remaining, formatTime } from "./game.js?v=4";
import { Room, newCode, newKey } from "./room.js?v=4";
import * as ui from "./view.js?v=4";

const $ = s=>document.querySelector(s);
const root=$("#app"), dialog=$("#modal");
const storage="snaptalk-mini-debate-v4";
let session=null, game=initial(), room=null, status="home", error="";
let memos={1:{},2:{}}, option=1, covered=false;
let pending=false, offset=0, messageTimer, pendingTimer, guard=0;
function save() {
  try {
    if(session) sessionStorage.setItem(storage,JSON.stringify({session,game,memos,covered,at:Date.now()}));
    else sessionStorage.removeItem(storage);
  } catch { /* Notes can remain in memory when storage is unavailable. */ }
}
function tell(message) {
  const box=$("#notice");
  clearTimeout(messageTimer);
  box.textContent=message;
  box.hidden=false;
  messageTimer=setTimeout(()=>box.hidden=true,3200);
}
function show(html) {
  dialog.innerHTML=html;
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
  $("#code")?.focus();
}
function render(scroll=true) {
  $("#nav").innerHTML=ui.nav(session,status);
  let html;
  if(!session) html=ui.home();
  else if(status!=="online") html=ui.lobby(status,session,error);
  else {
    const seat=session.seat;
    if(covered && seat==="shared") html=ui.handoff(game);
    else if(["choose","stance"].includes(game.phase)) html=ui.selection(game,seat);
    else if(game.phase==="review") html=ui.review(game,seat);
    else html=ui.practice(game,seat,memos[game.round],option);
  }
  root.innerHTML=html;
  if(scroll) {
    window.scrollTo(0,0);
    root.focus({preventScroll:true});
  }
  tick();
}
function tick() {
  if(status!=="online" || game.phase!=="prep") return;
  const seconds=remaining(game,Date.now()+offset);
  const label=$("#timer");
  if(label) label.textContent=seconds===null?"制限なし":formatTime(seconds);
  if(seconds===0 && session.seat!=="guest") apply("host",{kind:"time",rev:game.rev});
}
setInterval(tick,250);
function sync(){
  if(session?.seat==="host" && status==="online") room.send({t:"state",game,clock:Date.now()});
}
function change(next) {
  const previous=game;
  if(previous.phase==="review" && next.phase==="review" &&
      next.ready.length && !next.ready.includes(session.seat) && session.seat!=="shared" &&
      root.querySelector(".review")) {
    // The partner is ready. Leave this student's keyboard, text and button in place.
    game=next;
    save();
    return;
  }
  pending=false;
  clearTimeout(pendingTimer);
  if(next.phase==="choose" && previous.phase==="review"){
    option=1;
    if(next.round===1) memos={1:{},2:{}};
  }
  covered=session.seat==="shared" && (["counter","reply"].includes(next.phase) ||
    (next.phase==="stance" && previous.phase==="choose"));
  game=next;
  guard=(previous.phase==="prep" && next.phase==="claim") ||
    (previous.phase==="stance" && next.phase==="prep") || covered ? performance.now()+400 : 0;
  save();
  const updatingTime=previous.phase==="prep" && next.phase==="prep";
  if(dialog.open && !$("#exit-confirm") && !(updatingTime && $("#notepad"))) dialog.close();
  render();
}
function apply(seat,a) {
  const next=advance(game,seat,a);
  if(next!==game) change(next);
  sync();
}
function dispatch(kind,extra={}) {
  if(!session || status!=="online" || pending) return;
  const action={kind,rev:game.rev,...extra};
  if(session.seat==="guest") {
    pending=true;
    pendingTimer=setTimeout(()=>{
      if(!pending) return;
      pending=false;
      room?.retry();
    },9000);
    room.send({t:"action",action});
  } else if(session.seat==="shared"){
    if(kind==="ready") {
      apply("host",action);
      apply("guest",{kind,rev:game.rev});
    } else apply(kind==="repick"?other(game.speaker):owner(game),action);
  } else apply("host",action);
}
function connect(){
  room?.stop();
  pending=false;
  clearTimeout(pendingTimer);
  status=session.paired?"reconnecting":"connecting";
  render();
  room=new Room(session,{
    status(value) {
      status=value;
      if(value==="online" && session.seat==="guest") return; // first host snapshot renders the guest
      save();
      render();
      sync();
    },
    receive(d) {
      if(session.seat==="host" && d.t==="action"){
        apply("guest",d.action);
      } else if(session.seat==="guest" && d.t==="state") {
        if(!validState(d.game) || !Number.isFinite(d.clock)) return;
        offset=d.clock-Date.now();
        if(d.game.rev<game.rev) return;
        if(d.game.rev===game.rev && d.game.phase===game.phase) {
          pending=false;
          clearTimeout(pendingTimer);
          save();
          render(false);
        } else change(d.game);
      }
    },
    end() {
      if(game.phase!=="choose" || game.round===2) {
        session.finished=true;
        status="finished";
        room=null;
        save();
        finished();
      } else {
        reset();
        tell("相手がルームを退出しました。");
      }
    },
    error(message) {
      status="error"; error=message;
      render();
    }
  });
}
function finished() {
  $("#nav").innerHTML=ui.nav(session,"finished");
  root.innerHTML=`<section class="card center lobby"><h1>相手が退出しました</h1><p>自分のメモを確認してから終了できます。</p><div class="actions">${ui.button("history","メモを見る","primary yellow","note")}${ui.button("leave","終了する","secondary","exit")}</div></section>`;
}
function reset(start=null,code="") {
  if(dialog.open) dialog.close();
  room?.stop(true);
  room=null;
  game=initial(); covered=false; offset=0;
  option=1; memos={1:{},2:{}};
  status="home"; error=""; pending=false; clearTimeout(pendingTimer);
  session=start?{seat:start,code:start==="host"?newCode():code,key:start==="guest"?newKey():"",paired:false}:null;
  history.replaceState(null,"",location.pathname+location.search);
  save();
  if(start && start!=="shared") connect();
  else {
    if(start==="shared") status="online";
    render();
  }
}
function onClick(e) {
  const b=e.target.closest("button");
  if(!b || b.disabled) return;
  const act=b.dataset.act;
  if(["pass","reveal"].includes(act) && performance.now()<guard) return;
  if(b.dataset.topic!==undefined) return dispatch("pick",{topic:Number(b.dataset.topic)});
  if(b.dataset.side) return dispatch("side",{stance:b.dataset.side,duration:Number($("#duration").value)});
  if(b.dataset.time!==undefined) {
    dialog.close();
    dispatch("retime",{duration:Number(b.dataset.time)});
    return;
  }
  if(b.dataset.idea && game.phase==="prep" && (session.seat==="shared" || session.seat===game.speaker)){
    ui.selectIdea(game,memos[game.round],b.dataset.idea,Number(b.dataset.index));
    guard=performance.now()+350;
    save();
    render();
    return;
  }
  if(b.dataset.way!==undefined) {
    option=Number(b.dataset.way);
    ui.setWay(option);
    return;
  }
  switch(act){
    case "host": reset("host");break;
    case "join": show(ui.joinForm());break;
    case "shared": reset("shared");break;
    case "topics": show(ui.motionList());break;
    case "help": show(ui.help());break;
    case "close": dialog.close();break;
    case "history": show(ui.historyView(memos,game.round));break;
    case "retime": show(ui.timeMenu(game));break;
    case "sample": show(ui.ideaExample(game,memos[game.round]));break;
    case "motion": show(ui.topicInfo(game));break;
    case "notes": show(ui.notes(game,session.seat===game.speaker,memos[game.round]));break;
    case "counterHint": show(ui.counterHint(game));break;
    case "repick": case "rethink": dispatch(act);break;
    case "hints": show(ui.hints(game,session.seat==="shared"?owner(game)===game.speaker:session.seat===game.speaker,memos[game.round]));break;
    case "leave":
      if(!session.paired && session.seat!=="shared"){reset();break;}
      show(ui.modalFrame("練習を終了しますか？",`<p id="exit-confirm">このタブのメモは消えます。必要な内容はワークシートに写しておこう。</p><div class="actions">${ui.button("close","戻る","secondary","")}${ui.button("exit","終了する","primary yellow","exit")}</div>`));
      break;
    case "exit":reset();break;
    case "retry":
      if(session.seat==="guest" && !session.paired) {
        const code=session.code;reset();show(ui.joinForm(code));
      } else connect();
      break;
    case "copy": {
      const url=location.origin+location.pathname+"#join="+session.code;
      const fallback=()=>show(ui.modalFrame("招待リンク",`<input readonly id="url" value="${ui.esc(url)}"><p>リンクを選択してコピーしてください。</p>`));
      if(navigator.clipboard) navigator.clipboard.writeText(url).then(()=>tell("招待リンクをコピーしました"),fallback);
      else fallback();
      break;
    }
    case "random": {
      const ids=topics.map((_,i)=>i).filter(i=>i>0 && (game.round===1||game.previous!==i));
      dispatch("pick",{topic:ids[Math.floor(Math.random()*ids.length)]});break;
    }
    case "reveal":covered=false; guard=performance.now()+400;save();render();break;
    case "pass": dispatch("next");break;
    case "ready": dispatch("ready");break;
  }
}
document.addEventListener("click",onClick);
document.addEventListener("input",e=>{
  const k=e.target.dataset.note;
  if(!k) return;
  memos[game.round][k]=e.target.value;
  save();
  const preview=$("#preview");
  if(preview) {
    const text=ui.preview(game,session.seat===game.speaker,memos[game.round]);
    preview.hidden=!text;
    preview.querySelector("span").textContent=text;
  }
});
dialog.addEventListener("submit",e=>{
  e.preventDefault();
  const code=$("#code").value.normalize("NFKC").replace(/[\s-]/g,"");
  if(!/^\d{6}$/.test(code)){
    $("#input-error").textContent="数字を6桁入力してください。";$("#code").focus();return;
  }
  reset("guest",code);
});
window.addEventListener("pagehide",()=>{save();room?.stop();});
window.addEventListener("pageshow",e=>{if(e.persisted && session && session.seat!=="shared" && status!=="finished") connect();});
function boot() {
  const invite=location.hash.match(/^#join=(\d{6})$/);
  let data;
  try { data=JSON.parse(sessionStorage.getItem(storage)); } catch {}
  if(!invite && data && Date.now()-data.at<7200000 && validState(data.game)
    && ["host","guest","shared"].includes(data.session?.seat)
    && (data.session.seat==="shared" || /^\d{6}$/.test(data.session.code))) {
    ({game,session,memos,covered}=data);
    if(session.finished){status="finished";finished();}
    else if(session.seat==="shared"){status="online";render();}
    else connect();
    return;
  }
  reset();
  if(invite) show(ui.joinForm(invite[1]));
}
boot();
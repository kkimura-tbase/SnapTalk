import { topics } from "./topics.js?v=6";
import { owner, durations, formatTime, drills, drill, targets } from "./game.js?v=6";

import { modes, reactions, area, counter, reply, responses } from "./coach.js?v=6";

const paths = {
  retry:"M3 11a9 9 0 1 1 2 7M3 4v7h7",
  help:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 2.8c-1 .4-1 1-1 2M12 17v.1",
  list:"M8 5h13M8 12h13M8 19h13M3 5h.4M3 12h.4M3 19h.4",
  tablet:"M6 3h12q2 0 2 2v14q0 2-2 2H6q-2 0-2-2V5q0-2 2-2ZM11 17h2",
  arrow:"M4 12h16m-7-7 7 7-7 7", next:"m9 6 6 6-6 6",
  swap:"M3 7h17l-4-4m5 14H4l4 4",
  plus:"M12 4v16M4 12h16", exit:"M9 4H5q-2 0-2 2v12q0 2 2 2h4M9 12h12l-5-5m5 5-5 5",
  join:"M14 4h5q2 0 2 2v12q0 2-2 2h-5M3 12h12l-5-5m5 5-5 5",
  phones:"M3 14v-2a9 9 0 0 1 18 0v2M5 12h2v8H5q-2 0-2-2v-4q0-2 2-2ZM19 12h-2v8h2q2 0 2-2v-4q0-2-2-2Z",
  mic:"M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0ZM5 10v2a7 7 0 0 0 14 0v-2M12 19v3M9 22h6",
  note:"M14 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M18 3a2.2 2.2 0 0 1 3 3L11 16l-4 1 1-4Z",
  copy:"M10 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM15 4q0-1-2-1H5Q3 3 3 5v9q0 1 1 1",
  clock:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2",
  check:"m4 12 5 5L20 6", close:"m6 6 12 12M6 18 18 6",
  book:"M12 6Q8 3 2 5v14q5-2 10 1 5-3 10-1V5q-6-2-10 1v14",
  random:"M3 6h2q3 0 5 4l4 6q1 2 4 2h3l-3-3m3 3-3 3M3 18h2q3 0 5-4m4-6q1-2 4-2h3l-3-3m3 3-3 3",
  people:"M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1M17 5a3 3 0 0 1 0 6m2 4q3 1 3 5"
};
export const icon = id => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[id]}"/></svg>`;
export const esc = s => String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const role = who => who==="host"?"A":"B";
const stance = side => side==="pro"?"賛成":"反対";
const image = speaker => `<img class="mascot" alt="" src="./${speaker?"speak":"listen"}.svg">`;
export const button = (action,label,kind="primary",ico="arrow",disabled=false)=>`<button type="button" data-act="${action}" class="btn ${kind}" ${disabled?"disabled":""}>${label}${ico?icon(ico):""}</button>`;
export function nav(session, status) {
  return `<div class="brand"><img alt="" src="./mark.svg">${session?"Mini Debate":"SnapTalk"}</div>
    <div class="tools">${session?`<span class="connection">${session.seat==="shared"?"1台モード":status==="online"?'<i></i> 2人接続中':"ルーム "+session.code}</span>`:`<button data-act="topics">${icon("list")}論題一覧</button>`}
      <button data-act="help" aria-label="使い方">${icon("help")}<span>使い方</span></button>
      ${session?`<button data-act="leave" aria-label="退出">${icon("exit")}<span>退出</span></button>`:""}</div>`;
}
export function home() {
  return `<section class="home"><div class="hero">${image(false)}
  <div><div class="eyebrow lesson">LESSON 9 <b></b> TAKE CARE</div>
    <h1 lang="en">Mini Debate<svg viewBox="0 0 420 22" preserveAspectRatio="none" aria-hidden="true"><path d="M8 17Q180-2 412 10" fill="none" stroke="#ffdb54" stroke-width="11" stroke-linecap="round"/></svg></h1>
    <p>ペアで英語のディベートを練習しよう！</p></div>${image(true)}</div>
  <div class="pair">
    <article class="card homecard"><div class="badge yellow">${icon("phones")}</div>
      <div><h2>聞き手からスタート</h2><p>6桁のコードを相手に伝えよう。</p></div>
      ${button("host","ルームを作る","primary yellow","plus")}</article>
    <article class="card homecard"><div class="badge purple">${icon("mic")}</div>
      <div><h2>話し手からスタート</h2><p>相手からコードを聞こう。</p></div>
      ${button("join","コードで参加する","primary purple","join")}</article>
  </div>
  <div class="under"><button data-act="shared">${icon("tablet")}1台で交互に練習する${icon("next")}</button></div></section>`;
}
export function modalFrame(title,content){
  return `<div class="row"><h2 id="modal-title">${title}</h2><button aria-label="閉じる" class="close" data-act="close">${icon("close")}</button></div>${content}`;
}
export function joinForm(code=""){
  return modalFrame("ルームに参加",`<form id="join-form"><label for="code">相手から聞いた6桁のコードを入力しよう。</label>
    <input autofocus id="code" type="text" inputmode="numeric" autocomplete="off" maxlength="12" required placeholder="000000" value="${esc(code)}">
    <div id="input-error" role="alert"></div><button class="btn primary purple wide" type="submit">参加する ${icon("join")}</button></form>`);
}
export const motionList = () => modalFrame("論題一覧",topics.map((t,i)=>`<div class="info"><strong>${i}　${t.title}${i===0?"（練習用）":""}</strong><p class="english">${t.motion}</p><p>${t.ja}</p></div>`).join(""));
export const help = () => modalFrame("練習の進め方",`<ol class="help">
  <li><b>聞き手がルームを作る</b><p>話し手は6桁のコードで参加します。</p></li>
  <li><b>聞き手が論題を選ぶ</b><p>初めてなら練習用の「0」がおすすめです。</p></li>
  <li><b>話し手が自分の立場を選ぶ</b><p>準備時間を選んでから、賛成か反対を押します。聞き手は逆の立場になります。</p></li>
  <li><b>使いたい表現をタップ</b><p>「練習」は一覧、「挑戦」は各段階で1つ、「本番」は表現なし。内容は自分で考えよう。</p></li>
  <li><b>主張 → 反論 → 切り返し</b><p>話し終えたら黄色いボタンで交代。聞くときは、英語で声をかけながら合図を送れます。反論する箇所を選ぶと言い出しが変わります。</p></li>
  <li><b>伝わり方を見比べる</b><p>「伝えたい理由」と「聞き取った理由」は短い一言でOK。終了後に2人が「一言を共有」を押すと、この一言だけをペアで見比べられます。入力せず進んでもOK。</p></li>
  <li><b>もう一度、または交代</b><p>やり直したい場面を選んでペアで再挑戦。2回目は役割を交代して別の論題で練習します。</p></li></ol>
  <p class="muted">「自分用メモ」は相手に送られません。1台モードでは両者の一言を同じ画面で確認します。マイクや録音機能はありません。会話は対面や通話で行ってください。</p>`);
export function lobby(status,s,error){
  const invite=status==="invite", fail=status==="error", again=status==="reconnecting";
  return `<section class="center card lobby">${image(s.seat==="guest")}
  <h1>${invite?"このコードを相手に伝えよう":fail?"接続を確認しよう":again?"再接続しています…":"接続しています…"}</h1>
  ${invite?`<div class="roomcode">${s.code.slice(0,3)} ${s.code.slice(3)}</div>
   <p><i></i> 相手の参加を待っています</p>
   <div class="actions">${button("copy","招待リンクをコピー","secondary","copy")}</div>
   <small>ペアの相手にだけ教えてね。</small>`:
  fail?`<p role="alert">${esc(error)}</p><div class="actions">${button("retry",s.seat==="guest"&&!s.paired?"コードを再入力":"再接続する","primary yellow")}${button("shared","1台で練習する","secondary","tablet")}</div>`:
  `<div class="spinner"></div><p>${again?"練習を途中から再開します。相手の画面も開いたままにしてください。":"そのままお待ちください。"}</p>`}
  <div class="under"><button data-act="leave">${s.paired?"退出する":"戻る"}</button></div></section>`;
}

// The stance stored in the room belongs to the opening speaker.
// Always describe a participant's own position on their device.
const mySide = (s,me) => s.speaker===me ? s.stance : (s.stance==="pro"?"con":"pro");
const round = s => `<span class="eyebrow">ROUND ${s.round} / 2</span>`;
const smallAction = (act,text,ico="") => `<button class="quiet" data-act="${act}">${ico?icon(ico):""}${text}</button>`;
const info = t => `<div class="motion"><p lang="en">${t.motion}</p><p>${t.ja}</p></div>`;
export const topicInfo = s => modalFrame(`${s.topic}　${topics[s.topic].title}`,info(topics[s.topic]));
const scene = (s,content,style="") => `<section class="scene ${style}"><div class="card focus">${content}</div></section>`;
const waiting = (s,title,speaker,extra="") => scene(s,`${round(s)}${image(speaker)}<h1>${title}</h1>${extra}`,"waiting");

export function handoff(s){
  const active = owner(s);
  const title=`${active===s.speaker?"話し手":"聞き手"} ${role(active)} に渡そう`;
  return waiting(s,title,active===s.speaker,
    `${button("reveal","受け取った","primary yellow wide")}${s.phase==="stance"?smallAction("repick","論題を選び直す"):""}`);
}

export function selection(s,seat){
  const shared=seat==="shared", mine=shared || seat===owner(s);
  if(s.phase==="choose"){
    if(!mine) return waiting(s,"相手が論題を選んでいます",true);
    const list=topics.map((t,i)=>{
      const blocked = s.round===2 && s.previous===i;
      return `<button class="topic" data-topic="${i}" ${blocked?"disabled":""}>
        <b>${i}</b>${t.title}${blocked?"<small>前回</small>":i===0?"<small>練習用</small>":""}${icon("next")}</button>`;
    }).join("");
    return scene(s,`<div class="row">${round(s)}<span class="leadtag">${icon("phones")}聞き手${shared?" "+role(owner(s)):""}</span></div>
      <div class="row prompt"><h1>論題を選ぼう</h1>${smallAction("random","おまかせ","random")}</div>
      <div class="topics">${list}</div>`,"picker");
  }
  if(!mine) return waiting(s,"相手が立場を選んでいます",false,
    `${info(topics[s.topic])}${smallAction("repick","論題を選び直す")}`);
  return scene(s,`<div class="row">${round(s)}<span class="leadtag">${icon("mic")}話し手${shared?" "+role(s.speaker):""}</span></div>
    <h1>自分の立場を選ぼう</h1>${info(topics[s.topic])}
    ${durationSelect(s)}
    <div class="sides">
      <button class="btn primary yellow" data-side="pro">賛成 <span>Agree</span></button>
      <button class="btn primary purple" data-side="con">反対 <span>Disagree</span></button>
    </div><p class="sub">立場を選ぶと準備が始まります。</p>`,"sidepick");
}

function durationSelect(s) {
  return `<label class="duration">${icon("clock")}準備時間
    <select id="duration">${[...durations].map(([n,label])=>`<option value="${n}" ${n===s.duration?"selected":""}>${label}</option>`).join("")}</select>
  </label>`;
}
export function timeMenu(s){
  return modalFrame("残り時間を変更",`<p>選んだ時間で、今から計り直します。</p>
    <div class="time-options">${[...durations].map(([n,label])=>`<button data-time="${n}" class="btn secondary ${n===s.duration?"current-time":""}">${label}</button>`).join("")}</div>`);
}
function timer(s,mine){
  const content=`${icon("clock")}<span id="timer">${s.duration?formatTime(s.duration):"制限なし"}</span>`;
  return mine?`<button class="timer" data-act="retime" aria-label="残り時間を変更">${content}${icon("next")}</button>`:`<span class="timer">${content}</span>`;
}


// In practice mode all choices are visible. Challenge keeps one per step.
function starters(rows,book,mode,prep=false,focus=false){
  return `<div class="starters${focus?" focus-step":""}">${rows.map(([key,letter,label,items,prompt])=>{
    const selected=book[key];
    const keyText=letter?`<b class="letter letter-${letter}">${letter}</b>`:"";
    const strategy=key==="strategy";
    const phrases=items.map((en,i)=>{
      if(mode===1 && i!==(items[selected]?selected:0))return "";
      const content=`${strategy && !mode?`<small>${responses[i][0]}</small>`:""}<span lang="en">${en}</span>`;
      return mode===1?`<p class="solo">${content}</p>`:
        `<button class="phrase" data-phrase="${key}" data-index="${i}" aria-pressed="${selected===i}">${content}</button>`;
    }).join("");
    return `<div class="phrase-row${letter?" area-row":""}"><div class="row-label">${keyText}<strong>${label}</strong></div>
      <div><div class="phrases${strategy?" strategies":""}" role="group" aria-label="${label}">${phrases}</div>
      ${!mode && prompt && prep?`<p class="question">${prompt}</p>`:""}</div></div>`;
  }).join("")}</div>`;
}
function targetPicker(target){
  return `<div class="target-box"><strong>どこに反論する？</strong>
    <div role="group" aria-label="反論する箇所">${targets.map((t,i)=>`<button data-target="${i}" aria-pressed="${i===target}">${["A","R","E"][i]}　${t}</button>`).join("")}</div></div>`;
}
function feedbackButtons(mode){
  return `<div class="signals" role="group" aria-label="相手に合図を送る">${reactions.map(([jp,en],i)=>`
    <button data-signal="${i}"><b>${jp}</b>${mode===2?"":`<span lang="en">${en}</span>`}</button>`).join("")}</div>
    <p class="signal-help" role="status">英語で伝えながら、タップで合図を送れます</p>`;
}
const lineLabel = speaking=>speaking?"伝えたい理由":"聞き取った理由";
function lineInput(speaking,value,shared=false){
  return `<label class="one-line"><span>${lineLabel(speaking)}</span>
    <input data-line="${speaking?"said":"heardLine"}" maxlength="80" type="text" autocomplete="off" value="${esc(value)}" placeholder="日本語でもOK（任意）">
    <small>${shared?"最後に2人で確認":"終了後に共有を選べます"}</small></label>`;
}
function switcher(mode){
  return `<div class="modes" role="group" aria-label="表現の表示量">${modes.map((label,i)=>`<button data-mode="${i}" aria-pressed="${mode===i}" title="${["表現を一覧表示","表現を各段階に1つ表示","表現を非表示"][i]}">${label}</button>`).join("")}</div>`;
}
function board(s,speaking,mine,shared,memo,mode){
  const prep=s.phase==="prep", target=memo.target??-1, book=memo.picks||{};
  const retry=drill(s.drill);
  const opening=speaking&&(prep || s.phase==="claim");
  const hearing=!prep && !mine;
  let title,content="";
  if(hearing) {
    title=retry?`${retry[1]}を聞こう`:s.phase==="claim"?"相手の理由を聞こう":s.phase==="counter"?"相手の反論を聞こう":"相手の答えを聞こう";
    content=feedbackButtons(mode);
    if(!mode && s.phase==="claim" && !retry) content+=targetPicker(target);
  } else if(opening){
    title=prep?"理由と例を考えよう":"意見を伝えよう";
    const focus=["reason","example"].includes(s.drill);
    const rows=area(s.stance==="pro").filter(([key])=>!focus || key===s.drill);
    content=starters(rows,book,mode,prep || focus,focus);
  } else if(!speaking){
    title=prep?"反論の準備をしよう":"反論を1つ返そう";
    content=(!mode?targetPicker(target):"")+starters(counter(target),book,mode);
  } else {
    title="反論に答えよう";
    content=(s.target>=0?`<div class="focus-tag">${targets[s.target]}への反論</div>`:"")+starters(reply,book,mode);
  }
  if(retry && mine)title=retry[1]+"をもう一度";
  if(mode===2)content=`<div class="motion"><p lang="en">${topics[s.topic].motion}</p></div>`+(hearing?content:"");
  const writing=opening || (!speaking && ["claim","counter"].includes(s.phase));
  if(mode!==2 && writing && !retry)
    content+=lineInput(speaking,speaking?memo.said:memo.heardLine,shared);
  return [title,content];
}

const note = (id, title, hint, memos) => `<label class="note">${title}<textarea rows="2" data-note="${id}" maxlength="350" placeholder="${hint}">${esc(memos[id])}</textarea></label>`;
export function notes(s,speaking,memos){
  const review=s.phase==="review";
  let fields;
  if(review) fields=note("reflection","相手に何と言われ、どう答えた？","言いたかったことを日本語で書いてもOK",memos)+
    note("next","次に使う英語のキーワード","言いたかったことを簡単な英語に",memos);
  else if(speaking && ["counter","reply"].includes(s.phase)) fields=note("answer","何と言われ、どう答える？","どの言葉に答えたい？",memos)+
    note("reason","最初の理由と具体例","",memos)+note("words","英語のキーワード","",memos);
  else if(speaking) fields=note("reason","理由と具体例","自分の言葉で短く",memos)+note("words","英語のキーワード","単語やフレーズだけでOK",memos);
  else fields=note("heard","相手の理由・具体例","聞き取れたことを短く",memos)+note("question","自分の反論","何が気になった？",memos);
  return modalFrame(review?"振り返り":"自分用メモ",`<div id="notepad"><p class="muted">相手には見えません。退出すると消えます。</p>
    ${fields}${button("close","完了","primary yellow wide","check")}</div>`);
}
export function preview(s,speaking,memos) {
  const keys=speaking?(["counter","reply"].includes(s.phase)?["answer","words"]:["reason","words"]):["heard","question"];
  return keys.map(k=>memos[k]?.trim()).filter(Boolean).join("　/　");
}

export function practice(s,seat,memos={},mode=0){
  const shared=seat==="shared", active=owner(s), me=shared?active:seat, mine=active===me;
  const speaking=me===s.speaker, t=topics[s.topic], prep=s.phase==="prep", last=s.phase==="reply";
  const side=mySide(s,me);
  const [title,content]=board(s,speaking,mine,shared,memos,mode);
  const turn=shared?role(me)+"の番":mine?"あなたの番":"相手の番";
  const signal=prep?timer(s,mine):
    `<span class="turn ${mine?"yellow":"purple"}">${icon(mine?"mic":"phones")}${turn}</span>`;
  const label=s.drill?"振り返りに戻る":prep?"話し始める":last?"話し終えた":"相手に渡す";
  const action=mine?button("pass",label,"primary yellow wide",last || s.drill?"check":"arrow"):"";
  const previewText=shared || mode===2?"":preview(s,speaking,memos);
  const who=shared?role(me):"自分";
  const hint=!mode && (prep || mine)?'<span class="pick-help">使いたい表現をタップ</span>':"";
  return `<section class="scene practice ${prep?"preparing":""}">
    <div class="row context">${round(s)}
      <button data-act="motion" aria-label="論題を確認　${t.title}">${s.topic}　${t.title}${icon("next")}</button>
      <b class="stance ${side}">${who}は${stance(side)}</b></div>
    <div class="card focus">
      <div class="row prompt">${signal}<h1>${title}</h1>${switcher(mode)}</div>
      ${content}
      ${!shared && mode!==2?`<button id="preview" data-act="notes" ${previewText?"":"hidden"}>${icon("note")}<span>${esc(previewText)}</span></button>`:""}
      ${action}
    </div>
    <div class="accessories">${hint}${!shared && mode!==2?smallAction("notes","自分用メモ","note"):""}
      ${prep&&mine?smallAction("rethink","立場を選び直す"):""}</div>
  </section>`;
}

function pairResult(said,heard){
  return `<div class="comparison">
    <div><b>話し手が伝えたかった理由</b><p>${esc(said || "記入なし")}</p></div>
    <div><b>聞き手が聞き取った理由</b><p>${esc(heard || "記入なし")}</p></div>
  </div><p class="compare-prompt">同じ意味で伝わった？　違っていたら、言い直してみよう。</p>`;
}
export function comparison(s,seat,memo){
  if(seat==="shared"){
    return memo.said || memo.heardLine?pairResult(memo.said,memo.heardLine):'<p>伝えたかった理由と、聞き取った理由を2人で話してみよう。</p>';
  }
  const speaking=s.speaker===seat, signed=s.show.includes(seat);
  const value=memo[speaking?"said":"heardLine"] || "";
  if(s.show.length===2){
    if(!memo.partner)return '<p class="standby">一言を交換しています…</p>';
    const mine=memo.signed?.text || value;
    return speaking?pairResult(mine,memo.partner):pairResult(memo.partner,mine);
  }
  if(signed)return `<p class="standby">相手が共有を選ぶと表示されます。</p>
    <p class="signed">${esc(memo.signed?.text || value)}</p>${smallAction("unshare","共有を取り消す")}`;
  return `<div class="share-row"><label>${lineLabel(speaking)}
    <input data-line="${speaking?"said":"heardLine"}" maxlength="80" autocomplete="off" value="${esc(value)}" placeholder="日本語でもOK（任意）"></label>
    ${button("share","一言を共有","secondary","people",!value.trim())}</div>
    <p class="share-notice">2人とも押すと、この一言だけを相手に見せます。共有せずに進んでもOK。</p>`;
}
export function partnerStatus(s,seat){
  if(s.ready.length && !s.ready.includes(seat)) return s.round===1?"相手は次の準備ができました。":"相手はもう一度練習したいようです。";
  return s.show.length===1 && !s.show.includes(seat)?"相手が一言の共有を希望しています。":"";
}
export function reviewActions(s,seat){
  const first=s.round===1, shared=seat==="shared", ready=s.ready.includes(seat);
  if(s.request) {
    const asking=s.request.by===seat, name=drill(s.request.id)[1];
    const text=asking?`「${name}」の再挑戦を提案しました。`:`相手から「${name}」の再挑戦のリクエストです。`;
    return `<div class="request"><h2>${text}</h2>${asking?"":button("accept","一緒にやり直す","primary yellow wide","retry")}
      ${smallAction("cancel",asking?"取り消す":"今回は見送る")}</div>`;
  }
  if(ready)return `<p class="standby">相手の準備を待っています…</p>${smallAction("wait","取り消す")}`;

  const retry=`<div class="retry-set"><strong>${shared?"もう一度練習するなら":"もう一度練習する場面をペアに提案"}</strong>
    <div>${drills.map(([id,name])=>`<button data-drill="${id}">${icon("retry")}${name}</button>`).join("")}</div></div>`;
  return `${retry}
    ${first?button("ready","交代して2回目へ","primary yellow wide","swap"):button("leave","練習を終える","primary yellow wide","check")}
    ${first?"":smallAction("ready","もう一度、最初から","swap")}
    <p class="peer-ready" role="status">${partnerStatus(s,seat)}</p>`;
}
export function review(s,seat,memo={}){
  const shared=seat==="shared";
  return scene(s,`${round(s)}
    <h1>理由はどう伝わった？</h1>
    <div id="compare">${comparison(s,seat,memo)}</div>
    <div id="review-actions" aria-live="polite">${reviewActions(s,seat)}</div>
    ${shared?"":`<div class="accessories">${smallAction("notes","振り返りを書く","note")}${smallAction("history",s.round===1?"メモを見る":"2回分のメモを見る","book")}</div>`}
    ${shared?"":"<small>自分用メモは相手に送られません。退出すると消えます。</small>"}`,"review");
}
export function historyView(memos,roundNumber) {
  const fields={reason:"理由と具体例",words:"キーワード",heard:"相手の理由",question:"反論",answer:"切り返し",reflection:"振り返り",next:"次に使う英語"};
  return modalFrame(roundNumber===1?"自分用メモ":"2回分のメモ",[1,2].slice(0,roundNumber).map(n=>`<div class="info"><h3>${n}回目</h3>${Object.entries(fields).filter(([k])=>memos[n][k]).map(([k,v])=>`<b>${v}</b><p>${esc(memos[n][k])}</p>`).join("")||"<p>メモはありません。</p>"}</div>`).join(""));
}
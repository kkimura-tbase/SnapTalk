import { topics } from "./topics.js?v=5";
import { owner, other, durations, formatTime } from "./game.js?v=5";

const paths = {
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
  <li><b>理由と具体例を考える</b><p>英語の「…」の続きを自分の言葉で考えよう。準備中はタイマーを押して時間を変更できます。</p></li>
  <li><b>主張 → 反論 → 切り返し</b><p>話し終えたら、黄色いボタンで相手に渡そう。</p></li>
  <li><b>役割を交代</b><p>2回目は別の論題で挑戦しよう。</p></li></ol>
  <p class="muted">2台で共有するのは論題、立場、準備時間、進行状況です。マイク・録音機能はありません。会話は対面や通話で行ってください。メモはこのタブだけに残り、退出時に消えます。</p>`);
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

// The opener reflects the speaker's choice. The rest stays open for the student.
function frames(s) {
  const prep=s.phase==="prep";
  const rows=[
    ["A","主張",s.stance==="pro"?"I agree with the idea.":"I disagree with the idea."],
    ["R","理由","This is because …","どうしてそう思う？"],
    ["E","具体例","For example, …","どんな場面が思い浮かぶ？"]
  ];
  if(!prep) rows.push(["A","再主張","So, I think …"]);
  return `<div class="frames">${rows.map(([letter,label,en,question])=>`
    <div><b class="letter">${letter}</b><strong>${label}</strong>
      <p lang="en">${en}${prep && question?`<small lang="ja">${question}</small>`:""}</p></div>`).join("")}</div>`;
}

function exchange(lines){
  return `<div class="exchange">${lines.map(([label,en])=>`
    <div><b>${label}</b><p lang="en">${en}</p></div>`).join("")}</div>`;
}
const counter = () => exchange([
  ["相手の意見を振り返る","You said …"],
  ["自分の考えを伝える","But I think …"]
]);
const reply = () => exchange([
  ["反論を受けて答える","I understand what you mean, but …"],
  ["もう一度、自分の意見を伝える","So, I still think …"]
]);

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
// Alternative sentence starters only. Do not suggest a topic-specific argument.
export function hints(s,speaking){
  const replying=s.phase==="counter" || s.phase==="reply";
  const lines=!speaking ? [
    ["相手の意見を確かめる","Do you mean …?"],
    ["別の見方を伝える","I see your point, but …"],
    ["もし〜なら？","What if …?"]
  ] : replying ? [
    ["相手の意見を受け止める","That’s true, but …"],
    ["条件をつける","Even if …, I think …"],
    ["比べる","I think … is more important than …"]
  ] : [
    ["理由を言う","One reason is that …"],
    ["自分の場合を話す","In my case, …"],
    ["経験を話す","When I …, I …"],
    ["まとめる","That’s why I think …"]
  ];
  return modalFrame("表現ヒント",exchange(lines)+
    `<details><summary>聞き返す</summary><p class="english" lang="en">Could you say that again?</p></details>`);
}

function speakingGuide(s){
  if(s.phase==="prep") return ["理由と例を考えよう",frames(s)];
  if(s.phase==="claim") return ["意見を伝えよう",frames(s)];
  if(s.phase==="counter") return ["相手の反論を聞こう",listen("聞き返すなら","Could you say that again?")];
  return ["反論に答えよう",reply()];
}
function listen(tag,phrase){
  return `<div class="listen">${image(false)}<div><b>${tag}</b><p lang="en">${phrase}</p></div></div>`;
}
function listeningGuide(s){
  if(s.phase==="prep") return ["反論の準備をしよう",counter()];
  if(s.phase==="claim") return ["相手の理由を聞こう",listen("聞き返すなら","Could you say that again?")];
  if(s.phase==="counter") return ["反論を1つ返そう",counter()];
  return ["相手の答えを聞こう",listen("最後にひと言","Thank you for sharing your ideas!")];
}
export function preview(s,speaking,memos) {
  const keys=speaking?(["counter","reply"].includes(s.phase)?["answer","words"]:["reason","words"]):["heard","question"];
  return keys.map(k=>memos[k]?.trim()).filter(Boolean).join("　/　");
}
export function practice(s,seat,memos){
  const shared=seat==="shared", active=owner(s), me=shared?active:seat, mine=active===me;
  const speaking=me===s.speaker, t=topics[s.topic], prep=s.phase==="prep", last=s.phase==="reply";
  const side=mySide(s,me);
  const [title,content]=speaking?speakingGuide(s):listeningGuide(s);
  const turn=shared?role(me)+"の番":mine?"あなたの番":"相手の番";
  const signal=prep?timer(s,mine):
    `<span class="turn ${mine?"yellow":"purple"}">${icon(mine?"mic":"phones")}${turn}</span>`;
  const action=mine?button("pass",prep?"話し始める":last?"話し終えた":"相手に渡す","primary yellow wide",last?"check":"arrow"):"";
  const quick=smallAction("hints","表現ヒント","book");
  const previewText=shared?"":preview(s,speaking,memos);
  const who=shared?role(me):"自分";
  return `<section class="scene practice ${prep?"preparing":""}">
    <div class="row context">${round(s)}
      <button data-act="motion" aria-label="論題を確認　${t.title}">${s.topic}　${t.title}${icon("next")}</button>
      <b class="stance ${side}">${who}は${stance(side)}</b></div>
    <div class="card focus">
      <div class="row prompt">${signal}<h1>${title}</h1></div>
      ${content}
      ${!shared?`<button id="preview" data-act="notes" ${previewText?"":"hidden"}>${icon("note")}<span>${esc(previewText)}</span></button>`:""}
      ${action}
    </div>
    <div class="accessories">${quick}${!shared?smallAction("notes","メモ","note"):""}
      ${prep&&mine?smallAction("rethink","立場を選び直す"):""}</div>
  </section>`;
}

export function review(s,seat){
  const shared=seat==="shared", ready=s.ready.includes(seat), first=s.round===1;
  return scene(s,`${round(s)}${image(!first)}
    <h1>${first?"1回目、おつかれさま！":"2回の練習が終わりました！"}</h1>
    ${shared?'<p>言いたかったことをワークシートに書こう。</p>':
      `<div class="accessories">${smallAction("notes","振り返りを書く","note")}${smallAction("history",first?"メモを見る":"2回分のメモを見る","book")}</div>`}
    ${ready?'<p class="standby">相手の準備を待っています…</p>':
      first?button("ready","交代して2回目へ","primary yellow wide","swap"):button("leave","練習を終える","primary yellow wide","check")}
    ${!first&&!ready?smallAction("ready","もう一度練習する","swap"):""}
    ${shared?"":"<small>終了するとメモは消えます。</small>"}`,"review waiting");
}
export function historyView(memos,roundNumber) {
  const fields={reason:"理由と具体例",words:"キーワード",heard:"相手の理由",question:"反論",answer:"切り返し",reflection:"振り返り",next:"次に使う英語"};
  return modalFrame(roundNumber===1?"自分用メモ":"2回分のメモ",[1,2].slice(0,roundNumber).map(n=>`<div class="info"><h3>${n}回目</h3>${Object.entries(fields).filter(([k])=>memos[n][k]).map(([k,v])=>`<b>${v}</b><p>${esc(memos[n][k])}</p>`).join("")||"<p>メモはありません。</p>"}</div>`).join(""));
}
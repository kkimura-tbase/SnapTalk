import { topics } from "./topics.js?v=4";
import { owner, other, durations, formatTime } from "./game.js?v=4";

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
  <li><b>理由と具体例を考える</b><p>選んだヒントは主張の画面に残ります。準備中はタイマーを押すと残り時間を変えられます。</p></li>
  <li><b>主張 → 反論 → 切り返し</b><p>話し終えたら、黄色いボタンで相手に渡そう。</p></li>
  <li><b>役割を交代</b><p>2回目は別の論題で挑戦しよう。</p></li></ol>
  <p class="muted">2台で共有するのは論題、立場、進行状況です。マイク・録音機能はありません。会話は対面や通話で行ってください。メモはこのタブだけに残り、退出時に消えます。</p>`);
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

function ending(t,agree) {
  const idea = t.motion[0].toLowerCase()+t.motion.slice(1);
  return agree ? idea : t.against || idea.replace(" should "," should not ");
}


// A student's choices are private, just like notes. Only the timer and turns are shared.
function planFor(s,memo) {
  const guide=topics[s.topic][s.stance].ideas;
  const plan=memo?.plan;
  const same=plan?.topic===s.topic && plan?.stance===s.stance;
  const r=same ? guide?.reasons[plan.r] : null;
  const e=r?.examples[plan.e];
  return {guide,r,e};
}
const keyword=part=>part.en.match(/\[([^\]]+)\]/)?.[1] || part.en;
const sentence=part=>part.en.replace(/[\[\]]/g,"");
const sample=(r,e)=>`<div class="sample">
  <b>理由</b><p lang="en">This is because ${sentence(r)}.</p>
  ${e?`<b>具体例</b><p lang="en">For example, ${sentence(e)}.</p>`:""}
  <p>自分の経験に合わせて言い換えよう。</p></div>`;
export function ideaExample(s,memo){
  const {r,e}=planFor(s,memo);
  return modalFrame("言い方の例",r ? sample(r,e) : "");
}
function pickIdeas(step,list){
  return `<div class="ideas">${list.map((item,i)=>`<button data-idea="${step}" data-index="${i}">${item.ja}${icon("next")}</button>`).join("")}</div>`;
}
function picked(item,step,withKey=true){
  return `<button class="picked" data-idea="${step}" data-index="-1" aria-label="${step==="r"?"理由":"具体例"}を選び直す　${item.ja}">
    <b class="letter">${step.toUpperCase()}</b><span>${item.ja}${withKey?`<span lang="en">${keyword(item)}</span>`:""}</span><small>変更</small></button>`;
}
function brainstorm(s,memo) {
  const {guide,r,e}=planFor(s,memo);
  if(!guide) return ["理由と例を考えよう",info(topics[s.topic])];
  if(!r) return ["理由を1つ選ぼう",`<div class="think">
    <p>${guide.question}</p>${pickIdeas("r",guide.reasons)}
    <small>自分で考えた理由でもOK</small></div>`];
  if(!e) return ["具体例を選ぼう",`<div class="think">${picked(r,"r",false)}
    <p>${r.ask}</p>${pickIdeas("e",r.examples)}</div>`];
  return ["自分の言葉で言ってみよう",`<div class="think ready-plan">
    ${picked(r,"r")}${picked(e,"e")}
    ${smallAction("sample","言い方の例を見る","book")}</div>`];
}
export function selectIdea(s,memo,step,index){
  const {guide,r}=planFor(s,memo);
  if(!guide || !Number.isInteger(index)) return;
  if(step==="r"){
    if(index===-1) delete memo.plan;
    else if(guide.reasons[index]) memo.plan={topic:s.topic,stance:s.stance,r:index};
  }
  if(step==="e" && r) {
    if(index===-1) delete memo.plan.e;
    else if(r.examples[index]) memo.plan.e=index;
  }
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

function frames(s,t,memo) {
  const {r,e}=planFor(s,memo);
  const agree=s.stance==="pro";
  const rows=[
    ["A","主張",agree?"I agree with the idea.":"I disagree with the idea."],
    ["R","理由","This is because …",r],
    ["E","具体例","For example, …",e],
    ["A","再主張","So, I think "+ending(t,agree)]
  ];
  return `<div class="frames">${rows.map(([n,ja,en,part])=>`<div><b class="letter">${n}</b><strong>${ja}</strong><p lang="en">${en}${part?`<small class="keycue"><span lang="ja">${part.ja}</span>　${keyword(part)}</small>`:""}</p></div>`).join("")}</div>`;
}

const ways = [
  ["例外","Some students …"],
  ["解決策","We can …"],
  ["優先順位","I think A is more important than B."]
];
function reply(s,t,option){
  return `<div class="response">
    <p lang="en">I understand what you mean, but …</p>
    <div class="choice"><div class="ways" role="group" aria-label="切り返し方">
    ${ways.map(([label],i)=>`<button data-way="${i}" aria-pressed="${option===i}">${label}</button>`).join("")}
    </div><p id="starter" lang="en" aria-live="polite">${ways[option][1]}</p></div>
    <p lang="en">So, I still think ${ending(t,s.stance==="pro")}</p></div>`;
}

export function setWay(option) {
  document.querySelectorAll("[data-way]").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.way)===option)));
  document.querySelector("#starter").textContent=ways[option][1];
}
function counter(t,s) {
  const example=t[s.stance];
  return `<div class="quote"><b>反論の例</b><p lang="en">${example.counter}</p>
    <details><summary>日本語</summary><p>${example.point}</p></details></div>`;
}
export const counterHint = s=>modalFrame("反論のヒント",counter(topics[s.topic],s)+
  `<div class="info"><b>自分で作るなら</b><p class="english">But what if …?</p></div>`);

const note = (id, title, hint, memos) => `<label class="note">${title}<textarea rows="2" data-note="${id}" maxlength="350" placeholder="${hint}">${esc(memos[id])}</textarea></label>`;
export function notes(s,speaking,memos){
  const review=s.phase==="review";
  let fields;
  if(review) fields=note("reflection","相手に何と言われ、どう答えた？","言いたかったことを日本語で書いてもOK",memos)+
    note("next","次に使う英語のキーワード","言いたかったことを簡単な英語に",memos);
  else if(speaking && ["counter","reply"].includes(s.phase)) fields=note("answer","何と言われ、どう答える？","相手の心配は何だろう？",memos)+
    note("reason","最初の理由と具体例","",memos)+note("words","英語のキーワード","",memos);
  else if(speaking) fields=note("reason","理由と具体例","誰が、いつ、どうなる？",memos)+note("words","英語のキーワード","単語やフレーズだけでOK",memos);
  else fields=note("heard","相手の理由・具体例","聞き取れたことを短く",memos)+note("question","反論のアイデア","何が気になった？",memos);
  return modalFrame(review?"振り返り":"自分用メモ",`<div id="notepad"><p class="muted">相手には見えません。退出すると消えます。</p>
    ${fields}${button("close","完了","primary yellow wide","check")}</div>`);
}
export function hints(s,speaking,memo){
  const {r,e}=speaking ? planFor(s,memo) : {};
  const t=topics[s.topic], side=mySide(s,speaking?s.speaker:other(s.speaker));
  const examples = speaking && s.topic===0 && s.stance==="pro"?`<details><summary>AREAの例</summary>
    <p class="english">I agree with the idea.<br>Exercise helps us reduce stress.<br>For example, I walk my dog after I finish my homework. I always feel better after our walk.<br>So, I think high school students should exercise every day.</p></details>`:"";
  const variant=!speaking && t[s.stance].extra?`<details><summary>別の反論例</summary><p class="english">${t[s.stance].extra}</p></details>`:"";
  const intro = !speaking?`<p class="english">But what if …?</p>`:
    s.phase==="reply"||s.phase==="counter"?`<p class="english">That’s true, but …</p>`:`<p class="english">When I …, I …</p>`;
  return modalFrame("表現ヒント",`${r?`<details><summary>選んだ内容の言い方</summary>${sample(r,e)}</details>`:""}<div class="words">${t[side].words.map(w=>`<span>${w}</span>`).join("")}</div>
  <div class="info">${intro}</div>
  ${examples}${variant}
  <details><summary>聞き返す</summary><p class="english">Could you say that again?<br>Do you mean …?</p></details>
  <details><summary>Lesson 9 の表現</summary><p class="english">Students who … <small>〜する生徒</small><br>It helps students … <small>生徒が〜するのに役立つ</small></p>
    <p>get enough sleep / stay up late / concentrate better / improve your mood / feel less stress</p></details>
  <details><summary>3つの切り返し方</summary>
    <b>例外を挙げる</b><p class="english">Some students already walk to school every day.</p>
    <b>解決策を示す</b><p class="english">We can exercise at home on snowy days.</p>
    <b>優先順位を示す</b><p class="english">I think getting enough sleep is more important than exercising every day.</p>
  </details>`);
}

function speakingGuide(s,t,option,memo){
  if(s.phase==="prep") return brainstorm(s,memo);
  if(s.phase==="claim") return ["意見を伝えよう",frames(s,t,memo)];
  if(s.phase==="counter") return ["相手の反論を聞こう",listen("聞き返すなら","Could you say that again?")];
  return ["反論に答えよう",reply(s,t,option)];
}
function listen(tag,phrase){
  return `<div class="listen">${image(false)}<div><b>${tag}</b><p lang="en">${phrase}</p></div></div>`;
}
function listeningGuide(s,t){
  if(s.phase==="prep") return ["反論を考えよう",info(t)];
  if(s.phase==="claim") return ["相手の理由を聞こう",listen("聞き返すなら","Could you say that again?")];
  if(s.phase==="counter") return ["反論を1つ返そう",counter(t,s)];
  return ["相手の答えを聞こう",listen("最後にひと言","Thank you for sharing your ideas!")];
}
export function preview(s,speaking,memos) {
  const keys=speaking?(["counter","reply"].includes(s.phase)?["answer","words"]:["reason","words"]):["heard","question"];
  return keys.map(k=>memos[k]?.trim()).filter(Boolean).join("　/　");
}
export function practice(s,seat,memos,option=1){
  const shared=seat==="shared", active=owner(s), me=shared?active:seat, mine=active===me;
  const speaking=me===s.speaker, t=topics[s.topic], prep=s.phase==="prep", last=s.phase==="reply";
  const side=mySide(s,me);
  const [title,content]=speaking?speakingGuide(s,t,option,memos):listeningGuide(s,t);
  const turn=shared?role(me)+"の番":mine?"あなたの番":"相手の番";
  const signal=prep?timer(s,mine):
    `<span class="turn ${mine?"yellow":"purple"}">${icon(mine?"mic":"phones")}${turn}</span>`;
  const action=mine?button("pass",prep?"話し始める":last?"話し終えた":"相手に渡す","primary yellow wide",last?"check":"arrow"):"";
  const quick=!speaking && (prep || s.phase==="claim")?smallAction("counterHint","反論例","book"):smallAction("hints","表現ヒント","book");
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
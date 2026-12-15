import { topics } from "./topics.js?v=2";
import { owner, other, phases } from "./game.js?v=2";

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
      <div><h2>聞き手からスタート</h2><p>ルームを作って、相手に6桁のコードを伝えよう。</p></div>
      ${button("host","ルームを作る","primary yellow","plus")}</article>
    <article class="card homecard"><div class="badge purple">${icon("mic")}</div>
      <div><h2>話し手からスタート</h2><p>相手から教えてもらったコードで参加しよう。</p></div>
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
  <li><b>ペアを作る</b><p>聞き手がルームを作り、話し手は6桁のコードで参加。1台を交互に使うこともできます。</p></li>
  <li><b>聞き手が論題と立場を選ぶ</b><p>賛成・反対は、最初に意見を言う人の立場です。初めてなら論題0で練習しよう。</p></li>
  <li><b>1分準備して、AREAで主張</b><p>主張 → 理由 → 説明・具体例 → 再主張の順で話します。話し終えたら、ボタンで相手にターンを渡そう。</p></li>
  <li><b>反論を聞いて切り返す</b><p>聞き手は相手の理由に合わせて反論を1つ。話し手はそれに答え、最後に立場をもう一度伝えます。</p></li>
  <li><b>役割を交代</b><p>2回目は別の論題で挑戦。最後に言いたかったことを振り返ろう。</p></li></ol>
  <p class="muted">2台で共有するのは論題、立場、進行状況です。マイク・録音機能はありません。会話は対面や通話で行ってください。メモはこのタブだけに残り、退出時に消えます。</p>`);
export function lobby(status,s,error){
  const invite=status==="invite", fail=status==="error", again=status==="reconnecting";
  return `<section class="center card lobby">${image(s.seat==="guest")}
  <h1>${invite?"相手にコードを伝えよう":fail?"接続を確認しよう":again?"再接続しています…":"接続しています…"}</h1>
  ${invite?`<div class="roomcode">${s.code.slice(0,3)} ${s.code.slice(3)}</div>
   <p><i></i> 相手の参加を待っています</p>
   <div class="actions">${button("copy","招待リンクをコピー","secondary","copy")}</div>
   <small>コードとリンクはペアの相手にだけ伝えてください。</small>`:
  fail?`<p role="alert">${esc(error)}</p><div class="actions">${button("retry",s.seat==="guest"&&!s.paired?"コードを再入力":"再接続する","primary yellow")}${button("shared","1台で練習する","secondary","tablet")}</div>`:
  `<div class="spinner"></div><p>${again?"練習を途中から再開します。相手の画面も開いたままにしてください。":"そのままお待ちください。"}</p>`}
  <div class="under"><button data-act="leave">${s.paired?"退出する":"戻る"}</button></div></section>`;
}
const round = (s,shared,seat)=> `<div class="round"><span class="eyebrow">ROUND ${s.round} / 2</span>
  <span>${shared?`話し手 ${role(s.speaker)}　／　聞き手 ${role(other(s.speaker))}`:`あなたは<b>${seat===s.speaker?"話し手":"聞き手"}</b>`}</span></div>`;
export function selection(s,seat,draft){
  const shared=seat==="shared", tag=round(s,shared,seat);
  if(!shared && seat!==owner(s)) return `${tag}<section class="card center lobby">${image(true)}<h1>相手が論題と立場を選んでいます</h1>
    <p>ワークシートのメモを用意しよう。選び終わると、1分間の準備が始まります。</p>
    <div class="hint">主張 → 理由 → 具体例 → 再主張</div></section>`;
  const list=topics.map((t,i)=>{
    const blocked = s.round===2 && s.previous===i;
    return `<button class="topic" data-topic="${i}" aria-pressed="${draft.topic===i}" ${blocked?"disabled":""}><span class="num">${i}</span><span><b>${t.title}${i===0?"（練習用）":""}${blocked?"　前回の論題":""}</b><span class="en" lang="en">${t.motion}</span></span>${draft.topic===i?icon("check"):""}</button>`;
  }).join("");
  return `${tag}<section class="setup"><div class="row"><h1>${shared?"聞き手"+role(owner(s))+"が選ぼう":"論題と相手の立場を選ぼう"}</h1>
  ${button("random","おまかせ","secondary","random")}</div><div class="pick"><div class="topics">${list}</div>
  <div class="card options"><h2>${shared?"話し手"+role(s.speaker):"相手"}の立場</h2>
    <div class="sides">${["pro","con"].map(v=>`<button data-side="${v}" aria-pressed="${draft.stance===v}">${stance(v)}<small>${v==="pro"?"Agree":"Disagree"}</small></button>`).join("")}</div>
    <div class="conditions"><b>${draft.topic>=0?"論題の条件":"論題を1つ選ぼう"}</b>
    <p>${topics[draft.topic]?.ja || (s.round===1?"初めてのときは、練習用の論題0がおすすめです。":"1回目とは違う論題で挑戦しよう。")}</p></div>
    ${button("start","1分間の準備を開始","primary yellow wide","arrow",draft.topic<0 || !draft.stance)}</div></div></section>`;
}

function area(s,t) {
  const agree=s.stance==="pro";
  const frames=[
    ["A","主張",agree?"I agree with the idea.":"I disagree with the idea."],
    ["R","理由","This is because …"],
    ["E","説明・具体例","For example, … <span> / </span> When I …, I …"],
    ["A","再主張","So, I think "+ending(t,agree)]
  ];
  return `<div class="frames">${frames.map(([n,ja,en])=>`<div><b class="letter">${n}</b><strong>${ja}</strong><p lang="en">${en}</p></div>`).join("")}</div>`;
}
function ending(t,agree) {
  const idea = t.motion[0].toLowerCase()+t.motion.slice(1);
  return agree ? idea : t.against || idea.replace(" should "," should not ");
}
function reply(s,t){
  return `<div class="reply">
    <b>相手の意見を受ける</b><p lang="en">I understand what you mean, but …</p>
    <div class="ways"><b>切り返し方を1つ選ぼう</b>
    <div><strong>例外</strong><span>But some students …</span></div>
    <div><strong>解決策</strong><span>We can …</span></div>
    <div><strong>優先順位</strong><span>I think A is more important than B.</span></div></div>
    <b>立場をもう一度伝える</b><p lang="en">So, I still think ${ending(t,s.stance==="pro")}</p></div>`;
}
function counter(t,s) {
  const example=t[s.stance];
  return `<div class="counter"><b>相手の理由に合う反論を1つ返そう</b>
    <p>相手が挙げた理由や例で、気になるところは？</p>
    <div class="quote"><strong>反論の例　・　聞き手用</strong>
    <p lang="en">${example.counter}</p><p>${example.point}</p></div>
    ${example.extra?`<div class="bonus">別の例　<span lang="en">${example.extra}</span></div>`:""}
    <p class="ask">自分で作るなら　<b lang="en">But what if …?</b></p></div>`;
}
const note = (id, title, hint, memos) => `<label class="note">${title}<textarea rows="2" data-note="${id}" maxlength="350" placeholder="${hint}">${esc(memos[id])}</textarea></label>`;
const notes = (s,speaking,memos) => `<aside class="card notes"><h3>${icon("note")}自分用メモ <small>共有されません</small></h3>
  ${speaking?note("reason","理由と具体例","誰が、いつ、どうなる？",memos)+note("words","英語のキーワード","単語やフレーズだけでOK",memos):
    note("heard","相手の理由・具体例","聞き取れたことを短く",memos)+note("question","反論のアイデア","何が気になった？",memos)}
  ${speaking && ["counter","reply"].includes(s.phase)?note("answer","何と言われ、どう答える？","相手の心配は何だろう？",memos):""}
  </aside>`;
export function hints(s,speaking){
  const t=topics[s.topic];
  return modalFrame("話すときのヒント",`<div class="info"><strong>聞き返す</strong><p class="english">Could you say that again?<br>Do you mean …?</p></div>
  <div class="info"><strong>${speaking?"自分の立場":"反論"}のキーワード</strong><div class="words">${t[speaking?s.stance:(s.stance==="pro"?"con":"pro")].words.map(w=>`<span>${w}</span>`).join("")}</div></div>
  <div class="info"><strong>Lesson 9 の表現</strong><p class="english">Students who … <small>〜する生徒</small><br>It helps students … <small>生徒が〜するのに役立つ</small></p><p>get enough sleep / stay up late / concentrate better / improve your mood / feel less stress</p></div>
  <div class="info"><strong>意見を受けて、切り返す</strong><p class="english">That’s true, but …<br>I understand what you mean, but …</p><p>例外を挙げる・解決策を示す・優先順位を示す</p>
  <details><summary>「毎日の運動」で3つの切り返し方を見る</summary>
    <b>例外を挙げる</b><p class="english">Some students already walk to school every day.</p>
    <b>解決策を示す</b><p class="english">We can exercise at home on snowy days.</p>
    <b>優先順位を示す</b><p class="english">I think getting enough sleep is more important than exercising every day.</p>
  </details></div>
  ${s.topic===0 && speaking && s.stance==="pro"?`<details><summary>練習用のAREAの例</summary><p class="english">I agree with the idea.<br>Exercise helps us reduce stress.<br>For example, I walk my dog after I finish my homework. I always feel better after our walk.<br>So, I think high school students should exercise every day.</p></details>`:""}`);
}
export function practice(s,seat,memos,covered) {
  const shared=seat==="shared", active=owner(s), me=shared?active:seat, mine=active===me;
  const speaking=me===s.speaker, t=topics[s.topic];
  const prep=s.phase==="prep", claim=s.phase==="claim", respond=s.phase==="reply";
  const label={prep:"準備",claim:"主張",counter:"反論",reply:"切り返し"};
  const order=phases.indexOf(s.phase);
  const guide=`<div class="progress">${Object.entries(label).map(([key,label],i)=>`<span class="${i+1===order?"current":i+1<order?"past":""}"><b>${i+1<order?"✓":i+1}</b>${label}</span>`).join("")}</div>`;
  const question=`<div class="question"><div><b>${s.topic}</b><h1 lang="en">${t.motion}</h1></div><p>${t.ja}</p></div>`;
  if(shared && covered) return `${round(s,shared,seat)}${guide}<section class="card center lobby">${image(speaking)}
  <h1>${speaking?"話し手":"聞き手"} ${role(me)} に渡そう</h1><p>${speaking?"聞こえた反論に答えよう。":"反論例は聞き手だけが見てください。"}</p>
  ${button("reveal",label[s.phase]+"の画面を開く","primary yellow")}</section>`;
  const title=prep?(speaking?"メモを確認しよう":"反論を考えよう"):mine?(claim?"意見を伝えよう":respond?"反論に答えよう":"反論を返そう"):claim?"理由を聞き取ろう":respond?"相手の答えを聞こう":"反論を聞き取ろう";
  let middle;
  if(speaking) middle=prep||claim?area(s,t):reply(s,t);
  else middle=respond?`<div class="counter"><b>自分の反論に、どう答えてくれた？</b><p>例外・解決策・優先順位のどれに近いかを考えよう。</p><div class="quote"><strong>最後にひと言</strong><p lang="en">Thank you for sharing your ideas!</p></div></div>`:counter(t,s);
  const who=shared?`話し手 ${role(s.speaker)}`:speaking?"あなた":"相手";
  const status=prep?`<span class="timer">${icon("clock")}<span id="timer">1:00</span></span>`:`<span class="turn ${mine?"yellow":"purple"}">${icon(mine?"mic":"phones")}${shared?role(active):mine?"あなた":"相手"}のターン</span>`;
  return `${round(s,shared,seat)}${guide}${question}
    <div class="board"><section class="card support">
      <div class="row"><h2>${title}</h2>${status}</div>
      <p class="position">${who}の立場　<b>${stance(s.stance)}（${s.stance==="pro"?"Agree":"Disagree"}）</b>${!speaking && !respond?"　← この意見に反論":""}</p>
      ${middle}</section>${shared?`<aside class="card notes"><h3>${icon("book")}ワークシートを使おう</h3><p>${speaking?"理由と具体例のメモを確認しよう。":"相手の理由をメモして、気になるところを探そう。"}</p><p class="english">Could you say that again?<br>Do you mean …?</p></aside>`:notes(s,speaking,memos)}</div>
    <div class="bar">${button("hints","表現ヒント","secondary","book")}
    ${mine?button("pass",prep?"準備OK・主張を始める":respond?"切り返しを終える":"話し終えた・相手に渡す","primary yellow",respond?"check":"arrow"):
      `<strong class="wait">${prep?"準備が終わると主張が始まります":"相手が話し終わると画面が切り替わります"}</strong>`}</div>`;
}
export function review(s,seat,memos){
  const shared=seat==="shared", ready=s.ready.includes(seat), first=s.round===1;
  return `${round(s,shared,seat)}
    <section class="card review"><div class="row"><div><div class="eyebrow">${first?"NICE WORK!":"WELL DONE!"}</div>
      <h1>${first?"1回目、おつかれさま！":"2回の練習が終わりました！"}</h1></div>${image(!first)}</div>
      <p class="recap">${s.topic}　${topics[s.topic].title}　／　話し手の立場　${stance(s.stance)}</p>
      ${shared?'<p>相手に何と言われ、どう答えましたか？ 言いたかったことと、次に使う英語をワークシートに書こう。</p>':
        `<h2>自分の振り返り</h2><p>言いたかったことを、次に使える簡単な英語に言い換えてみよう。</p>
        ${note("reflection","相手に何と言われ、どう答えた？","言いたかったことを日本語で書いてもOK",memos)}
        ${note("next","次に使う英語のキーワード","英語でメモしよう",memos)}`}
      ${!first && !shared?'<button class="link" data-act="history">2回分のメモを見る</button>':""}
      <div class="actions">${ready?'<b>相手の準備を待っています…</b>':button("ready",first?"役割を交代して2回目へ":"もう一度ペアで練習","primary yellow","swap")}${!first?button("leave","終了する","secondary","exit"):""}</div>
      <small>${first?"次は役割を交代して、別の論題に挑戦しよう。":"終了するとメモは消えます。必要ならワークシートに写しておこう。"}</small>
    </section>`;
}
export function historyView(memos) {
  const fields={reason:"理由と具体例",words:"キーワード",heard:"相手の理由",question:"反論",answer:"切り返し",reflection:"振り返り",next:"次に使う英語"};
  return modalFrame("2回分のメモ",[1,2].map(n=>`<div class="info"><h3>${n}回目</h3>${Object.entries(fields).filter(([k])=>memos[n][k]).map(([k,v])=>`<b>${v}</b><p>${esc(memos[n][k])}</p>`).join("")||"<p>メモはありません。</p>"}</div>`).join(""));
}
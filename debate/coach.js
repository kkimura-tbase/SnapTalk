// Content-free prompts. Selections belong to the current student on this device.
export const modes = ["練習","挑戦","本番"];
export const reactions = [
  ["わかった","I see."],
  ["もう一度","Could you say that again?"],
  ["ゆっくり","Could you speak more slowly?"],
  ["どういう意味？","What do you mean?"]
];

export function area(pro){
  return [
    ["position","A","主張",pro ? ["I agree with the idea.","I’m for this idea."] : ["I disagree with the idea.","I’m against this idea."]],
    ["reason","R","理由",["This is because …","One reason is that …","I think … because …"],"どうしてそう思う？"],
    ["example","E","具体例",["For example, …","In my case, …","When I …, I …"],"どんな場面が浮かぶ？"],
    ["ending","A","再主張",["So, I think …","That’s why I think …"]]
  ];
}

// The choice of what to challenge changes the relevant starters, not the argument.
const prompts = [
  ["You said …","Do you mean …?","What if …?","What about …?"],
  ["You think …","You said that …","What if …?","Why do you think so?"],
  ["You said … because …","Your reason was …","Is that always true?","What if …?"],
  ["In your example, …","You gave the example of …","Is that true for everyone?","What about …?"]
];
export function counter(target){
  const [echo,check,ask,alt]=prompts[target+1] || prompts[0];
  const suffix=target>=0?target:"";
  return [
    ["echo"+suffix,"","相手の意見",[echo,check]],
    ["doubt"+suffix,"","問い返す",[ask,alt]],
    ["opinion","","自分の考え",["But I think …","I see your point, but …","However, …"]],
    ["why","","理由を添える",["This is because …","One reason is that …"]]
  ];
}
export const responses = [
  ["例外","Some people may …"],
  ["解決策","We can solve this by …"],
  ["優先順位","I think … is more important than …"],
  ["条件","Even if …, …"],
  ["別の視点","From a different point of view, …"]
];
export const reply = [
  ["ack","","受け止める",["I understand what you mean, but …","I see your point, but …"]],
  ["strategy","","切り返す",responses.map(row=>row[1])],
  ["close","","再主張",["So, I still think …","That’s why I still believe …"]]
];

// A dedicated line is only sent after both people opt in during this round.
// Do not put draft text, notebook fields or the partner’s answer in a game snapshot.
export const cleanLine = value => typeof value==="string" ? value.replace(/[\r\n\t]/g," ").trim().slice(0,80) : "";
export function outgoing(s,m){
  if(s.phase!=="review" || s.show.length!==2 || m.signed?.run!==s.run) return null;
  const line=cleanLine(m.signed.text);
  return line ? {t:"line",run:s.run,line} : null;
}
export function incoming(s,m,d){
  if(d.t!=="line" || s.phase!=="review" || s.show.length!==2 || d.run!==s.run ||
    m.signed?.run!==s.run || m.partner || typeof d.line!=="string" || d.line.length>80) return false;
  const line=cleanLine(d.line);
  if(!line)return false;
  m.partner=line;
  return true;
}
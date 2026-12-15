// 論題を追加するときは末尾に同じ形で追加。配列の順番が画面の番号になる。
// pro / con は「最初に主張する人」の立場。counter はそれに対する聞き手の反論。
export const topics = [
  {
    title: "毎日の運動",
    against: "high school students don’t have to exercise every day.",
    motion: "High school students should exercise every day.",
    ja: "高校生は毎日運動すべきだ。",
    pro: {
      words: ["reduce stress", "walk my dog", "after I finish …", "feel better"],
      counter: "But some students are too busy to exercise every day.",
      point: "忙しい生徒にも、毎日運動する時間があるかな？",
      extra: "But it’s hard to go for a walk when it snows."
    },
    con: {
      words: ["a busy schedule", "after practice", "need a break", "get enough sleep"],
      counter: "Even a short walk can help us feel better. Why not walk for five minutes a day?",
      point: "短い散歩でも気分転換になるなら、毎日できるのでは？"
    }
  },
  {
    title: "始業時刻",
    motion: "High schools should start 30 minutes later.",
    ja: "始業を30分遅らせる。授業時間は同じで、終業も30分遅くなる。",
    pro: {
      words: ["get more sleep", "in the morning", "feel less tired", "concentrate better"],
      counter: "Some students may just stay up later. Will they really get more sleep?",
      point: "寝る時間も遅くなったら、本当に睡眠時間は増えるかな？"
    },
    con: {
      words: ["finish school later", "club activities", "catch the bus", "get home late"],
      counter: "Some students are too sleepy to focus in their first class. Wouldn’t a later start help them?",
      point: "1時間目に眠い生徒には、始業を遅らせるとよいのでは？"
    }
  },
  {
    title: "昼寝の時間",
    motion: "High schools should have a short nap time after lunch.",
    ja: "昼休みの最後の15分間を、静かに休む時間にする。眠るかどうかは自由。",
    pro: {
      words: ["take a short nap", "feel refreshed", "in the afternoon", "focus on class"],
      counter: "Some students want to talk with their friends during lunch break. When can they do that?",
      point: "友達と話したい生徒は、いつ話せばいいかな？"
    },
    con: {
      words: ["free time", "talk with friends", "choose how to relax", "feel sleepy"],
      counter: "Students who don’t want to sleep can just rest. Why is that a problem?",
      point: "眠りたくない人は休むだけでもよいのに、何が問題かな？"
    }
  },
  {
    title: "夜10時以降のスマホ",
    against: "high school students should be able to use their phones after 10 p.m.",
    motion: "High school students should stop using smartphones after 10 p.m.",
    ja: "高校生は夜10時以降、スマホを使うのをやめるべきだ。",
    pro: {
      words: ["stay up late", "watch videos", "go to bed earlier", "sleep well"],
      counter: "What if you need to use your phone to look up a word for your homework?",
      point: "宿題で単語を調べるためにスマホが必要なときは？"
    },
    con: {
      words: ["look up a word", "contact my family", "on my way home", "use it for schoolwork"],
      counter: "You may plan to watch just one video, but what if you keep watching until midnight?",
      point: "動画を1本だけのつもりで、夜中まで見続けたら？"
    }
  },
  {
    title: "宿題の量",
    against: "high schools should give students the same amount of homework as now.",
    motion: "High schools should give students less homework.",
    ja: "高校は、今よりも宿題の量を減らすべきだ。",
    pro: {
      words: ["more free time", "get enough sleep", "study at my own pace", "feel less stress"],
      counter: "Some students only study at home when they have homework. Won’t they study less?",
      point: "宿題があるときだけ家で勉強する生徒は、勉強時間が減るのでは？"
    },
    con: {
      words: ["review lessons", "practice every day", "build good habits", "prepare for tests"],
      counter: "Students who get home late have little time to sleep. Wouldn’t less homework help them?",
      point: "帰宅が遅い生徒には、宿題を減らすと睡眠時間を確保できるのでは？"
    }
  }
];
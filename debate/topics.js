// 論題を追加するときは末尾に同じ形で追加。配列の順番が画面の番号になる。
// pro / con は「最初に主張する人」の立場。counter はそれに対する聞き手の反論。
// ideas は任意。英文の [ ] 内だけを発表用キーワードとして表示する。
export const topics = [
  {
    title: "毎日の運動",
    against: "high school students don’t have to exercise every day.",
    motion: "High school students should exercise every day.",
    ja: "高校生は毎日運動すべきだ。",
    pro: {
      ideas: {
        question: "少し運動すると、どんないいことがある？",
        reasons: [
          {ja:"気分転換になる", en:"exercise helps us [reduce stress]",
            ask:"どんなときに気分が変わった？",
            examples:[
              {ja:"宿題の後、犬と散歩した", en:"I [walk my dog] after I finish my homework and feel better"},
              {ja:"テスト勉強の合間に体を伸ばした", en:"I [stretch for a few minutes] when I study for a test"}
            ]},
          {ja:"体力がつく", en:"we can [build stamina]",
            ask:"体力がつくと、何が楽になる？",
            examples:[
              {ja:"学校の階段で息が切れにくくなる", en:"I can [climb the stairs] at school without getting tired"},
              {ja:"体育で長く走れるようになる", en:"I can [run longer] in PE class"}
            ]},
          {ja:"友達と過ごせる", en:"we can [spend time with friends]",
            ask:"友達と何をしてみたい？",
            examples:[
              {ja:"昼休みに一緒に歩く", en:"we can [walk together] during lunch break"},
              {ja:"放課後にバスケをする", en:"we can [play basketball] after school"}
            ]}
        ]
      },
      words: ["reduce stress", "walk my dog", "after I finish …", "feel better"],
      counter: "But some students are too busy to exercise every day.",
      point: "忙しい生徒にも、毎日運動する時間があるかな？",
      extra: "But it’s hard to go for a walk when it snows."
    },
    con: {
      ideas: {
        question: "毎日運動すると、困るのはどんな人？",
        reasons: [
          {ja:"休む日が必要な人", en:"some students [need time to rest]",
            ask:"どんな日のことを思い浮かべた？",
            examples:[
              {ja:"試合の翌日で足が痛い", en:"my legs [hurt the day after a game]"},
              {ja:"風邪をひいている", en:"I need to rest when I [have a cold]"}
            ]},
          {ja:"勉強で忙しい人", en:"some students [need more time to study]",
            ask:"運動する時間が取れないのはいつ？",
            examples:[
              {ja:"テスト前で復習が多い", en:"I have to [review many lessons] before a test"},
              {ja:"宿題が夜遅くまでかかる", en:"I sometimes [do homework until late] at night"}
            ]},
          {ja:"外で安全に運動できない人", en:"it can be [dangerous to exercise outside]",
            ask:"自分の町で外に出にくいのはどんな日？",
            examples:[
              {ja:"道が凍っていて滑る", en:"I might fall on [icy roads]"},
              {ja:"吹雪で前が見えない", en:"I cannot see well [in a snowstorm]"}
            ]}
        ]
      },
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
      ideas: {
        question: "学校が30分遅く始まると、朝はどう変わる？",
        reasons: [
          {ja:"睡眠時間が増える", en:"we can [get more sleep]",
            ask:"どんな日なら、あと30分眠れると助かる？",
            examples:[
              {ja:"部活で帰りが遅かった翌朝", en:"I can still get enough sleep when I [get home late] from practice"},
              {ja:"宿題が夜までかかった翌朝", en:"I can sleep a little longer after I [stay up doing homework]"}
            ]},
          {ja:"朝食をとる余裕ができる", en:"we have [more time for breakfast]",
            ask:"朝食の時間に何ができそう？",
            examples:[
              {ja:"パンだけの日に卵も焼ける", en:"I can [cook an egg] instead of just eating toast"},
              {ja:"朝食を抜かずにすむ", en:"I do not have to [skip breakfast] to catch the bus"}
            ]},
          {ja:"1時間目に集中できる", en:"we can [concentrate better] in the morning",
            ask:"眠くないと、授業中に何ができる？",
            examples:[
              {ja:"英語の説明を最後まで聞ける", en:"I can [listen carefully] to my English teacher"},
              {ja:"数学の計算ミスが減る", en:"I can [make fewer mistakes] in math class"}
            ]}
        ]
      },
      words: ["get more sleep", "in the morning", "feel less tired", "concentrate better"],
      counter: "Some students may just stay up later. Will they really get more sleep?",
      point: "寝る時間も遅くなったら、本当に睡眠時間は増えるかな？"
    },
    con: {
      ideas: {
        question: "学校が終わるのも30分遅くなると、何が困る？",
        reasons: [
          {ja:"帰りのバスに間に合わない", en:"some students may [miss their bus]",
            ask:"いつものバスを逃すと、どうなる？",
            examples:[
              {ja:"次の便まで1時間待つ", en:"I may have to [wait an hour] for the next bus"},
              {ja:"家族に迎えを頼む", en:"my parents may have to [pick me up] at school"}
            ]},
          {ja:"放課後の時間が減る", en:"we have [less time after school]",
            ask:"どんな予定に影響しそう？",
            examples:[
              {ja:"明るいうちに練習できる時間が減る", en:"we have less time to [practice outside] before dark"},
              {ja:"夕食の準備を手伝えない", en:"I may not get home in time to [help with dinner]"}
            ]},
          {ja:"寝る時刻も遅くなる", en:"we may [go to bed later]",
            ask:"帰宅が遅いと、何が後ろにずれる？",
            examples:[
              {ja:"宿題を始めるのが夜9時になる", en:"I may not [start my homework] until 9 p.m."},
              {ja:"部活の後の夕食が遅くなる", en:"I may [eat dinner later] after practice"}
            ]}
        ]
      },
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
      ideas: {
        question: "昼休みに15分静かに休めたら、何がよくなる？",
        reasons: [
          {ja:"午後の授業に集中できる", en:"a short rest helps us [focus in class]",
            ask:"眠くなりやすい時間に何ができそう？",
            examples:[
              {ja:"5時間目にしっかりノートを取れる", en:"I can [take notes] in my first class after lunch"},
              {ja:"午後の英語の話を聞き取れる", en:"I can [listen more carefully] in English class"}
            ]},
          {ja:"気持ちを落ち着けられる", en:"quiet time helps us [relax]",
            ask:"どんなときに静かな時間がほしい？",
            examples:[
              {ja:"午前のテストで緊張した後", en:"I can relax at lunchtime [after a morning test]"},
              {ja:"発表の前に深呼吸したいとき", en:"I can [take a deep breath] before a presentation"}
            ]},
          {ja:"朝が早い人も一息つける", en:"students who get up early can [get some rest]",
            ask:"朝早く起きるのは、例えばどんな人？",
            examples:[
              {ja:"朝練がある人", en:"some students have [morning practice] before school"},
              {ja:"早いバスで通う人", en:"some students have to [take an early bus] to school"}
            ]}
        ]
      },
      words: ["take a short nap", "feel refreshed", "in the afternoon", "focus on class"],
      counter: "Some students want to talk with their friends during lunch break. When can they do that?",
      point: "友達と話したい生徒は、いつ話せばいいかな？"
    },
    con: {
      ideas: {
        question: "昼休みに15分静かに過ごすと、何をする時間が減る？",
        reasons: [
          {ja:"友達と話す時間が減る", en:"we have [less time to talk] with friends",
            ask:"昼休みにはどんな話をしている？",
            examples:[
              {ja:"別のクラスの友達と近況を話す", en:"I [talk with friends] from other classes at lunch"},
              {ja:"友達と週末の予定を決める", en:"my friends and I [make plans for the weekend] at lunch"}
            ]},
          {ja:"体を動かす時間が減る", en:"we have [less time to exercise] at lunch",
            ask:"いつもどんなふうに体を動かす？",
            examples:[
              {ja:"体育館でバスケをする", en:"I [play basketball] in the gym after lunch"},
              {ja:"友達と校庭でサッカーをする", en:"I [play soccer] with friends during lunch break"}
            ]},
          {ja:"相談をする時間が減る", en:"we have [less time to ask for help]",
            ask:"誰に何を聞きたい？",
            examples:[
              {ja:"友達に数学の解き方を聞く", en:"I [ask a friend for help] with math at lunch"},
              {ja:"先生に宿題の質問をする", en:"I [ask my teacher about homework] after lunch"}
            ]}
        ]
      },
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
      ideas: {
        question: "夜10時にスマホを置くと、何がよくなる？",
        reasons: [
          {ja:"早く寝られる", en:"we can [go to bed earlier]",
            ask:"スマホで夜更かしするのはどんなとき？",
            examples:[
              {ja:"動画を次々に見てしまうとき", en:"I often [watch one video after another] in bed"},
              {ja:"友達とのチャットが続くとき", en:"I sometimes [chat with friends] until midnight"}
            ]},
          {ja:"勉強に集中できる", en:"we can [focus on our homework]",
            ask:"スマホが気になって手が止まるのはどんなとき？",
            examples:[
              {ja:"英単語の勉強中に通知が来るとき", en:"I stop studying English when I [get a message]"},
              {ja:"宿題の途中でSNSを開くとき", en:"I often [check social media] while doing homework"}
            ]},
          {ja:"寝る前にリラックスできる", en:"we can [relax before bed]",
            ask:"スマホを置いて、代わりに何をする？",
            examples:[
              {ja:"好きな本をゆっくり読む", en:"I can [read a book] before I go to sleep"},
              {ja:"家族と今日の出来事を話す", en:"I can [talk with my family] about my day"}
            ]}
        ]
      },
      words: ["stay up late", "watch videos", "go to bed earlier", "sleep well"],
      counter: "What if you need to use your phone to look up a word for your homework?",
      point: "宿題で単語を調べるためにスマホが必要なときは？"
    },
    con: {
      ideas: {
        question: "夜10時を過ぎても、スマホが必要なのはどんなとき？",
        reasons: [
          {ja:"宿題で調べ物をするとき", en:"we sometimes [need our phones for homework]",
            ask:"何を調べたい？",
            examples:[
              {ja:"英語の課題で単語の意味を調べる", en:"I sometimes [look up a word] for my English homework"},
              {ja:"数学の解説動画を見る", en:"I sometimes [watch a math video] to understand a problem"}
            ]},
          {ja:"家族に連絡したいとき", en:"we may need to [contact our family]",
            ask:"夜遅く、どんな連絡をしたい？",
            examples:[
              {ja:"バスが遅れて帰宅が遅くなると伝える", en:"I can [call my parents] if my bus is late"},
              {ja:"塾の後に迎えを頼む", en:"I can [ask for a ride home] after cram school"}
            ]},
          {ja:"明日の予定を確かめるとき", en:"we may need to [check plans for tomorrow]",
            ask:"寝る前に何を確かめる？",
            examples:[
              {ja:"朝のバスの時刻を確認する", en:"I can [check the bus schedule] for the next morning"},
              {ja:"部活の集合時間を確認する", en:"I can [check the meeting time] for my team"}
            ]}
        ]
      },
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
      ideas: {
        question: "宿題が今より減ったら、空いた時間で何ができる？",
        reasons: [
          {ja:"睡眠時間を増やせる", en:"we can [get more sleep]",
            ask:"早く寝たいのはどんな日？",
            examples:[
              {ja:"部活が長引いて疲れた日", en:"I can go to bed early [after a long practice]"},
              {ja:"次の日に早いバスに乗る日", en:"I can go to bed early when I have to [get up at five] the next day"}
            ]},
          {ja:"苦手なことを復習できる", en:"we can [study at our own pace]",
            ask:"自分で何を練習したい？",
            examples:[
              {ja:"数学で間違えた問題を解き直す", en:"I can [try difficult math problems again]"},
              {ja:"覚えていない英単語を復習する", en:"I can [review English words] that I find difficult"}
            ]},
          {ja:"好きなことに時間を使える", en:"we have [more time for hobbies]",
            ask:"いつも時間が足りないのはどんなこと？",
            examples:[
              {ja:"夕食後にギターを練習する", en:"I can [practice the guitar] after dinner"},
              {ja:"寝る前に好きな本を読む", en:"I can [read my favorite book] before bed"}
            ]}
        ]
      },
      words: ["more free time", "get enough sleep", "study at my own pace", "feel less stress"],
      counter: "Some students only study at home when they have homework. Won’t they study less?",
      point: "宿題があるときだけ家で勉強する生徒は、勉強時間が減るのでは？"
    },
    con: {
      ideas: {
        question: "今の量の宿題は、どんな役に立っている？",
        reasons: [
          {ja:"毎日勉強する習慣がつく", en:"homework helps us [study every day]",
            ask:"宿題のおかげで続いていることは？",
            examples:[
              {ja:"毎晩、英語を音読する", en:"I [read English aloud] every night for homework"},
              {ja:"夕食後に数学を10分解く", en:"I [practice math for ten minutes] after dinner"}
            ]},
          {ja:"授業で習ったことを忘れにくい", en:"homework helps us [remember what we learn]",
            ask:"何をもう一度練習している？",
            examples:[
              {ja:"その日に習った英単語を書く", en:"I [write down new words] after English class"},
              {ja:"数学の公式を使って問題を解く", en:"I [use a new formula] to solve math problems at home"}
            ]},
          {ja:"苦手なところに気づける", en:"homework helps us [find our mistakes]",
            ask:"家で解いて初めて気づいたことは？",
            examples:[
              {ja:"英単語のつづりを間違えた", en:"I found a [spelling mistake] in my English homework"},
              {ja:"数学の途中で解き方がわからなくなった", en:"I [got stuck on a math problem] at home"}
            ]}
        ]
      },
      words: ["review lessons", "practice every day", "build good habits", "prepare for tests"],
      counter: "Students who get home late have little time to sleep. Wouldn’t less homework help them?",
      point: "帰宅が遅い生徒には、宿題を減らすと睡眠時間を確保できるのでは？"
    }
  }
];
/* 質問データ  ふりがな表記: {漢字|かんじ} → <ruby> に変換されます */
window.CATEGORIES = [
  { id: "enter",    icon: "👋", name: "{入室|にゅうしつ}・あいさつ／{自己紹介|じこしょうかい}", en: "Entering & self-introduction" },
  { id: "motive",   icon: "🎯", name: "{志望動機|しぼうどうき}", en: "Reason for applying" },
  { id: "strength", icon: "⭐", name: "{長所|ちょうしょ}・{短所|たんしょ}", en: "Strengths & weaknesses" },
  { id: "school",   icon: "🏫", name: "{学校|がっこう}{生活|せいかつ}・アルバイト{経験|けいけん}", en: "School life & part-time job" },
  { id: "japan",    icon: "🗾", name: "{日本|にほん}で{働|はたら}くこと", en: "Working in Japan (visa, future, Japanese study)" },
  { id: "attitude", icon: "🤝", name: "{仕事|しごと}への{姿勢|しせい}", en: "Attitude toward work" },
  { id: "reverse",  icon: "❓", name: "{逆質問|ぎゃくしつもん}", en: "Your questions to the company" },
  { id: "exit",     icon: "🙇", name: "{退室|たいしつ}", en: "Leaving the interview" }
];

window.QUESTIONS = [
/* ===== 入室・あいさつ／自己紹介 ===== */
{ id: "q01", cat: "enter",
  q: "{私|わたし}の{声|こえ}は{聞|き}こえますか。{顔|かお}も{見|み}えますか。",
  qEn: "Can you hear my voice? Can you see my face too?",
  a: "はい、よく{聞|き}こえます。{顔|かお}もよく{見|み}えます。{本日|ほんじつ}はよろしくお{願|ねが}いいたします。",
  aEn: "Yes, I can hear you well, and I can see your face too. Thank you for having me today.",
  tips: [
    { ja: "{大|おお}きな{声|こえ}で、{少|すこ}しゆっくり{答|こた}えましょう。{最初|さいしょ}の{返事|へんじ}で{印象|いんしょう}が{決|き}まります。", en: "Answer in a loud voice, a little slowly. The first reply sets the first impression." },
    { ja: "{聞|き}こえないときは、{正直|しょうじき}に「すみません、{聞|き}こえません」と{言|い}いましょう。", en: "If you can't hear, honestly say “Sorry, I can't hear you.”" }
  ] },
{ id: "q02", cat: "enter",
  q: "では、{自己紹介|じこしょうかい}をお{願|ねが}いします。",
  qEn: "Then, please introduce yourself.",
  a: "{初|はじ}めまして。{私|わたし}は○○○○と{申|もう}します。ネパールから{来|き}ました。{今|いま}、○○{専門学校|せんもんがっこう}で、ITを{勉強|べんきょう}しています。{日本語|にほんご}は{毎日|まいにち}{勉強|べんきょう}していて、{今|いま}はN3を{目指|めざ}しています。{本日|ほんじつ}はよろしくお{願|ねが}いいたします。",
  aEn: "Nice to meet you. My name is ○○○○. I came from Nepal. Now I am studying IT at ○○ vocational school. I study Japanese every day and I am aiming for N3. Thank you for having me today.",
  tips: [
    { ja: "{名前|なまえ}→{出身|しゅっしん}→{学校|がっこう}→{一言|ひとこと}の{順|じゅん}で、{三十秒|さんじゅうびょう}から{一分|いっぷん}ぐらいで{話|はな}しましょう。", en: "Order: name → home country → school → one extra point. About 30–60 seconds." },
    { ja: "「〜と{申|もう}します」は{丁寧|ていねい}な{言|い}い{方|かた}です。「〜です」より{面接|めんせつ}に{合|あ}います。○○は{自分|じぶん}のことに{変|か}えましょう。", en: "“〜to mōshimasu” is the polite way to say your name. Replace ○○ with your own information." }
  ] },
{ id: "q03", cat: "enter",
  q: "{出身|しゅっしん}はどちらですか。いつ{日本|にほん}に{来|き}ましたか。",
  qEn: "Where are you from? When did you come to Japan?",
  a: "ネパールのカトマンズ{出身|しゅっしん}です。{二年前|にねんまえ}の{四月|しがつ}に{日本|にほん}に{来|き}ました。{最初|さいしょ}は{日本語|にほんご}が{難|むずか}しかったですが、{今|いま}は{日本|にほん}の{生活|せいかつ}に{慣|な}れました。",
  aEn: "I am from Kathmandu, Nepal. I came to Japan in April two years ago. At first Japanese was difficult, but now I am used to life in Japan.",
  tips: [
    { ja: "{質問|しつもん}は{二|ふた}つです。{両方|りょうほう}{答|こた}えましょう。", en: "There are two questions. Answer both." },
    { ja: "「{慣|な}れました」など、{今|いま}の{気持|きも}ちを{一言|ひとこと}{入|い}れると{良|よ}いです。", en: "Add a short comment about how you feel now, such as “I got used to it.”" }
  ] },
{ id: "q04", cat: "enter",
  q: "{休|やす}みの{日|ひ}は、{何|なに}をしていますか。{趣味|しゅみ}を{教|おし}えてください。",
  qEn: "What do you do on your days off? Please tell me your hobbies.",
  a: "{休|やす}みの{日|ひ}は、{友達|ともだち}とサッカーをしたり、{料理|りょうり}をしたりしています。サッカーは{体力|たいりょく}がつくので、{仕事|しごと}にも{役|やく}に{立|た}つと{思|おも}います。",
  aEn: "On my days off, I play soccer with friends and cook. Soccer builds stamina, so I think it will also be useful for work.",
  tips: [
    { ja: "{趣味|しゅみ}のあとに、「{仕事|しごと}にどうつながるか」を{一言|ひとこと}{言|い}うと、よい{印象|いんしょう}になります。", en: "After your hobby, add one phrase on how it connects to work." },
    { ja: "「ゲームだけ」「{寝|ね}ているだけ」は{印象|いんしょう}がよくありません。{活動的|かつどうてき}なことを{話|はな}しましょう。", en: "“Only games” or “only sleeping” gives a weak impression. Talk about something active." }
  ] },

/* ===== 志望動機 ===== */
{ id: "q05", cat: "motive",
  q: "{当社|とうしゃ}を{志望|しぼう}した{理由|りゆう}を{教|おし}えてください。",
  qEn: "Please tell me why you applied to our company.",
  a: "{御社|おんしゃ}を{志望|しぼう}した{理由|りゆう}は、{二|ふた}つあります。{一|ひと}つ{目|め}は、{御社|おんしゃ}が{外国人|がいこくじん}の{社員|しゃいん}を{大切|たいせつ}にしていると{知|し}ったからです。{二|ふた}つ{目|め}は、{学校|がっこう}で{学|まな}んだ{知識|ちしき}を{生|い}かして{働|はたら}けると{思|おも}ったからです。ぜひ{御社|おんしゃ}で{働|はたら}きたいです。",
  aEn: "I have two reasons for applying to your company. First, I learned that your company values foreign employees. Second, I thought I could use what I learned at school. I really want to work at your company.",
  tips: [
    { ja: "{結論|けつろん}→{理由|りゆう}→{具体例|ぐたいれい}の{順|じゅん}で{話|はな}します。「{理由|りゆう}は{二|ふた}つあります」と{言|い}うと{分|わ}かりやすいです。", en: "Conclusion → reason → example. Saying “I have two reasons” makes it easy to follow." },
    { ja: "{話|はな}すときは「{御社|おんしゃ}」、{書|か}くときは「{貴社|きしゃ}」を{使|つか}います。", en: "Use “onsha” when speaking and “kisha” when writing." },
    { ja: "その{会社|かいしゃ}だけの{理由|りゆう}を{言|い}いましょう。{面接|めんせつ}の{前|まえ}にホームページを{見|み}ておきます。", en: "Give a reason specific to that company. Check their website before the interview." }
  ] },
{ id: "q06", cat: "motive",
  q: "なぜこの{仕事|しごと}を{選|えら}びましたか。",
  qEn: "Why did you choose this kind of work?",
  a: "{私|わたし}がこの{仕事|しごと}を{選|えら}んだ{理由|りゆう}は、{人|ひと}の{役|やく}に{立|た}ちたいからです。{学校|がっこう}の{実習|じっしゅう}で、お{客|きゃく}さまに「ありがとう」と{言|い}われて、とてもうれしかったです。この{仕事|しごと}をずっと{続|つづ}けたいと{思|おも}いました。",
  aEn: "I chose this work because I want to be useful to people. During my school practice, a customer said “thank you” and I was very happy. I wanted to continue this work for a long time.",
  tips: [
    { ja: "「{実習|じっしゅう}で〜」「アルバイトで〜」のように、{本当|ほんとう}の{経験|けいけん}を{一|ひと}つ{話|はな}しましょう。", en: "Mention one real experience, such as practice at school or a part-time job." },
    { ja: "「お{金|かね}のため」だけの{理由|りゆう}は{避|さ}けましょう。", en: "Avoid giving only “for money” as your reason." }
  ] },
{ id: "q07", cat: "motive",
  q: "{当社|とうしゃ}について、{知|し}っていることを{教|おし}えてください。",
  qEn: "Please tell me what you know about our company.",
  a: "はい。{御社|おんしゃ}は、○○の{事業|じぎょう}をしている{会社|かいしゃ}だと{知|し}っています。ホームページで、{社員|しゃいん}のみなさんが{協力|きょうりょく}して{働|はたら}いている{様子|ようす}を{見|み}ました。{私|わたし}もその{一員|いちいん}になりたいと{思|おも}いました。",
  aEn: "Yes. I know that your company does ○○ business. On your website I saw how everyone works together. I wanted to become one of them.",
  tips: [
    { ja: "{面接|めんせつ}の{前|まえ}に、{会社|かいしゃ}の{仕事|しごと}・{特徴|とくちょう}を{一|ひと}つ{覚|おぼ}えておきましょう。○○に{入|い}れます。", en: "Before the interview, memorize one thing about the company's business or features and put it in ○○." },
    { ja: "{正|ただ}しく{知|し}らないことは{言|い}わないでください。", en: "Don't say things you are not sure about." }
  ] },
{ id: "q08", cat: "motive",
  q: "{入社|にゅうしゃ}したら、どんな{仕事|しごと}をしたいですか。",
  qEn: "If you join us, what kind of work do you want to do?",
  a: "まず、{先輩|せんぱい}から{仕事|しごと}を{早|はや}く{覚|おぼ}えたいです。そして、{仕事|しごと}に{慣|な}れたら、{外国|がいこく}のお{客|きゃく}さまへの{対応|たいおう}にも{挑戦|ちょうせん}したいです。{母国語|ぼこくご}と{日本語|にほんご}が{使|つか}えるので、{会社|かいしゃ}の{役|やく}に{立|た}てると{思|おも}います。",
  aEn: "First, I want to learn the work quickly from my seniors. Then, when I am used to the work, I want to try serving foreign customers. I can use my native language and Japanese, so I think I can help the company.",
  tips: [
    { ja: "「まず〜、そして〜」と{順番|じゅんばん}に{話|はな}すと{分|わ}かりやすいです。", en: "Use “first… and then…” to make the order clear." },
    { ja: "{自分|じぶん}の{強|つよ}み（{母国語|ぼこくご}・IT{知識|ちしき}など）を{会社|かいしゃ}の{仕事|しごと}につなげましょう。", en: "Connect your strengths (native language, IT skills, etc.) to the company's work." }
  ] },

/* ===== 長所・短所 ===== */
{ id: "q09", cat: "strength",
  q: "あなたの{長所|ちょうしょ}は{何|なん}ですか。",
  qEn: "What are your strong points?",
  a: "{私|わたし}の{長所|ちょうしょ}は、{最後|さいご}まであきらめないことです。{日本語|にほんご}の{勉強|べんきょう}は{難|むずか}しかったですが、{毎日|まいにち}{二時間|にじかん}{勉強|べんきょう}して、{一年|いちねん}でN3に{合格|ごうかく}しました。{仕事|しごと}でも、{最後|さいご}まで{頑張|がんば}ります。",
  aEn: "My strong point is that I never give up. Japanese was difficult, but I studied two hours every day and passed N3 in one year. At work too, I will do my best until the end.",
  tips: [
    { ja: "{長所|ちょうしょ}を{一|ひと}つ{言|い}ったあと、{必|かなら}ず{具体的|ぐたいてき}な{例|れい}を{話|はな}します。", en: "After stating one strength, always give a concrete example." },
    { ja: "{数字|すうじ}（{二時間|にじかん}、{一年|いちねん}など）を{入|い}れると、{本当|ほんとう}の{話|はなし}だと{伝|つた}わります。", en: "Numbers (two hours, one year) make your story more convincing." }
  ] },
{ id: "q10", cat: "strength",
  q: "あなたの{短所|たんしょ}は{何|なん}ですか。",
  qEn: "What are your weak points?",
  a: "{私|わたし}の{短所|たんしょ}は、{心配|しんぱい}しすぎることです。{失敗|しっぱい}したくないので、{何度|なんど}も{確認|かくにん}して、{時間|じかん}がかかることがあります。ですから、{今|いま}は{時間|じかん}を{決|き}めて{確認|かくにん}するようにしています。",
  aEn: "My weak point is that I worry too much. Because I don't want to fail, I check many times and sometimes it takes time. So now I set a time limit for checking.",
  tips: [
    { ja: "{短所|たんしょ}を{言|い}ったあと、「{直|なお}すために{何|なに}をしているか」を{必|かなら}ず{話|はな}します。", en: "After the weak point, always say what you are doing to improve it." },
    { ja: "「{特|とく}にありません」や、{仕事|しごと}で{困|こま}る{短所|たんしょ}（{遅刻|ちこく}など）は{避|さ}けましょう。", en: "Avoid “none in particular” or weaknesses that matter at work (e.g., being late)." }
  ] },
{ id: "q11", cat: "strength",
  q: "{友達|ともだち}から、どんな{人|ひと}だと{言|い}われますか。",
  qEn: "What kind of person do your friends say you are?",
  a: "{友達|ともだち}から、「{明|あか}るくて、{親切|しんせつ}な{人|ひと}」と{言|い}われます。{困|こま}っている{人|ひと}がいたら、{声|こえ}をかけるようにしています。{先月|せんげつ}も、{新|あたら}しい{留学生|りゅうがくせい}に{学校|がっこう}を{案内|あんない}しました。",
  aEn: "My friends say I am a cheerful and kind person. If someone is in trouble, I try to speak to them. Last month I also showed a new international student around the school.",
  tips: [
    { ja: "「〜と{言|い}われます」のあとに、{例|れい}を{一|ひと}つ{話|はな}しましょう。", en: "After “people say I am…”, give one example." },
    { ja: "{長所|ちょうしょ}の{質問|しつもん}と{似|に}ていますが、{他|ほか}の{人|ひと}から{見|み}た{自分|じぶん}を{話|はな}します。", en: "It is similar to the strengths question, but here you describe how others see you." }
  ] },

/* ===== 学校生活・アルバイト経験 ===== */
{ id: "q12", cat: "school",
  q: "{学校|がっこう}で{一番|いちばん}{頑張|がんば}ったことは{何|なん}ですか。",
  qEn: "What did you work hardest on at school?",
  a: "{私|わたし}が{一番|いちばん}{頑張|がんば}ったことは、グループ{発表|はっぴょう}です。{日本人|にほんじん}の{学生|がくせい}と{一緒|いっしょ}に{資料|しりょう}を{作|つく}りました。{意見|いけん}が{合|あ}わないときは、よく{話|はな}し{合|あ}いました。{発表|はっぴょう}は{成功|せいこう}して、{先生|せんせい}にほめられました。チームで{働|はたら}く{大切|たいせつ}さを{学|まな}びました。",
  aEn: "What I worked hardest on was a group presentation. I made materials together with Japanese students. When our opinions differed, we talked a lot. The presentation was a success and the teacher praised us. I learned the importance of working in a team.",
  tips: [
    { ja: "{結論|けつろん}（{何|なに}を{頑張|がんば}ったか）→{具体例|ぐたいれい}→{学|まな}んだこと、の{順|じゅん}で{話|はな}します。", en: "Order: what you worked on → concrete example → what you learned." },
    { ja: "「{学|まな}んだこと」で{終|お}わると、よい{印象|いんしょう}になります。", en: "Ending with “what I learned” leaves a good impression." }
  ] },
{ id: "q13", cat: "school",
  q: "アルバイトの{経験|けいけん}について{教|おし}えてください。",
  qEn: "Please tell me about your part-time job experience.",
  a: "コンビニで{二年間|にねんかん}アルバイトをしています。{週|しゅう}に{四日|よっか}、{一日|いちにち}{四時間|よじかん}{働|はたら}いています。レジと{商品|しょうひん}の{整理|せいり}をしています。お{客|きゃく}さまに{笑顔|えがお}で{挨拶|あいさつ}することを{大切|たいせつ}にしています。",
  aEn: "I have been working part-time at a convenience store for two years. I work four days a week, four hours a day. I do the register and arranging products. I value greeting customers with a smile.",
  tips: [
    { ja: "{場所|ばしょ}・{期間|きかん}・{仕事|しごと}の{内容|ないよう}・{気|き}をつけていること、の{順|じゅん}で{話|はな}しましょう。", en: "Order: place, period, duties, what you pay attention to." },
    { ja: "{日本語|にほんご}を{使|つか}った{経験|けいけん}は、とてもよいアピールになります。", en: "Experience using Japanese at work is a strong appeal point." }
  ] },
{ id: "q14", cat: "school",
  q: "{失敗|しっぱい}した{経験|けいけん}と、そこから{学|まな}んだことを{教|おし}えてください。",
  qEn: "Please tell me about a time you failed and what you learned from it.",
  a: "アルバイトで、{注文|ちゅうもん}の{数|かず}を{間違|まちが}えたことがあります。すぐに{店長|てんちょう}に{報告|ほうこく}して、{謝|あやま}りました。それから、{注文|ちゅうもん}の{前|まえ}に{必|かなら}ず{二回|にかい}{確認|かくにん}しています。{失敗|しっぱい}したときは、すぐ{報告|ほうこく}することが{大切|たいせつ}だと{学|まな}びました。",
  aEn: "At my part-time job, I once got the order quantity wrong. I immediately reported it to the manager and apologized. Since then, I always check twice before ordering. I learned that when you fail, it is important to report right away.",
  tips: [
    { ja: "{失敗|しっぱい}→どうしたか→{今|いま}はどうしているか、の{順|じゅん}で{話|はな}します。", en: "Order: the failure → what you did → what you do now." },
    { ja: "{失敗|しっぱい}は{小|ちい}さいものでOKです。{大事|だいじ}なのは{反省|はんせい}と{改善|かいぜん}です。", en: "A small failure is fine. What matters is reflection and improvement." }
  ] },
{ id: "q15", cat: "school",
  q: "{学校|がっこう}では{何|なに}を{勉強|べんきょう}していますか。それは{仕事|しごと}にどう{役|やく}に{立|た}ちますか。",
  qEn: "What are you studying at school? How will it help your work?",
  a: "{学校|がっこう}では、パソコンの{使|つか}い{方|かた}とプログラミングを{勉強|べんきょう}しています。{資料|しりょう}を{作|つく}ったり、データを{整理|せいり}したりするときに{役|やく}に{立|た}つと{思|おも}います。",
  aEn: "At school I study how to use computers and programming. I think it will help when I make documents and organize data.",
  tips: [
    { ja: "{自分|じぶん}の{専門|せんもん}に{変|か}えて{答|こた}えましょう（{例|れい}：{保育|ほいく}、{介護|かいご}、ITなど）。", en: "Change the content to your own field (e.g., childcare, nursing care, IT)." },
    { ja: "「{勉強|べんきょう}していること」と「{仕事|しごと}で{使|つか}えること」をつなげるのがポイントです。", en: "Key point: connect what you study with what you can use at work." }
  ] },

/* ===== 日本で働くこと ===== */
{ id: "q16", cat: "japan",
  q: "どうして{日本|にほん}で{働|はたら}きたいのですか。",
  qEn: "Why do you want to work in Japan?",
  a: "{日本|にほん}の{会社|かいしゃ}は、{仕事|しごと}を{丁寧|ていねい}にして、{時間|じかん}を{守|まも}ると{思|おも}います。{私|わたし}は{日本|にほん}で{働|はたら}いて、{新|あたら}しい{技術|ぎじゅつ}とマナーを{学|まな}びたいです。そして、{長|なが}く{働|はたら}いて、{会社|かいしゃ}の{役|やく}に{立|た}ちたいです。",
  aEn: "I think Japanese companies do their work carefully and keep time. I want to work in Japan and learn new skills and manners. And I want to work for a long time and be useful to the company.",
  tips: [
    { ja: "「{長|なが}く{働|はたら}きたい」という{気持|きも}ちを{伝|つた}えると、{会社|かいしゃ}は{安心|あんしん}します。", en: "Saying you want to work long-term reassures the company." },
    { ja: "「{給料|きゅうりょう}が{高|たか}いから」だけの{理由|りゆう}は{避|さ}けましょう。", en: "Avoid saying only “because the salary is high.”" }
  ] },
{ id: "q17", cat: "japan",
  q: "{在留資格|ざいりゅうしかく}は{何|なん}ですか。{卒業後|そつぎょうご}はどうしますか。",
  qEn: "What is your residence status? What will you do after graduation?",
  a: "{現在|げんざい}は「{留学|りゅうがく}」の{在留資格|ざいりゅうしかく}です。{卒業|そつぎょう}したあと、{就労|しゅうろう}ビザに{変更|へんこう}したいです。{手続|てつづ}きについては、{学校|がっこう}の{先生|せんせい}と{相談|そうだん}しながら{進|すす}めます。{会社|かいしゃ}にも、{必要|ひつよう}な{書類|しょるい}はすぐに{出|だ}します。",
  aEn: "My current residence status is “Student.” After graduating, I want to change to a work visa. I will proceed while consulting my school teachers. I will also submit the necessary documents to the company right away.",
  tips: [
    { ja: "{本当|ほんとう}のことを{話|はな}しましょう。{在留|ざいりゅう}カードの{期限|きげん}を{覚|おぼ}えておきます。※{自分|じぶん}の{状況|じょうきょう}に{合|あ}わせて{変|か}えてください。", en: "Tell the truth. Remember the expiry date of your residence card. *Change the answer to fit your own situation." },
    { ja: "「{手続|てつづ}きは{協力|きょうりょく}します」という{姿勢|しせい}を{見|み}せると{安心|あんしん}されます。", en: "Showing that you will cooperate with the procedures reassures the company." }
  ] },
{ id: "q18", cat: "japan",
  q: "{五年後|ごねんご}、どんな{自分|じぶん}になっていたいですか。",
  qEn: "What kind of person do you want to be in five years?",
  a: "{五年後|ごねんご}には、{一人|ひとり}で{仕事|しごと}ができる{社員|しゃいん}になっていたいです。{日本語|にほんご}もN2に{合格|ごうかく}して、{後輩|こうはい}に{仕事|しごと}を{教|おし}えられるようになりたいです。{長|なが}く{御社|おんしゃ}で{働|はたら}きたいと{考|かんが}えています。",
  aEn: "In five years, I want to be an employee who can work independently. I also want to pass N2 and be able to teach my juniors. I would like to work at your company for a long time.",
  tips: [
    { ja: "{仕事|しごと}・{日本語|にほんご}・{人|ひと}との{関|かか}わり、の{中|なか}から{二|ふた}つぐらいを{話|はな}しましょう。", en: "Pick about two themes: work, Japanese, relationships." },
    { ja: "「{自分|じぶん}の{会社|かいしゃ}を{作|つく}りたい」だけだと、{会社|かいしゃ}は{心配|しんぱい}します。", en: "Saying only “I want to start my own company” may worry the interviewer." }
  ] },
{ id: "q19", cat: "japan",
  q: "{日本語|にほんご}はどのくらい{話|はな}せますか。これからどう{勉強|べんきょう}しますか。",
  qEn: "How well can you speak Japanese? How will you study from now?",
  a: "{日常|にちじょう}の{会話|かいわ}はできますが、{仕事|しごと}の{難|むずか}しい{言葉|ことば}は、まだ{勉強|べんきょう}が{必要|ひつよう}です。これから、{毎日|まいにち}{三十分|さんじゅっぷん}、{日本語|にほんご}のニュースを{聞|き}いて、{新|あたら}しい{言葉|ことば}を{覚|おぼ}えます。{聞|き}き{取|と}れなかったときは、{確認|かくにん}するようにします。",
  aEn: "I can do daily conversation, but I still need to study difficult work words. From now on, I will listen to Japanese news for 30 minutes every day and learn new words. When I cannot catch something, I will make sure to confirm.",
  tips: [
    { ja: "「できます」と「{勉強|べんきょう}が{必要|ひつよう}です」の{両方|りょうほう}を{正直|しょうじき}に{話|はな}しましょう。", en: "Honestly say both what you can do and what you still need to study." },
    { ja: "{具体的|ぐたいてき}な{勉強|べんきょう}の{方法|ほうほう}（ニュース、{日記|にっき}、アプリなど）を{言|い}いましょう。", en: "Mention a concrete study method (news, diary, apps, etc.)." }
  ] },
{ id: "q20", cat: "japan",
  q: "{日本|にほん}の{生活|せいかつ}で、{困|こま}ったことはありますか。どうしましたか。",
  qEn: "Have you had any trouble in life in Japan? What did you do?",
  a: "{最初|さいしょ}は、ごみの{出|だ}し{方|かた}が{分|わ}からなくて{困|こま}りました。{大家|おおや}さんに{聞|き}いて、ルールを{教|おし}えてもらいました。{分|わ}からないことは{早|はや}く{聞|き}いたほうがいいと{学|まな}びました。",
  aEn: "At first, I didn't know how to put out garbage and was in trouble. I asked my landlord and was taught the rules. I learned that it is better to ask quickly when I don't understand.",
  tips: [
    { ja: "{困|こま}ったこと→どうしたか→{学|まな}んだこと、の{順|じゅん}で{話|はな}します。", en: "Order: the problem → what you did → what you learned." },
    { ja: "「{日本|にほん}は{嫌|きら}い」と{聞|き}こえる{話|はなし}は{避|さ}けて、{前向|まえむ}きに{終|お}わりましょう。", en: "Avoid sounding like you dislike Japan; end on a positive note." }
  ] },
{ id: "q21", cat: "japan",
  q: "{残業|ざんぎょう}や{転勤|てんきん}があっても、{大丈夫|だいじょうぶ}ですか。",
  qEn: "Is it OK for you if there is overtime or a transfer to another place?",
  a: "はい、{大丈夫|だいじょうぶ}です。{仕事|しごと}が{忙|いそが}しいときは、{残業|ざんぎょう}も{頑張|がんば}ります。{転勤|てんきん}も、{会社|かいしゃ}の{必要|ひつよう}があれば{前向|まえむ}きに{考|かんが}えます。ただ、{事前|じぜん}に{相談|そうだん}させていただければうれしいです。",
  aEn: "Yes, it is fine. When work is busy, I will do my best, including overtime. About transfers, if the company needs it, I will think about it positively. However, I would be happy if I could consult beforehand.",
  tips: [
    { ja: "まず「はい、{大丈夫|だいじょうぶ}です」と{結論|けつろん}から{言|い}います。", en: "Start with the conclusion: “Yes, it is fine.”" },
    { ja: "{本当|ほんとう}に{無理|むり}なことは、「〜は{難|むずか}しいですが、〜ならできます」と{正直|しょうじき}に{伝|つた}えます。", en: "If something is truly impossible, say honestly, “X is difficult, but I can do Y.”" }
  ] },

/* ===== 仕事への姿勢 ===== */
{ id: "q22", cat: "attitude",
  q: "チームで{働|はたら}くとき、{大切|たいせつ}だと{思|おも}うことは{何|なん}ですか。",
  qEn: "What do you think is important when working in a team?",
  a: "{私|わたし}は、{報告|ほうこく}・{連絡|れんらく}・{相談|そうだん}が{大切|たいせつ}だと{思|おも}います。{一人|ひとり}で{悩|なや}まないで、{早|はや}くみんなに{伝|つた}えると、{問題|もんだい}が{大|おお}きくなりません。アルバイトでも、{毎日|まいにち}{店長|てんちょう}に{報告|ほうこく}しています。",
  aEn: "I think reporting, contacting and consulting (hou-ren-sou) is important. If I don't worry alone and tell everyone quickly, problems don't become big. At my part-time job too, I report to the manager every day.",
  tips: [
    { ja: "「{報連相|ほうれんそう}」は{日本|にほん}の{会社|かいしゃ}でとても{大切|たいせつ}な{言葉|ことば}です。{意味|いみ}を{覚|おぼ}えておきましょう。", en: "“Hōrensō” (report, contact, consult) is a very important word in Japanese companies. Learn its meaning." },
    { ja: "{例|れい}（アルバイトなど）を{一|ひと}つ{入|い}れましょう。", en: "Include one example (e.g., your part-time job)." }
  ] },
{ id: "q23", cat: "attitude",
  q: "{仕事|しごと}で{分|わ}からないことがあったら、どうしますか。",
  qEn: "What will you do if there is something you don't understand at work?",
  a: "{分|わ}からないことは、{自分|じぶん}で{判断|はんだん}しないで、{先輩|せんぱい}に{聞|き}きます。{聞|き}くときは、「{今|いま}、よろしいでしょうか」と{声|こえ}をかけます。{教|おし}えてもらったことは、メモをして、{次|つぎ}は{自分|じぶん}でできるようにします。",
  aEn: "If there is something I don't understand, I won't decide by myself; I will ask a senior. When asking, I will say, “Is now a good time?” I will take notes on what I'm taught so that I can do it myself next time.",
  tips: [
    { ja: "「{聞|き}く」「メモする」「{次|つぎ}はできる」の{流|なが}れを{見|み}せましょう。", en: "Show the flow: ask → take notes → do it next time." },
    { ja: "「{分|わ}からないときは{聞|き}く」は{日本|にほん}の{会社|かいしゃ}でとても{大切|たいせつ}です。{恥|は}ずかしがらないでください。", en: "Asking when you don't know is very important in Japanese companies. Don't be shy." }
  ] },
{ id: "q24", cat: "attitude",
  q: "{上司|じょうし}に{注意|ちゅうい}されたら、どうしますか。",
  qEn: "What will you do if your boss warns or corrects you?",
  a: "まず、「はい、{申|もう}し{訳|わけ}ございません」と{言|い}って、{話|はなし}を{最後|さいご}まで{聞|き}きます。そして、{同|おな}じ{失敗|しっぱい}をしないように、{注意|ちゅうい}されたことをメモします。{注意|ちゅうい}してもらえることは、{成長|せいちょう}のチャンスだと{思|おも}っています。",
  aEn: "First I say “Yes, I am very sorry,” and listen to the end. Then I take notes on what I was told so that I don't make the same mistake. I think being corrected is a chance to grow.",
  tips: [
    { ja: "{言|い}い{訳|わけ}をしないで、まず{謝|あやま}る{姿勢|しせい}が{大切|たいせつ}です。", en: "Don't make excuses; first show that you apologize." },
    { ja: "「{申|もう}し{訳|わけ}ございません」は「すみません」より{丁寧|ていねい}です。", en: "“Mōshiwake gozaimasen” is more polite than “sumimasen.”" }
  ] },
{ id: "q25", cat: "attitude",
  q: "{日本|にほん}と{母国|ぼこく}の{文化|ぶんか}の{違|ちが}いに、どう{対応|たいおう}しますか。",
  qEn: "How will you deal with cultural differences between Japan and your home country?",
  a: "{文化|ぶんか}の{違|ちが}いで{驚|おどろ}くことはあると{思|おも}います。そのときは、{自分|じぶん}のやり{方|かた}を{押|お}し{付|つ}けないで、{日本|にほん}のルールを{学|まな}びます。{分|わ}からないときは、{周|まわ}りの{人|ひと}に{聞|き}いて、{早|はや}く{慣|な}れるようにします。",
  aEn: "I think there will be things that surprise me because of cultural differences. At that time, I won't push my own way; I will learn the Japanese rules. When I don't understand, I will ask people around me and try to get used to it quickly.",
  tips: [
    { ja: "「{日本|にほん}のルールを{学|まな}ぶ」という{気持|きも}ちを{伝|つた}えましょう。", en: "Show that you are willing to learn the Japanese rules." },
    { ja: "{時間|じかん}を{守|まも}ること、{挨拶|あいさつ}など、{具体的|ぐたいてき}な{例|れい}を{入|い}れてもOKです。", en: "You may add concrete examples such as punctuality or greetings." }
  ] },

/* ===== 逆質問 ===== */
{ id: "q26", cat: "reverse",
  q: "{最後|さいご}に、{何|なに}か{質問|しつもん}はありますか。",
  qEn: "Lastly, do you have any questions?",
  a: "はい、{一|ひと}つ{質問|しつもん}してもよろしいでしょうか。{入社|にゅうしゃ}までに、{勉強|べんきょう}しておいたほうがいいことがあれば、{教|おし}えていただけませんか。",
  aEn: "Yes, may I ask one question? If there is anything I should study before joining, could you please tell me?",
  tips: [
    { ja: "「{特|とく}にありません」はNGです。{必|かなら}ず{一|ひと}つか{二|ふた}つ{質問|しつもん}を{準備|じゅんび}しておきましょう。", en: "“No questions” is a no-no. Always prepare one or two questions." },
    { ja: "{給料|きゅうりょう}や{休|やす}みだけの{質問|しつもん}は{最初|さいしょ}は{避|さ}けます。{仕事|しごと}や{成長|せいちょう}について{聞|き}くのがおすすめです。", en: "Avoid asking only about salary or holidays. Asking about work and growth is recommended." }
  ] },
{ id: "q27", cat: "reverse",
  q: "{他|ほか}に、{聞|き}いておきたいことはありませんか。",
  qEn: "Is there anything else you would like to ask?",
  a: "はい、{新入社員|しんにゅうしゃいん}の{研修|けんしゅう}は、どのくらいの{期間|きかん}ありますか。{教|おし}えていただけませんか。",
  aEn: "Yes. How long is the training for new employees? Could you please tell me?",
  tips: [
    { ja: "{面接|めんせつ}の{中|なか}で{説明|せつめい}があったことは、もう{聞|き}かないようにします。", en: "Don't ask about things that were already explained during the interview." },
    { ja: "「{教|おし}えていただけませんか」は{丁寧|ていねい}なお{願|ねが}いの{言|い}い{方|かた}です。", en: "“Oshiete itadakemasen ka” is a polite way to make a request." }
  ] },

/* ===== 退室 ===== */
{ id: "q28", cat: "exit",
  q: "{以上|いじょう}で{面接|めんせつ}は{終|お}わりです。お{疲|つか}れさまでした。",
  qEn: "That is all for the interview. Thank you for your effort.",
  a: "{本日|ほんじつ}はお{忙|いそが}しい{中|なか}、ありがとうございました。どうぞよろしくお{願|ねが}いいたします。{失礼|しつれい}いたします。",
  aEn: "Thank you for taking the time out of your busy schedule today. I look forward to your consideration. Excuse me (goodbye).",
  tips: [
    { ja: "{笑顔|えがお}で{一礼|いちれい}してから、{面接官|めんせつかん}が{退出|たいしゅつ}するのを{待|ま}ちます。{少|すこ}し{待|ま}ってから「{退出|たいしゅつ}」ボタンを{押|お}しましょう。", en: "Bow with a smile, then wait for the interviewer to leave. Wait a moment, then press “Leave.”" },
    { ja: "{最後|さいご}まで{気|き}をぬかないでください。{画面|がめん}が{切|き}れるまで{面接|めんせつ}です。", en: "Don't relax until the very end. The interview lasts until the screen is closed." }
  ] },
{ id: "q29", cat: "exit",
  q: "{結果|けっか}は、{一週間|いっしゅうかん}ぐらいで{連絡|れんらく}します。",
  qEn: "We will contact you about the result in about one week.",
  a: "はい、{分|わ}かりました。{連絡|れんらく}をお{待|ま}ちしております。{本日|ほんじつ}はありがとうございました。{失礼|しつれい}いたします。",
  aEn: "Yes, I understand. I will be waiting for your contact. Thank you very much for today. Excuse me (goodbye).",
  tips: [
    { ja: "「お{待|ま}ちしております」は「{待|ま}っています」の{丁寧|ていねい}な{言|い}い{方|かた}です。", en: "“Omachi shite orimasu” is the polite form of “I am waiting.”" },
    { ja: "{連絡|れんらく}の{方法|ほうほう}（メール・{電話|でんわ}）が{分|わ}からなければ、{聞|き}いてもOKです。", en: "If you don't know how they will contact you (email/phone), it is OK to ask." }
  ] }
];

/* ===== Zoomマナー ===== */
window.MANNERS = [
  { id: "before", icon: "🧰", title: "{面接|めんせつ}の{前|まえ}（じゅんび）", en: "Before the interview (preparation)", items: [
    { ja: "インターネットは{安定|あんてい}していますか。（Wi-Fiが{強|つよ}い{場所|ばしょ}を{選|えら}ぶ）", en: "Is your internet stable? (Choose a place with strong Wi-Fi.)" },
    { ja: "パソコン・スマホの{充電|じゅうでん}は{十分|じゅうぶん}ですか。（{充電器|じゅうでんき}をつないでおく）", en: "Is your PC/phone fully charged? (Keep the charger plugged in.)" },
    { ja: "{音声|おんせい}の{確認|かくにん}：マイクとスピーカー（イヤホン）の{音|おと}は{大丈夫|だいじょうぶ}ですか。", en: "Audio check: do the microphone and speaker (earphones) work?" },
    { ja: "{背景|はいけい}：{白|しろ}い{壁|かべ}など、{物|もの}が{少|すく}ない{場所|ばしょ}にしましょう。{後|うし}ろに{人|ひと}が{通|とお}らないようにします。", en: "Background: choose a plain wall with few objects. Make sure no one walks behind you." },
    { ja: "{明|あか}るさ：{顔|かお}の{前|まえ}から{光|ひかり}が{当|あ}たるようにします。{窓|まど}を{背中|せなか}にしない（{顔|かお}が{暗|くら}くなります）。", en: "Lighting: have light shining on your face. Don't sit with a window behind you (your face becomes dark)." },
    { ja: "{服装|ふくそう}：スーツまたは{清潔|せいけつ}な{服|ふく}。{上半身|じょうはんしん}だけでなく、{全身|ぜんしん}きちんとしましょう。", en: "Clothes: a suit or clean, neat clothes. Dress properly head to toe, not just the upper body." },
    { ja: "{名前|なまえ}の{表示|ひょうじ}：Zoomの{名前|なまえ}を{本名|ほんみょう}（{例|れい}：ネパール{太郎|たろう}）に{変|か}えます。", en: "Display name: change your Zoom name to your real name." },
    { ja: "{通知|つうち}をオフにして、いらないアプリは{閉|と}じます。", en: "Turn off notifications and close unnecessary apps." },
    { ja: "ミーティングIDとパスワードを{確認|かくにん}し、{会社|かいしゃ}の{電話番号|でんわばんごう}もメモしておきます。", en: "Check the meeting ID and password, and note the company's phone number." }
  ]},
  { id: "enter", icon: "🚪", title: "{入室|にゅうしつ}", en: "Entering the meeting", items: [
    { ja: "{五分前|ごふんまえ}に{入室|にゅうしつ}します。{早|はや}すぎも{遅|おそ}すぎもNGです。", en: "Enter 5 minutes early. Too early or too late is not good." },
    { ja: "{待機室|たいきしつ}で{静|しず}かに{待|ま}ちます。", en: "Wait quietly in the waiting room." },
    { ja: "{入室|にゅうしつ}したら、{笑顔|えがお}で「{失礼|しつれい}いたします。○○と{申|もう}します。{本日|ほんじつ}はよろしくお{願|ねが}いいたします」と{言|い}います。", en: "After entering, say with a smile: “Excuse me. I am ○○. Thank you for having me today.”" }
  ]},
  { id: "during", icon: "💬", title: "{面接|めんせつ}の{間|あいだ}", en: "During the interview", items: [
    { ja: "カメラ{目線|めせん}：{話|はな}すときは、{画面|がめん}ではなくカメラのレンズを{見|み}ます。", en: "Eye contact: when speaking, look at the camera lens, not the screen." },
    { ja: "{声|こえ}は、いつもより{少|すこ}し{大|おお}きく、ゆっくり、はっきり{話|はな}します。", en: "Speak a little louder, slower and clearer than usual." },
    { ja: "{相手|あいて}が{話|はな}しているときは、{目|め}を{見|み}て、うなずきます。{少|すこ}し{大|おお}きめに{動|うご}くと{伝|つた}わります。", en: "While the other person talks, look at them and nod. Slightly bigger movements come across better." },
    { ja: "{質問|しつもん}を{聞|き}いたら、{一呼吸|ひとこきゅう}おいてから{答|こた}えます。{結論|けつろん}から{話|はな}しましょう。", en: "After hearing a question, take a breath before answering. Start with the conclusion." },
    { ja: "{顔|かお}や{髪|かみ}を{触|さわ}らない。{机|つくえ}を{叩|たた}かない。{画面|がめん}の{外|そと}を{何度|なんど}も{見|み}ない。", en: "Don't touch your face or hair, tap the desk, or keep looking off-screen." },
    { ja: "{姿勢|しせい}：{背中|せなか}をのばして、{顔|かお}が{画面|がめん}の{真|ま}ん{中|なか}にあるようにします。", en: "Posture: straighten your back and keep your face in the center of the screen." }
  ]},
  { id: "exit", icon: "👋", title: "{退室|たいしつ}", en: "Leaving the meeting", items: [
    { ja: "「{本日|ほんじつ}はありがとうございました。{失礼|しつれい}いたします」と{言|い}って、{一礼|いちれい}します。", en: "Say “Thank you for today. Excuse me,” and bow." },
    { ja: "{面接官|めんせつかん}が{先|さき}に{退室|たいしつ}するのを{待|ま}ちます。{少|すこ}し{待|ま}ってから、「{退出|たいしゅつ}」ボタンを{押|お}します。", en: "Wait for the interviewer to leave first. Wait a moment, then press the “Leave” button." },
    { ja: "{終|お}わったあと、お{礼|れい}のメールを{送|おく}ると、よい{印象|いんしょう}になります。", en: "Sending a thank-you email afterwards leaves a good impression." }
  ]}
];

window.TROUBLE_PHRASES = [
  { ja: "すみません、{声|こえ}が{聞|き}こえません。", en: "Sorry, I can't hear you." },
  { ja: "{恐|おそ}れ{入|い}りますが、もう{一度|いちど}お{願|ねが}いできますか。", en: "Excuse me, could you say that once more?" },
  { ja: "{音声|おんせい}が{途切|とぎ}れて、{聞|き}き{取|と}りにくいです。", en: "The sound keeps cutting out, so it is hard to hear." },
  { ja: "{画面|がめん}が{止|と}まっているようです。", en: "The screen seems to be frozen." },
  { ja: "{私|わたし}の{声|こえ}は{届|とど}いていますでしょうか。", en: "Can you hear me?" },
  { ja: "{申|もう}し{訳|わけ}ございません。{通信|つうしん}の{調子|ちょうし}が{悪|わる}いので、{一度|いちど}{入|はい}り{直|なお}します。", en: "I am very sorry. My connection is bad, so I will rejoin once." },
  { ja: "{失礼|しつれい}いたしました。{通信|つうしん}が{切|き}れてしまいました。", en: "Excuse me. My connection was cut off." },
  { ja: "ネットがつながらないので、お{電話|でんわ}でもよろしいでしょうか。", en: "My internet is not connecting. May I continue by phone?" }
];

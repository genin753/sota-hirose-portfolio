export type Language = 'en' | 'ja';
export const projectSlugs = ['learning-deck', 'tsuzutore', 'discussion-ai', 'allergy-ux', 'portfolio'] as const;
export type ProjectSlug = typeof projectSlugs[number];
export const projectWebsites: Record<ProjectSlug, string | null> = {
  'learning-deck': 'https://learning-deck-4298692b.web.app/',
  'tsuzutore': null,
  'discussion-ai': null,
  'allergy-ux': 'https://t-box.f5.si/',
  'portfolio': null,
};

/* Public source code repositories on GitHub. */
export const projectSources: Record<ProjectSlug, string | null> = {
  'learning-deck': 'https://github.com/genin753/learning-deck',
  'tsuzutore': 'https://github.com/genin753/tsuzutore-android',
  'discussion-ai': 'https://github.com/genin753/mind-canvas',
  'allergy-ux': null,
  'portfolio': 'https://github.com/genin753/sota-hirose-portfolio',
};

/* The second case-study section is titled 自分の担当 / My role, which fits team work; a solo project can name it differently. */
export const contributionLabels: Partial<Record<ProjectSlug, Record<Language, string>>> = {
  'tsuzutore': { ja: '個人開発で取り組んだこと', en: 'Solo development' },
};

/* A website screenshot is framed as a browser window; a mobile app lists its screens, which are shown side by side. */
type WebsiteScreenshot = { src: string; width: number; height: number; host?: string };
type AppScreen = { src: string; width: number; height: number };
export const projectScreenshots: Record<ProjectSlug, WebsiteScreenshot | AppScreen[]> = {
  'learning-deck': { src: '/images/learning-deck.png', width: 1438, height: 788, host: 'learning-deck-4298692b.web.app' },
  'tsuzutore': [
    { src: '/images/tsuzutore-home.webp', width: 824, height: 1784 },
    { src: '/images/tsuzutore-timer-work.webp', width: 824, height: 1784 },
    { src: '/images/tsuzutore-timer-rest.webp', width: 824, height: 1784 },
  ],
  'discussion-ai': { src: '/images/discussion-ai.webp', width: 1800, height: 997, host: 'Mind Canvas' },
  'allergy-ux': { src: '/images/t-box-desktop.webp', width: 1348, height: 926, host: 't-box.f5.si' },
  'portfolio': { src: '/images/portfolio-desktop.webp', width: 1440, height: 900, host: 'Sota Hirose — Portfolio' },

};

/* Flat colour block shown behind each project's screenshot. */
export const projectAccents: Record<ProjectSlug, string> = {
  'learning-deck': '#a995ff',
  'tsuzutore': '#d4ff3a',
  'discussion-ai': '#ff5b24',
  'allergy-ux': '#ffd23f',
  'portfolio': '#a0d8ef',
};

export const projects = {
  'learning-deck': {
    en: {
      title: 'Learning Deck — flashcards for everyday learning',
      category: 'Web app / Personal project',
      intro: 'A Flutter web app that brings flashcard decks, daily review scheduled by the FSRS algorithm, practice tests, and learning progress into one place.',
      role: 'App development, UI design & review algorithm',
      context: 'Personal learning-app project',
      tools: 'Flutter, Dart, Firebase Hosting, FSRS',
      deliverable: 'Published web application',
      imageAlt: 'Learning Deck in dark mode, with deck creation, review guidance, and navigation to decks, tests, analytics, and settings.',
      caption: 'Learning Deck in dark mode. The interface is in Japanese.',
      problemTitle: 'Starting from a frustration with flashcard apps',
      problem: 'The idea came from a casual conversation with a friend while we were studying for school exams. My friend said that popular flashcard apps were hard to use because they were full of ads and their interfaces were not very friendly, and I strongly agreed. That led me to build a flashcard app of my own, one that lets people focus on daily review without distractions.',
      contributionTitle: 'What I built',
      contributionLead: '',
      contributions: [
        { title: 'A web app with Flutter', text: 'I used Flutter and Dart to build screens for decks, review, tests, and learning progress, and published the app with Firebase Hosting so it can be opened directly in a browser.' },
        { title: 'Interface design', text: 'Taking Material Design 3 as a reference, I built a layout in which a side navigation leads to Home, Decks, Tests, Analytics, and Settings. The home screen shows today’s review and a quick-start guide, so users always know what to do next.' },
        { title: 'The review algorithm', text: 'I implemented the FSRS algorithm, which automatically schedules each card’s next review based on how well it has been remembered. The details are described under Design decisions.' },
      ],
      solutionTitle: 'Review built on the forgetting curve, and a design that stays out of the way',
      approaches: [
        {
          title: 'An FSRS algorithm grounded in cognitive psychology',
          paragraphs: [
            'Have you heard of the Ebbinghaus forgetting curve? Proposed by the German psychologist Hermann Ebbinghaus, it describes how memories fade over time, most quickly right after we learn something. This theory was my starting point.',
            'To put it to work, I implemented FSRS (Free Spaced Repetition Scheduler), an algorithm that has also been adopted by Anki, a flashcard app used around the world. Using the result of each review, FSRS estimates how stable each card is in memory and how difficult it is, predicts when the probability of recalling it will fall to a set level, and schedules the next review for that moment.',
            'Difficult cards come back sooner, while well-learned cards are spaced further apart. Users can cut down on unnecessary reviews while still retaining what they learn, giving them a more powerful way to review than a typical flashcard app offers.',
          ],
        },
        {
          title: 'A design inspired by Material Design 3',
          paragraphs: [
            'I liked the design of the Pixel 8a I was using at the time, so I drew heavily on Material Design 3, Google’s design system. With rounded cards and icon-labeled navigation, I kept the interface simple so that first-time users can quickly understand what each feature does.',
          ],
        },
      ],
      learningTitle: 'Designing around a repeatable activity',
      learning: 'While learning how to compose screens in Flutter, I worked on an experience people return to every day. Starting from a frustration shared in a conversation with a friend, the project connected interface design, the implementation of a review algorithm, and the publication of a working app.',
      outcome: 'Learning Deck combines a simple, ad-free interface with FSRS-based review scheduling, practice tests, and progress indicators, and is available as a web application.',
      teamCaption: '',
    },
    ja: {
      title: 'Learning Deck — 毎日の学びを支える単語帳アプリ',
      category: 'Webアプリ / 自主制作',
      intro: 'デッキの作成から、FSRSアルゴリズムによる毎日の復習、確認テスト、学習状況の確認までを一つにまとめた、Flutter製の学習Webアプリ。',
      role: 'アプリ制作・UI設計・復習アルゴリズムの実装',
      context: '学習アプリの自主制作',
      tools: 'Flutter, Dart, Firebase Hosting, FSRS',
      deliverable: '公開中のWebアプリケーション',
      imageAlt: 'Learning Deckのダークモードのホーム画面。デッキ作成と復習の案内、デッキ・テスト・分析・設定のメニューが表示されている。',
      caption: 'Learning Deckのホーム画面。ダークモードでの表示。',
      problemTitle: '「広告だらけで使いにくい」という声から',
      problem: '制作を始めたきっかけは、定期テスト対策の勉強をしていた頃の、友人との何気ない会話でした。「主流の単語帳アプリは広告だらけな上に、UIも親切じゃないから使いにくい」。そう話す友人に、私も強く共感しました。そこで、広告に邪魔されず、毎日の復習に集中できる単語帳アプリを自分の手でつくることにしました。',
      contributionTitle: '制作で取り組んだこと',
      contributionLead: '',
      contributions: [
        { title: 'FlutterによるWebアプリ制作', text: 'FlutterとDartを用いて、デッキ、復習、テスト、学習状況を扱う画面を制作しました。Firebase Hostingで公開し、ブラウザからすぐに使えるようにしています。' },
        { title: 'UI作成', text: 'Material Design 3を参考に、左側のナビゲーションからホーム・デッキ・テスト・分析・設定へ移動できる画面構成にしました。ホームには「今日の復習」やクイックスタートを置き、次に何をすればよいかが迷わず分かるようにしています。' },
        { title: '復習アルゴリズムの実装', text: '記憶の定着度に合わせて次の復習日を自動で決める「FSRS」アルゴリズムを実装しました。詳しい仕組みは「工夫したこと」で紹介します。' },
      ],
      solutionTitle: '忘却曲線に基づく復習と、迷わないデザイン',
      approaches: [
        {
          title: '認知心理学に基づいたFSRSアルゴリズムの実装',
          paragraphs: [
            '「エビングハウスの忘却曲線」というものをご存じでしょうか。ドイツの心理学者ヘルマン・エビングハウスが発表した記憶残存率に関する理論で、人は覚えた直後ほど急速に忘れていくことを示しています。今回私が目を付けたのは、この理論です。',
            'この理論を復習に生かすため、FSRS（Free Spaced Repetition Scheduler）と呼ばれるアルゴリズムを実装しました。FSRSは、世界中で使われている暗記アプリ「Anki」にも採用されているアルゴリズムです。復習のたびの回答結果から、カードごとに「記憶の安定度」と「難しさ」を推定し、思い出せる確率が一定の水準まで下がるタイミングを予測して、次の復習日を自動で算出します。',
            '覚えにくいカードは早めに、すでに定着したカードは間隔を空けて出題されるため、無駄な復習を減らしながら効率よく記憶を定着させることができます。これによって、一般的な単語帳アプリから頭一つ抜けた強力な復習法を、ユーザーが手軽に利用できるようにしました。',
          ],
        },
        {
          title: 'Material Design 3を参考にしたデザイン',
          paragraphs: [
            '当時使っていたスマートフォン「Pixel 8a」のデザインが好きだったこともあり、Googleが提供するデザインシステム「Material Design 3」を大いに参考にしました。角の丸いカードやアイコン付きのナビゲーションを用いて、比較的シンプルなUIに仕上げることで、初めて使う人でも機能を容易に把握できるよう意識しました。',
          ],
        },
      ],
      learningTitle: '繰り返し使う場面を考えてつくる',
      learning: 'Flutterでの画面構成を学びながら、日々の学習で繰り返し使う体験を考える制作に取り組みました。友人との会話から生まれた不満を出発点に、UIの設計、復習アルゴリズムの実装、そして動作するアプリの公開までを一つにつなげる経験になりました。',
      outcome: '広告のないシンプルなUIに、FSRSによる復習スケジュール、確認テスト、学習状況の表示をまとめ、ブラウザで利用できる学習アプリとして公開しています。',
      teamCaption: '',
    },
  },
  'tsuzutore': {
    en: {
      title: 'Tsuzutore — an Android app for keeping up home workouts',
      category: 'Android app / Personal project',
      intro: 'An Android app built with Kotlin that brings a workout and rest timer, routines, and a training log together to help people make home strength training a habit.',
      role: 'Planning, UI design & Android development',
      context: 'Personal fitness-app project',
      tools: 'Kotlin, Jetpack Compose, Room, DataStore',
      deliverable: 'Android app & source code on GitHub',
      imageAlt: 'Three Tsuzutore screens on black backgrounds: the home screen headed “KEEP GOING” with today’s progress, the workout timer showing the time remaining in large yellow-green numbers, and the rest timer in light blue.',
      caption: 'From left: the home screen, the workout timer, and the rest timer. The interface is in Japanese.',
      problemTitle: 'Starting from my own struggle to keep training',
      problem: 'The idea came from my own experience of not being able to keep up my training. Even when I started, my motivation faded and I would stop partway through. So I decided to build a training-assist app that lifts people’s motivation every time they use it and makes them want to keep going. The name Tsuzutore combines tsuzukeru, Japanese for “to keep going,” with “training.”',
      contributionTitle: 'From the first idea to a working app, on my own',
      contributionLead: 'I handled everything myself, from planning and design to implementation and testing. These are the areas I focused on most.',
      contributions: [
        { title: 'An app built with Kotlin and Jetpack Compose', text: 'I used Kotlin and Jetpack Compose to build the home, routine, calendar, history, settings, and timer screens. Workout records are stored with Room and settings and schedules with DataStore, so the app runs entirely on the phone without a server.' },
        { title: 'A timer that keeps going with the screen off', text: 'The timer runs as a foreground service, so the countdown and its sound, vibration, and voice cues continue when the screen is off or another app is open. Time remaining is calculated from elapsed time rather than the device clock, so changing the clock does not throw it off.' },
        { title: 'Testing, and a PC version for checking screens', text: 'More than 100 unit tests check behavior such as timer state changes and saving records. I also set up a PC debug version that uses the same screen code as the app, so screens can be checked without connecting a phone.' },
      ],
      solutionTitle: 'Logging without typing, and a timer you can read at a glance',
      approaches: [
        {
          title: 'No typing needed to keep a record',
          paragraphs: [
            'Logging every set is one of the things that makes training hard to keep up. In Tsuzutore, a set of a rep-based exercise is recorded with a single tap on “Set complete.” There is no need to enter reps or weight each time; the number of reps can be added only when you want to keep it.',
            'There is no account, no ads, and no in-app purchases, and a full-body routine is ready to start right after installation. For the first week, a “first-week mode” sets every exercise to two sets, so the habit can start without overdoing it.',
          ],
        },
        {
          title: 'A timer you can read from a distance',
          paragraphs: [
            'So that the time remaining can be read at a glance during training, it is shown in large numbers that fill the width of the screen. The numbers are yellow-green during exercise and light blue during rest, and turn orange for the final three seconds, so the current state is clear from the color as well.',
            'To make training feel energizing, the design builds on the dark theme of Google’s Material Design 3, combining a black background, vivid accent colors, and large numbers. The app always uses a dark display, so it is not glaring during evening workouts. Each digit sits in a box of the same width, so the numbers do not shift from side to side as they change.',
          ],
        },
        {
          title: 'Making progress visible',
          paragraphs: [
            'The home screen shows a ring with today’s progress and the days trained this week. Sessions can be planned on a calendar, with optional notifications on scheduled days, making it easier to decide when to train next.',
          ],
        },
      ],
      learningTitle: 'Not stopping once it works',
      learning: 'Because the project began with my own struggle to keep training, I kept improving the app after the first version was finished. I fixed the problems found in a review one by one, such as notification permissions, correcting records, and cues cutting out when the screen turned off, and redesigned the app twice. Through this, I learned that an app is not finished when it works: it keeps improving so that the people who use it want to keep going.',
      outcome: 'Tsuzutore is complete as an Android app with a timer, routines, a calendar, history, reminders, and backups, and its source code is public on GitHub.',
      teamCaption: '',
    },
    ja: {
      title: 'つづトレ — 自宅での筋トレを「続ける」ためのAndroid向けアプリ',
      category: 'Android向けアプリ / 自主制作',
      intro: '運動と休憩のタイマー、メニュー、記録を一つにまとめ、自宅での筋トレを習慣にすることを目指した、Kotlin製のAndroidアプリ。',
      role: '企画・UIデザイン・Android開発',
      context: '筋トレアプリの自主制作',
      tools: 'Kotlin, Jetpack Compose, Room, DataStore',
      deliverable: 'Androidアプリ・GitHubで公開中のソースコード',
      imageAlt: 'つづトレの3つの画面。黒い背景に、「KEEP GOING」の見出しと今日の進み具合を表示するホーム、残り時間を黄緑の大きな数字で表示する運動中のタイマー、水色の数字で表示する休憩中のタイマーが並んでいる。',
      caption: '左からホーム、運動中のタイマー、休憩中のタイマー。',
      problemTitle: 'トレーニングが続かなかった、自分の経験から',
      problem: 'きっかけは、私自身がトレーニングを続けられなかった経験です。始めてもやる気が長続きせず、途中でやめてしまうことがありました。そこで、使うたびにモチベーションが上がり、自然と続けたくなるようなトレーニング補助アプリをつくろうと考えました。アプリ名の「つづトレ」は、「続ける」と「トレーニング」を組み合わせたものです。',
      contributionTitle: 'アイデアから動くアプリまで、ひとりで',
      contributionLead: '企画、デザイン、実装、テストまで、すべて自分で担当しました。中でも力を入れたのは、次の3つです。',
      contributions: [
        { title: 'Kotlin・Jetpack Composeによるアプリ制作', text: 'KotlinとJetpack Composeを用いて、ホーム、メニュー、カレンダー、記録、設定、タイマーの画面を制作しました。記録はRoom、設定と予定はDataStoreに保存し、サーバーを使わずスマホの中だけで動くようにしています。' },
        { title: '画面を消しても止まらないタイマー', text: 'タイマーはForeground Serviceで動かし、画面を消したりほかのアプリを開いたりしても、残り時間の計測と、音・振動・音声による合図が続くようにしました。残り時間は端末の時刻ではなく経過時間から計算するため、時計を変更してもずれません。' },
        { title: 'テストとPC版での動作確認', text: 'タイマーの状態の切り替わりや記録の保存などを、100件を超えるユニットテストで確かめています。また、スマホをつながなくても画面を確認できるように、アプリと同じ画面のコードを使うPC版のデバッグ環境も用意しました。' },
      ],
      solutionTitle: '入力のいらない記録と、ひと目で読めるタイマー',
      approaches: [
        {
          title: '記録のための入力をなくす',
          paragraphs: [
            '筋トレを続けるうえで負担になるのが、セットごとの記録です。つづトレでは、回数で行う種目は「セット完了」を押すだけで記録されます。毎回の回数や負荷を入力する必要はなく、回数を残したいときだけ「回数も記録する」から入力できるようにしました。',
            'アカウント登録や広告、課金はなく、インストールしてすぐに全身メニューを始められます。最初の1週間は全種目を2セットにする「初週モード」で、無理なく習慣づけられるようにしています。',
          ],
        },
        {
          title: '少し離れても読めるタイマー',
          paragraphs: [
            'トレーニング中でも残り時間がひと目で分かるように、画面の幅いっぱいの大きな数字で表示しました。数字の色は運動中が黄緑、休憩中が水色で、残り3秒になるとオレンジに変わるため、今の状態を色でも判断できます。',
            'デザインは、トレーニングの気分が上がるように、GoogleのMaterial Design 3のダークテーマを土台にして、黒い背景と鮮やかな差し色、大きな数字を組み合わせました。常にダーク表示にして、夜のトレーニングでもまぶしくならないようにしています。また、数字が切り替わるたびに左右に揺れないよう、1桁ずつ同じ幅の枠に入れて表示しています。',
          ],
        },
        {
          title: '続けた日を目に見える形に',
          paragraphs: [
            'ホームには、今日のメニューの進み具合を示すリングと、今週トレーニングした日を表示しています。カレンダーで予定を立て、予定日に通知を受け取ることもできるため、次にいつトレーニングするかを決めやすくしました。',
          ],
        },
      ],
      learningTitle: 'つくって終わりにしない',
      learning: '自分が続けられなかった経験から始まった制作だったため、最初の版が完成した後も改善を続けました。見直しで見つかった問題（通知の許可、記録の修正、画面を消したときに合図が途切れることなど）を一つずつ直し、デザインも2回つくり直しています。その中で、アプリは動いたら完成ではなく、使う人が続けたくなるように改善を重ねていくものだと学びました。',
      outcome: 'タイマー、メニュー、カレンダー、記録、リマインド、バックアップの機能を備えたAndroidアプリとして完成させ、ソースコードをGitHubで公開しています。',
      teamCaption: '',
    },
  },
  'discussion-ai': {
    en: {
      title: 'Mind Canvas — an AI note-taking tool for discussions',
      category: 'Team development / Microsoft student hackathon',
      intro: 'A discussion-support AI prototype that organizes contributions as a mind map, showing how opinions connect and how close a group is to agreement.',
      role: 'Frontend development & final presentation',
      context: 'Microsoft AI Co-Innovation Lab hackathon',
      tools: 'React, Microsoft Azure APIs',
      deliverable: 'Team-built working prototype',
      imageAlt: 'The team prototype: contribution controls on the left, a graph of opinions in the center, and agreement summaries on the right.',
      caption: 'Actual prototype screen. The interface is in Japanese.',
      problemTitle: 'Making meetings shorter',
      problem: 'The theme of the hackathon was “How can we contribute to society using AI?” As a team, we discussed how to achieve that goal and chose a social problem to tackle: the time it takes to decide on school events and to hold meetings in organizations. That led all of us to commit to building this tool.',
      contributionTitle: 'Where I contributed',
      contributionLead: '',
      contributions: [
        { title: 'Frontend implementation', text: 'I developed the frontend in React and worked on the team’s prototype, which used Microsoft Azure APIs.' },
        { title: 'Working with the design team', text: 'Frontend development included implementing the UI. Our team had two designers and I was the only frontend developer, so I needed to turn the design team’s ideas into working screens quickly.' },
        { title: 'Final presentation and demo', text: 'At the end of the hackathon, I delivered the presentation and demo of what our team had built.' },
      ],
      solutionTitle: 'Visualizing opinions as a mind map',
      approaches: [
        {
          title: 'A mind map that shows connections',
          paragraphs: [
            'Conventional minutes list what was said in chronological order, which makes it hard to see later who said what, from which position, and how ideas relate to one another. In Mind Canvas, each contribution becomes an opinion node on the central canvas, color-coded by speaker and linked as a mind map. The whole discussion, along with differences in stance such as full support, conditional support, or concern about risks, can be understood at a glance.',
          ],
        },
        {
          title: 'A three-column layout that flows from left to right',
          paragraphs: [
            'Users add participants and opinions in the Controls panel on the left, connect them on the central canvas, and receive feedback from the AI in the Results panel on the right. Because the steps flow naturally from left to right, first-time users can get started without confusion.',
          ],
        },
        {
          title: 'AI feedback that suggests the next step',
          paragraphs: [
            'With a single button, the AI summarizes the meeting based on the map and shows how closely participants’ opinions align, as an alignment score with reasons. It also suggests ways to move toward agreement, helping the group avoid going in circles and reach the points that need deciding sooner.',
          ],
        },
      ],
      learningTitle: 'Building something together with people I had just met',
      learning: 'Working with people I had just met and developing something together as one team helped me grow not only in my technical skills as an engineer, but also in collaboration: listening carefully to others and communicating with them throughout development.',
      outcome: 'Our team completed a working prototype and demonstrated it in the final presentation. I gained experience building a React frontend with Azure APIs, working closely with designers, and presenting a technical idea.',
      teamCaption: 'The team at the Microsoft hackathon.',
    },
    ja: {
      title: 'Mind Canvas — 議論を支援するAI議事録ツール',
      category: 'チーム開発 / Microsoftの学生向けハッカソン',
      intro: '発言をマインドマップとして整理し、意見同士のつながりと合意の度合いを見える形にする、議論支援AIのプロトタイプ。',
      role: 'フロントエンド開発・最終発表',
      context: 'Microsoft AI Co-Innovation Lab ハッカソン',
      tools: 'React, Microsoft Azure APIs',
      deliverable: 'チーム制作の動作プロトタイプ',
      imageAlt: '制作したプロトタイプ。左に入力操作、中央に意見の関係を表すグラフ、右に賛成度などのまとめを表示している。',
      caption: '実際のプロトタイプ画面。',
      problemTitle: '会議の時間を、もっと短く',
      problem: 'ハッカソンで出された課題は「AIを用いてどう社会に貢献するか」でした。チームでその目的を達成するための方法を話し合い、「学校での行事の決め事や、組織における会議の時間を短縮すること」を取り組むべき社会課題として設定しました。その結果、この作品をつくる決心を全員で固めました。',
      contributionTitle: '自分が担当したこと',
      contributionLead: '',
      contributions: [
        { title: 'フロントエンドの実装', text: 'Reactによるフロントエンドの開発を担当し、Microsoft AzureのAPIを利用したチームのプロトタイプ制作に取り組みました。' },
        { title: 'デザインチームとの協力', text: 'フロントエンド開発にはUIの実装も含まれます。チームはデザイン担当が2人、フロントエンド担当が私1人という構成だったため、デザインチームが考えた画面をすぐに形にする手際の良さが求められました。' },
        { title: '最終発表とデモ', text: 'ハッカソンの最後に、チームで制作したもののプレゼンテーションとデモを担当しました。' },
      ],
      solutionTitle: 'マインドマップによる意見の可視化',
      approaches: [
        {
          title: '発言を「つながり」で見せるマインドマップ',
          paragraphs: [
            '一般的な議事録は発言を時系列で並べるため、誰がどの立場で何を言ったのか、意見同士がどう関係しているのかを後から追うのは大変です。そこでMind Canvasでは、発言を一つひとつの「意見ノード」として画面中央のキャンバスに配置し、発言者ごとに色分けして線でつなぐマインドマップ形式にしました。議論の全体像と、「全面的な賛成」「条件付き賛成」「リスクを懸念」といった立場の違いを、ひと目で見渡せます。',
          ],
        },
        {
          title: '左から右へ流れる3列の画面構成',
          paragraphs: [
            '画面は、左の「コントロール」で参加者や意見を追加し、中央のキャンバスで意見をつなぎ、右の「結果と設定」でAIからのフィードバックを受け取る3列構成にしました。操作の順番が左から右へ自然に流れるため、初めて触る人でも迷わず使い始められるよう意識しています。',
          ],
        },
        {
          title: 'AIが議論を振り返り、次の一手を提案',
          paragraphs: [
            '「会議フィードバックを取得」を押すと、AIがマップをもとに会議のサマリーを作成し、参加者の意見がどれだけそろっているかを「整合性（Alignment）」のスコアと理由で示します。合意に近づくための改善提案も表示されるため、議論が堂々巡りするのを防ぎ、決めるべき論点に早くたどり着けるようにしました。',
          ],
        },
      ],
      learningTitle: '初対面のチームで、一つのものをつくる',
      learning: '初対面の人と協力し、チーム一丸となって開発する。この経験は、エンジニアとしての技術だけでなく、周りの人の意見をしっかり聞き、コミュニケーションをとりながら開発を進める協調性も成長させてくれました。',
      outcome: 'チームで動作するプロトタイプを完成させ、最終発表でデモを行いました。ReactとAzure APIを使った実装、デザインチームとの連携、技術的なアイデアを伝える発表を経験しました。',
      teamCaption: 'Microsoftのハッカソンでのチーム写真。',
    },
  },
  'allergy-ux': {
    en: {
      title: 'Designing for people with allergies',
      category: 'UI/UX / University coursework',
      intro: 'A team web project for a university cafeteria menu that lets people with allergies hide dishes containing the allergens they select.',
      role: 'Team lead, development & presentation',
      context: 'University UI/UX coursework',
      tools: 'HTML, CSS, JavaScript, UI/UX design',
      deliverable: 'Website & faculty presentation',
      imageAlt: 'The T BOX cafeteria menu website, with a yellow background, allergen-selection checkboxes, and photos of menu items.',
      caption: 'Actual public website, captured on 15 October 2026. The interface is in Japanese.',
      problemTitle: 'A cafeteria for everyone',
      problem: 'In a university course, our team of five worked on designing and proposing the UI/UX of a website. We chose the university cafeteria, which many students use every day, as our subject. Under the theme “a cafeteria for everyone,” we aimed to create a site where anyone could choose a meal with confidence.',
      contributionTitle: 'Where I contributed',
      contributionLead: '',
      contributions: [
        { title: 'Leading a team of five', text: 'As team leader, I brought each member’s work together into a single proposal.' },
        { title: 'Overall development', text: 'We had just started university, and none of my teammates had development experience. Since I had experience building with HTML, CSS, and JavaScript, I took on the development of the site as a whole.' },
        { title: 'Presenting the proposal', text: 'In the presentation to faculty, I worked to clearly connect the problems we had identified with our UI/UX proposal.' },
      ],
      solutionTitle: 'From one person’s challenge to a design for everyone',
      approaches: [
        {
          title: 'A problem drawn from someone close to me',
          paragraphs: [
            'I had a classmate who struggled with allergies. People with allergies need to check whether a dish contains ingredients they cannot eat every time they choose a meal. I wanted to create a universal design that takes people like them into account, so I set this as our problem.',
          ],
        },
        {
          title: 'Allergen selection that hides what you can’t eat',
          paragraphs: [
            'Users choose from 14 allergens, such as wheat, egg, milk, and buckwheat, using checkboxes. When they press Apply, dishes containing those allergens are hidden from the menu. Instead of searching for dishes to avoid, users see only what they can eat, which reduces the need to check each item and helps them choose with confidence.',
          ],
        },
      ],
      learningTitle: 'What it takes to lead a team',
      learning: 'I was the only member of our five-person team with development experience, so dividing the work among the other four was a challenge. Beyond assigning tasks, I had to manage our progress, and since no one wanted to give the presentation, I ended up taking that on as well. Even so, completing the proposal as a team taught me that a leader needs not only to move the work forward, but also to delegate roles and keep the whole project in view.',
      outcome: 'We built a cafeteria website that hides menu items containing selected allergens and presented it to faculty. As team leader, I took part in development, progress management, and the presentation.',
      teamCaption: '',
    },
    ja: {
      title: 'アレルギーのある人のためのUI/UX',
      category: 'UI/UX / 大学の授業',
      intro: '選んだアレルゲンを含む料理を大学食堂のメニューから非表示にできる、アレルギーのある人に配慮したチームでのWeb制作。',
      role: 'チームリーダー・開発全般・発表',
      context: '大学のUI/UXに関する授業',
      tools: 'HTML, CSS, JavaScript, UI/UX設計',
      deliverable: 'Webサイトの制作・教員への発表',
      imageAlt: 'T BOXカフェテリアの公開サイト。黄色い背景にアレルゲン選択のチェックボックスと食堂メニューの写真が並んでいる。',
      caption: '公開サイトの実画面。2026年10月15日撮影。',
      problemTitle: '「学食をすべての人に」',
      problem: '大学の授業で、5人のチームでWebサイトのUI/UXを考えて提案する課題に取り組みました。題材に選んだのは、毎日多くの学生が利用する大学の食堂です。「学食をすべての人に」をテーマに、誰もが安心してメニューを選べるサイトを目指しました。',
      contributionTitle: '自分が担当したこと',
      contributionLead: '',
      contributions: [
        { title: '5人チームのリーダー', text: 'チームリーダーとして、メンバーの取り組みを一つの提案にまとめる役割を担いました。' },
        { title: '開発全般', text: '入学したばかりの同級生は全員が開発未経験だったため、HTML・CSS・JavaScriptでの開発経験がある私が、サイトの開発全般に取り組みました。' },
        { title: '提案を伝える発表', text: '捉えた課題とUI/UXの提案がつながるように、教員への発表に取り組みました。' },
      ],
      solutionTitle: '一人の困りごとから、みんなが使えるデザインへ',
      approaches: [
        {
          title: '課題設定：身近な人の困りごとから',
          paragraphs: [
            '実際に私の周りには、アレルギーに苦しむ同級生がいました。アレルギーのある人は、食堂でメニューを選ぶたびに、食べられない食材が含まれていないかを確かめる必要があります。そんな人々に配慮できるユニバーサルデザインをつくりたいと考え、今回の課題を設定しました。',
          ],
        },
        {
          title: '食べられないメニューを「隠す」アレルゲン選択',
          paragraphs: [
            'サイトでは、小麦・卵・乳・そばなど14品目のアレルゲンをチェックボックスで選び、「適用」を押すと、それらを含むメニューが一覧から非表示になります。食べられない料理を探して避けるのではなく、食べられる料理だけが並ぶようにすることで、一つひとつ確認する手間を減らし、安心してメニューを選べるようにしました。',
          ],
        },
      ],
      learningTitle: 'チームリーダーの大変さ',
      learning: '5人のチームで開発経験があるのは私だけだったため、残り4人への仕事の割り振りに苦労しました。割り振りだけでなく進み具合の管理も必要で、さらに発表を誰もやりたがらず、最終的に私が担当することになるなど、さまざまな苦難がありました。それでも最後までチームで一つの提案を形にしたことで、リーダーには自分で手を動かすだけでなく、役割を任せ、全体の進み具合を見渡す力が求められることを学びました。',
      outcome: '選んだアレルゲンを含むメニューを非表示にできる食堂のWebサイトを制作し、教員に向けて発表しました。チームリーダーとして、開発・進行管理・発表までを経験しました。',
      teamCaption: '',
    },
  },
  'portfolio': {
    en: {
      title: 'Sota Hirose — Portfolio',
      category: 'Website / Personal project',
      intro: 'A bilingual portfolio presenting my background, projects, and activities in Japanese and English.',
      role: 'Design & frontend development',
      context: 'Personal portfolio website',
      tools: 'Astro, TypeScript, CSS',
      deliverable: 'Published bilingual website',
      imageAlt: 'The Japanese homepage of Sota Hirose’s portfolio: a bold SH monogram on a sky-blue disc against an off-white background, with the name set vertically in katakana.',
      caption: 'The Japanese homepage of this portfolio website.',
      problemTitle: 'A single place for my work',
      problem: 'I wanted a single place where people could see all of the projects I have made so far. I was also interested in web development with Astro, so I built this portfolio as a way to put it into practice.',
      contributionTitle: 'What I worked on',
      contributionLead: 'As this is a personal project, I handled everything from design to implementation and publishing. My main areas of focus were the following.',
      contributions: [
        { title: 'Page structure with Astro', text: 'Astro components provide a shared layout for the homepage, project pages, and CV, with TypeScript used for project data and language handling.' },
        { title: 'Typography and spacing', text: 'Type size, line spacing, dividing lines, and a black-and-white palette with a single sky-blue accent organize the content and establish a consistent visual style.' },
        { title: 'Responsive layout and accessible controls', text: 'The CSS adapts the layout to different screen widths. Visible keyboard focus, a skip link, and readable text contrast support navigation and reading.' },
      ],
      solutionTitle: 'Balancing a modern design with an interface anyone can use',
      approaches: [
        {
          title: 'Letting the work take center stage',
          paragraphs: [
            'I limited the palette to off-white and black with a single sky-blue accent, and used generous spacing so that project images and text take center stage. The homepage opens with a large, original SH monogram on a sky-blue disc alongside my name set vertically in Japanese. As you scroll, the disc grows to fill the screen and reveals a short statement.',
          ],
        },
        {
          title: 'Previews that show what each project is',
          paragraphs: [
            'Project screenshots are framed like a browser window, so visitors can tell at a glance that each one is a website or web app. The project list shows large images, making it easy to move on to the details of any project.',
          ],
        },
        {
          title: 'Usability grounded in the Digital Agency Design System',
          paragraphs: [
            'To make the site easy for everyone to use, not just attractive, I referred to the Digital Agency Design System (DADS) published by the Japanese government. It informs the 8px spacing system, underlined links, comfortably sized buttons, and clear yellow-and-black focus indicators. Switching between Japanese and English in the header also keeps visitors on the same page.',
          ],
        },
      ],
      learningTitle: 'Presenting the work is part of the work',
      learning: 'Using Astro, which I had been curious about, taught me to manage components and data separately. Project pages are generated from a shared template, so adding a project’s data produces both its Japanese and English pages. Reflecting on my past projects and putting them into words also helped me clarify what I had thought about and learned in each one.',
      outcome: 'The published portfolio brings together my introduction, project details, activities, CV, and contact information in Japanese and English.',
      teamCaption: '',
    },
    ja: {
      title: 'Sota Hirose — Portfolio',
      category: 'Webサイト / 自主制作',
      intro: '自己紹介や制作物、学外での活動を、日本語・英語で伝えるためのポートフォリオサイト。',
      role: 'デザイン・フロントエンド開発',
      context: '個人のポートフォリオサイト',
      tools: 'Astro, TypeScript, CSS',
      deliverable: '公開中の日英対応Webサイト',
      imageAlt: 'スカイブルーの円に重ねた太いSHのモノグラムと、縦書きのカタカナの名前を配置した、廣瀬颯太のポートフォリオの日本語ホーム画面。',
      caption: 'このポートフォリオサイトの日本語ホーム画面。',
      problemTitle: '作品を一覧できる場所をつくる',
      problem: 'これまでに制作してきた作品を、一つの場所でまとめて見られるようにしたいと考えたのが始まりです。ちょうどAstroを使ったWeb開発に興味を持っていたこともあり、実践の場としてこのポートフォリオサイトを制作しました。',
      contributionTitle: '個人開発で取り組んだこと',
      contributionLead: '個人開発のため、デザインから実装・公開までをすべて自分で担当しました。開発の中で主に取り組んだのは、次の3つです。',
      contributions: [
        { title: 'Astroによるページ構成', text: 'Astroのコンポーネントでホーム、作品詳細、経歴の共通レイアウトを構成し、作品データと言語の扱いにTypeScriptを使用しています。' },
        { title: '文字組みと余白の設計', text: '文字の大きさや行間、区切り線、白と黒にスカイブルーを一色だけ加えた配色で、情報のまとまりとサイト全体の統一感を整えています。' },
        { title: '画面幅と操作への配慮', text: 'CSSで画面幅に合わせて配置を調整しています。キーボード操作時のフォーカス表示、本文へのスキップリンク、読みやすい文字のコントラストにも配慮しています。' },
      ],
      solutionTitle: 'モダンなデザインと、誰もが使いやすいUIの両立',
      approaches: [
        {
          title: '余白と配色で、作品を主役にする',
          paragraphs: [
            '白に近い背景と黒を基調に、差し色をスカイブルー一色に絞り、余白を広く取ることで、作品の画像や文章が主役になるデザインにしました。トップページにはオリジナルのSHのロゴマークをスカイブルーの円に重ねて大きく配置し、縦書きの名前と組み合わせています。スクロールすると円が画面いっぱいに広がり、短いメッセージが現れます。',
          ],
        },
        {
          title: '作品がひと目で伝わるプレビュー',
          paragraphs: [
            '作品のスクリーンショットはブラウザの画面を模した枠で囲み、WebサイトやWebアプリの作品であることがひと目で伝わるようにしました。作品一覧では画像を大きく並べ、気になった作品の詳細ページへすぐに進めるようにしています。',
          ],
        },
        {
          title: 'デジタル庁のデザインシステムを土台にした使いやすさ',
          paragraphs: [
            '見た目の美しさだけでなく、誰にとっても使いやすいサイトにするため、デジタル庁のデザインシステム（DADS）を参考にしました。8pxを基準にした余白、下線付きのリンク、押しやすい大きさのボタン、黄色と黒のはっきりしたフォーカス表示などを取り入れています。また、ヘッダーで日本語と英語を切り替えても、見ているページのまま言語だけが変わるようにしています。',
          ],
        },
      ],
      learningTitle: '作品を「伝える」ところまでが制作',
      learning: '興味を持っていたAstroを実際に使うことで、コンポーネントとデータを分けて管理する考え方を学びました。作品の詳細ページは共通のテンプレートから生成しているため、作品データを書き足すだけで日本語・英語の両方のページができあがります。また、これまでの作品を振り返って文章にまとめる中で、それぞれの制作で自分が何を考え、何を学んだのかを改めて整理することができました。',
      outcome: '自己紹介、作品詳細、学外活動、経歴、連絡先を、日本語と英語で閲覧できるポートフォリオとして公開しています。',
      teamCaption: '',
    },
  },
};

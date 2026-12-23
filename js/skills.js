// スキルのデータ：skills.html で使う
// level：3＝人に説明できる / 2＝問題なく扱える / 1＝参考のものがあれば使える / 0＝現在勉強中
// level を null にしたスキルはページに表示されない（候補として置いておける）
// 表示はレベルの高い順に自動で並ぶ（同じレベルはこのファイルに書いた順）
// note：レベルの根拠になる授業・資格・経験（なければ空でよい）
// description：スキルの説明（スキル名を押すと開く詳しいページに表示される）
// 使った作品は works.js の technologies から自動で表示される
export const skillGroups = [
    {
        name: "フロントエンド",
        skills: [
            { name: "HTML", level: 3, note: "", description: "Webページの骨組みを作る言語です。見出し・文章・画像・リンク・フォームなどを、意味に合ったタグで並べてページの構造を作ります。どのWebサイトにも必ず使われている、Web制作の土台です。" },
            { name: "CSS", level: 2, note: "", description: "Webページの見た目を決める言語です。色・文字の大きさ・余白・配置などを指定し、パソコンとスマホのどちらでも見やすいレイアウトに整えます。" },
            { name: "JavaScript", level: 1, note: "", description: "Webページに動きを付ける言語です。ボタンを押したら表示を切り替える、データを読み込んで一覧を作るなど、ブラウザの中で処理を行います。Node.js を使えばサーバー側でも動かせます。" },
            { name: "React", level: 1, note: "", description: "画面を「部品（コンポーネント）」に分けて組み立てる、JavaScript のライブラリです。部品を使い回せるので、大きなアプリでも画面を整理して作れます。現在のフロントエンド開発の主流です。" },
            { name: "Vite", level: 1, note: "", description: "React などの開発環境をすばやく立ち上げるための道具です。コードを保存するとすぐ画面に反映されるので、作りながら確かめる作業が速くなります。" },
            { name: "TypeScript", level: 1, note: "", description: "JavaScript に「型」を付けた言語です。数値や文字などデータの種類を決めて書くことで、間違いを実行前に見つけられます。チームでの大きな開発でよく使われます。" },
            { name: "Next.js", level: 1, note: "", description: "React で本格的なWebサイトを作るためのフレームワークです。ページの切り替えや、表示を速くする仕組みが最初からそろっています。" },
            { name: "Tailwind CSS", level: 1, note: "", description: "「余白はこれ」「色はこれ」と決まったクラス名を並べて見た目を作る CSS の道具です。CSSファイルを行き来せずに、HTMLの中で素早くデザインを整えられます。" },
            { name: "jQuery", level: 1, note: "", description: "JavaScript を短く書くためのライブラリです。少し前のWebサイトで広く使われていて、今も既存サイトの保守でよく出てきます。" },
            { name: "Bootstrap", level: 1, note: "", description: "ボタン・メニュー・表などの完成した部品がそろった CSS の道具です。クラス名を付けるだけで、整った画面を手早く作れます。" },
        ],
    },
    {
        name: "プログラミング言語",
        skills: [
            { name: "PHP", level: 2, note: "", description: "Webサーバー側で動く言語です。フォームの入力を受け取って処理したり、データベースに保存・表示したりできます。WordPress も PHP で作られています。" },
            { name: "Python", level: 1, note: "", description: "読みやすく書きやすい言語です。Web のサーバー側、データ分析、AI、作業の自動化など、幅広い分野で使われています。" },
            { name: "Java", level: 1, note: "", description: "大規模な業務システムや銀行のシステムなどで多く使われる言語です。決まった書き方が多く、チームで長く保守するシステムに向いています。" },
            { name: "C言語", level: 1, note: "", description: "コンピュータの仕組みに近い言語です。メモリの扱いなどを自分で書くため、プログラムが動く仕組みを学ぶのに向いています。機械の制御や OS などに使われます。" },
            { name: "VBA", level: 1, note: "", description: "Excel や Word などの Office の中で動く言語です。繰り返しの事務作業を自動化するマクロを作れます。" },
            { name: "C#", level: 0, note: "", description: "Microsoft が作った言語です。Windows の業務アプリや、Unity を使ったゲーム開発で使われます。" },
            { name: "C++", level: 0, note: "", description: "C言語を発展させた言語です。処理の速さが求められるゲームエンジンやソフトウェアに使われます。" },
            { name: "Ruby", level: 0, note: "", description: "日本で生まれた言語です。Ruby on Rails と組み合わせて、Webサービスを素早く作るのによく使われます。" },
        ],
    },
    {
        name: "バックエンド・データベース",
        skills: [
            { name: "MySQL", level: 2, note: "", description: "広く使われているデータベースです。会員情報や商品情報などを表の形で保存し、SQL で検索・追加・更新・削除します。" },  
            { name: "PostgreSQL", level: 1, note: "", description: "MySQL と並んでよく使われるデータベースです。機能が豊富で、大きめのシステムでも使われています。" },
            { name: "Node.js", level: 1, note: "", description: "JavaScript をサーバー側で動かすための仕組みです。画面とサーバーを同じ言語で書けるのが特徴です。" },
            { name: "SQL", level: 1, note: "", description: "データベースに命令するための言語です。データの検索・追加・更新・削除や、複数の表を組み合わせた取り出しを行います。" },
            { name: "FastAPI", level: 1, note: "", description: "Python で API（画面とサーバーがデータをやり取りする窓口）を素早く作るためのフレームワークです。" },
            { name: "SQLite", level: 0, note: "", description: "ファイル1つで動く軽いデータベースです。サーバーを用意せずに使えるので、スマホアプリや小さなツールで使われます。" },
            { name: "Laravel", level: 0, note: "", description: "PHP で Web アプリを作るためのフレームワークです。ログインやデータベース操作などの機能が最初からそろっています。" },
            { name: "Ruby on Rails", level: 0, note: "", description: "Ruby で Web アプリを作るためのフレームワークです。決まった作り方に沿うことで、少ないコードで素早く作れます。" },
            { name: "Firebase", level: 0, note: "", description: "Google のサービスです。ログイン・データの保存・公開などを、自分でサーバーを用意せずに使えます。" },
        ],
    },
    {
        name: "インフラ・OS",
        skills: [
            { name: "Windows", level: 3, note: "", description: "Microsoft のパソコン用 OS です。一般の会社で最も広く使われています。" },
            { name: "Docker", level: 2, note: "", description: "アプリと、それが動く環境をまとめて「コンテナ」という箱に入れる道具です。チーム全員が同じ環境で開発でき、「自分のパソコンでは動くのに」を防げます。" },
            { name: "Google Cloud", level: 2, note: "", description: "Google のクラウドサービスです。サーバーやデータベースなどをインターネット上で借りて、アプリを動かせます。" },
            { name: "AWS", level: 1, note: "", description: "Amazon のクラウドサービスです。サーバー・データベース・ファイル置き場などをインターネット上で借りられます。クラウドで最も広く使われています。" },
            { name: "Linux", level: 1, note: "", description: "サーバーで最もよく使われている OS です。主にコマンドで操作し、Webサーバーなどを動かします。" },
            { name: "macOS", level: 1, note: "", description: "Apple のパソコン用 OS です。iPhone アプリの開発には Mac が必要です。" },
            { name: "Apache", level: 1, note: "", description: "Webサーバーのソフトです。ブラウザからの要求を受け取り、ページを返します。" },
            { name: "Microsoft Azure", level: 0, note: "", description: "Microsoft のクラウドサービスです。大企業の業務システムでよく使われています。" },
        ],
    },
    {
        name: "ツール",
        skills: [
            { name: "Excel", level: 3, note: "情報処理技能検定試験（表計算）1級、MOS", description: "表計算ソフトです。関数での計算、集計、グラフ作成など、事務作業の多くで使われます。" },
            { name: "Word", level: 3, note: "文書デザイン検定試験 1級、MOS", description: "文書作成ソフトです。見出し・表・レイアウトを整えた書類を作れます。" },
            { name: "VS Code", level: 3, note: "", description: "Microsoft のコードエディタです。拡張機能で多くの言語に対応でき、現在最も使われているエディタです。" },
            { name: "Google スプレッドシート", level: 3, note: "", description: "Google の表計算サービスです。Excel と同じように使え、チームで同時に編集できます。" },
            { name: "Google ドキュメント", level: 3, note: "", description: "Google の文書作成サービスです。チームで同時に編集したり、コメントし合ったりできます。" },
            { name: "Discord", level: 3, note: "", description: "チャットと通話のサービスです。チャンネルを分けて、チームの連絡や話し合いに使えます。" },
            { name: "GitHub", level: 2, note: "", description: "Git で管理しているコードを、インターネット上で共有するサービスです。チーム開発やコードの公開、Webページの公開（GitHub Pages）に使われます。" },
            { name: "Figma", level: 2, note: "", description: "画面のデザインを作るツールです。ブラウザで動き、チームで同時に編集したりコメントしたりできます。" },
            { name: "Canva", level: 2, note: "", description: "テンプレートを使って、資料や画像を手軽に作れるデザインツールです。" },
            { name: "Microsoft Teams", level: 2, note: "", description: "Microsoft のチャットとオンライン会議のサービスです。会社や学校で広く使われています。" },
            { name: "Power Point", level: 1, note: "MOS", description: "発表用のスライドを作るソフトです。図や表を入れた資料を作れます。" },
            { name: "Git", level: 1, note: "", description: "コードの変更の記録を残す道具です。いつ誰が何を変えたかが分かり、前の状態に戻すこともできます。" },
            { name: "Photoshop", level: 1, note: "", description: "写真の加工や合成をするソフトです。" },
            { name: "Illustrator", level: 1, note: "", description: "ロゴや図などのイラストを作るソフトです。拡大しても線が荒れない形式で描けます。" },
            { name: "Slack", level: 0, note: "", description: "仕事向けのチャットサービスです。チャンネルを分けて、チームの連絡をまとめられます。" },
        ],
    },
];

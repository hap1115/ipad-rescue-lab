window.RESCUE_SOURCES = {
  touch: {label:"Minecraft Education：タッチ操作", url:"https://edusupport.minecraft.net/hc/en-us/articles/360055370012-Touch-Controls-for-Minecraft-Education"},
  code: {label:"Minecraft Education：Code Builder", url:"https://edusupport.minecraft.net/hc/en-us/articles/360047116992-Code-Builder-in-Minecraft-Education"},
  coding: {label:"Minecraft Education：プログラミングの既知の問題", url:"https://edusupport.minecraft.net/hc/en-us/articles/4404970114324-Known-Issues-with-Coding"},
  world: {label:"Minecraft Education：iPad のワールド管理", url:"https://edusupport.minecraft.net/hc/en-us/articles/360047117212-World-Management-for-iPad"},
  import: {label:"Minecraft Education：ワールドのインポート", url:"https://edusupport.minecraft.net/hc/en-us/articles/4404970263572-Troubleshoot-Issue-Importing-Worlds-and-Templates"},
  multi: {label:"Minecraft Education：マルチプレイ", url:"https://edusupport.minecraft.net/hc/en-us/articles/360047555531-How-To-Set-Up-A-Multiplayer-Game"},
  bluetooth: {label:"Apple：Bluetooth アクセサリの接続", url:"https://support.apple.com/ja-jp/105108"},
  smart: {label:"Apple：Smart Keyboard の接続", url:"https://support.apple.com/ja-jp/108361"},
  switch: {label:"Apple：キーボードの切替", url:"https://support.apple.com/guide/ipad/switch-between-keyboards-ipaddd28d7ed/ipados"},
  access: {label:"Minecraft Education：入力ヒントと操作設定", url:"https://edusupport.minecraft.net/hc/en-us/articles/360061503031-Accessibility-Features"},
  wired: {label:"Apple：iPad の USB-C ポートで接続する", url:"https://support.apple.com/ja-jp/108894"},
  accessory: {label:"Apple：有線アクセサリの接続許可", url:"https://support.apple.com/ja-jp/111806"},
  permissions: {label:"Minecraft Education：プロフィールと権限", url:"https://edusupport.minecraft.net/hc/en-us/articles/360047117072-Profile-Types-and-Permissions"}
};

window.RESCUE_CASES = [
  {
    id:"T01", mode:"touch", category:"移動・視点", title:"「前に進めない」",
    scene:"ワールドには入れています。画面を見ながら生徒が「Wを押す場所がない」と言っています。",
    observe:"画面左側に方向ボタンが表示されているか。",
    question:"最初にどう案内しますか？",
    choices:["左側の上向き矢印を押し続けてもらう","画面中央を長押しする","チャット欄に W を入力する"],
    answer:0, wrong:{1:"画面中央の長押しはブロックを壊す操作です。移動の矢印がある場所を確認しましょう。",2:"チャットの文字入力と移動は別です。画面左側の方向ボタンを探しましょう。"}, why:"iPad のタッチ操作では左側の方向ボタンで歩きます。移動できたかを画面共有で確認します。",
    say:"画面左の上向き矢印を押したままにしてみてください。景色が近づきますか？",
    source:"touch"
  },
  {
    id:"T02", mode:"touch", category:"移動・視点", title:"「体は動くけど、向きが変わらない」",
    scene:"左の方向ボタンで歩けますが、目的のブロックの方を見られません。",
    observe:"左の方向ボタン以外の画面を指で触っているか。",
    question:"視点を変える最初の操作は？",
    choices:["画面の景色部分に指を置いて動かす","上向き矢印を二度押す","インベントリを開く"],
    answer:0, why:"視点は画面上で指を動かして変更します。方向ボタンは移動用です。",
    say:"右側の景色を指でなぞって、目の前のブロックが動いて見えるか教えてください。",
    source:"touch"
  },
  {
    id:"T03", mode:"touch", category:"建築", title:"「置きたいのに壊してしまう」",
    scene:"持っているブロックを地面に置きたいのに、同じ場所を押し続けています。",
    observe:"選択中のホットバーのアイテムと、タップの長さ。",
    question:"まず変える操作は？",
    choices:["置く場所を短く一度タップする","そのまま長押しを続ける","ジャンプボタンを二度押す"],
    answer:0, wrong:{1:"長押しは破壊の操作です。押す時間を短くしてみましょう。",2:"ジャンプは移動の操作です。設置したい場所への指の押し方を変えましょう。"}, why:"公式の基本操作では設置・使用はタップ、破壊は長押しです。まず一回だけ短く試します。",
    say:"置く場所を一回だけポンと押してみてください。押したままにはしません。",
    source:"touch"
  },
  {
    id:"T04", mode:"touch", category:"建築", title:"「ブロックを壊せない」",
    scene:"対象に一度ずつタップしていますが壊れません。別の場所では設置ができます。",
    observe:"対象を押し続けたとき、破壊の進行が見えるか。",
    question:"まず試す操作は？",
    choices:["対象を指で長押しする","チャットに /break を打つ","ホットバーを長押しする"],
    answer:0, why:"タッチでの破壊は対象を長押しします。壊せない場合はその後に権限や対象ブロックを確認します。",
    say:"壊したいブロックを指で押したままにしてみてください。変化が見えますか？",
    source:"touch"
  },
  {
    id:"T05", mode:"touch", category:"移動・視点", title:"「クリエイティブで飛べない」",
    scene:"クリエイティブのワールドでジャンプはできています。空に浮く操作が分かりません。",
    observe:"ゲームモードがクリエイティブか、ジャンプボタンを一度だけ押していないか。",
    question:"飛び始める操作は？",
    choices:["ジャンプボタンを二度押す","前進ボタンを二度押して長押しする","画面を長押しする"],
    answer:0, why:"クリエイティブではジャンプボタンの二度押しで飛行を開始します。前進の二度押しと長押しは走行です。",
    say:"ジャンプのボタンをトントンと二回押してみましょう。空に浮きましたか？",
    source:"touch"
  },
  {
    id:"T06", mode:"touch", category:"チャット・コマンド", title:"「コマンドの入力場所が見つからない」",
    scene:"ワールド内にいます。生徒は設定画面で入力欄を探しています。",
    observe:"ゲーム画面上部にチャットのアイコンが見えるか。",
    question:"どこから入力を始めますか？",
    choices:["ゲーム画面のチャットボタンをタップする","インベントリの三点ボタンを押す","iPad の設定アプリを開く"],
    answer:0, why:"チャットとコマンドはゲーム内のチャットボタンから開きます。入力欄を実際に押してから文字を入力します。",
    say:"ゲームの画面に戻り、上にある吹き出しのボタンを押してください。入力欄は見えますか？",
    source:"touch"
  },
  {
    id:"T07", mode:"touch", category:"チャット・コマンド", title:"「コマンドを送ったのに動かない」",
    scene:"画面共有では「／give @s stone」と表示されています。先頭が全角の斜線です。",
    observe:"先頭が半角の / か。送信後にエラーが出たか。",
    question:"最初に直す箇所は？",
    choices:["先頭を半角の / にしてもう一度送る","@s を漢字に変える","アプリを削除する"],
    answer:0, wrong:{1:"@s は対象を表す文字です。画面に見える先頭の斜線の形を比べましょう。",2:"アプリを消す前に、先頭の全角文字を一文字だけ確認しましょう。"}, why:"全角の「／」と半角の「/」は別の文字です。コマンドは半角の / から入力します。次にエラー文を読みます。",
    say:"最初の斜線だけ、英数字キーボードの細い / に直して送ってみましょう。表示された文も見せてください。",
    source:"touch"
  },
  {
    id:"T08", mode:"touch", category:"チャット・コマンド", title:"「文字を打ったけど何も起こらない」",
    scene:"チャット欄には /time set day が残っています。生徒は文字を打ち終えたところです。",
    observe:"入力欄に文字が残ったままか、送信後の表示が出ているか。",
    question:"まず確認することは？",
    choices:["送信ボタンまたはキーボードの送信操作で確定したか","画面左の方向ボタンが動くか","別ワールドを作るか"],
    answer:0, why:"入力と送信は別の操作です。画面上の送信ボタンやキーボードの表示を確認します。",
    say:"文字は見えています。今度は送信のボタンを押して、チャットの表示が変わるか見てください。",
    source:"touch"
  },
  {
    id:"T09", mode:"touch", category:"MakeCode", title:"「MakeCode の開き方が分からない」",
    scene:"ゲーム画面には入れています。講師は普段 PC で C キーを使っています。",
    observe:"画面上部の Agent アイコンが見えるか。",
    question:"タッチ操作での案内は？",
    choices:["上部の Agent アイコンをタップする","画面のどこかを長押しする","左の移動ボタンを押す"],
    answer:0, why:"タッチ操作では画面上部の Agent アイコンから Code Builder を開きます。見えない場合はワールド設定の Code Builder の有効化も確認します。",
    say:"上の小さな Agent のマークを押してみてください。プログラムの画面が開きますか？",
    source:"code"
  },
  {
    id:"T10", mode:"touch", category:"MakeCode", title:"「文字のコードだけ動かない」",
    scene:"iPad のテキスト編集で、引用符が “ ” に自動変換されています。",
    observe:"コードの引用符が直線の引用符か、曲がった “ ” か。",
    question:"どの設定を確認しますか？",
    choices:["iPad の設定 → 一般 → キーボード → スマート句読点","ゲーム内の音量","画面の明るさ"],
    answer:0, why:"Minecraft Education の既知の問題として、iPad のスマート句読点がテキストのコードを壊す場合があります。無効化して引用符を打ち直します。",
    say:"かぎかっこの形が曲がっています。iPad のキーボード設定でスマート句読点を切り、もう一度入力してみましょう。",
    source:"coding"
  },
  {
    id:"T11", mode:"touch", category:"ファイル", title:"「ワールドをタップしても入らない」",
    scene:"受け取った .mcworld は iCloud Drive の Downloads フォルダにあります。",
    observe:"ファイルの拡張子と現在の保存先。",
    question:"最初の一手は？",
    choices:["「この iPad 内」の別のフォルダへ移し、Minecraft Education で開く","iCloud の Downloads 内で何度も連打する","アプリを削除して入れ直す"],
    answer:0, why:"公式の既知の問題では iCloud > Downloads からのワールド取り込みに失敗します。iPad 内のフォルダへ移して開きます。",
    say:"ファイルを長押しして移動し、「この iPad 内」に置いてから、Minecraft Education で開いてみましょう。",
    source:"import"
  },
  {
    id:"T12", mode:"touch", category:"ファイル", title:"「もらったワールドが一覧にない」",
    scene:"先生から共有リンクを受け取りましたが、生徒はリンクを開いただけでゲーム内のワールド一覧を探しています。",
    observe:".mcworld のダウンロードが完了し、Minecraft Education に切り替わって取り込みが始まったか。",
    question:"次に確認することは？",
    choices:["ファイルを開く先に Minecraft Education を選び、取り込み完了を待つ","同名のワールドを先に削除する","ホットバーを開く"],
    answer:0, why:"共有先から .mcworld を取得して Minecraft Education で開くとインポートされます。受信と取り込みは別段階です。",
    say:"ダウンロードしたファイルを開くときに、Minecraft Education を選べるか見てください。",
    source:"world"
  },
  {
    id:"T13", mode:"touch", category:"MakeCode", title:"「MakeCode の作品を別端末に渡したい」",
    scene:"iPad から .mckd ファイルを直接書き出して送ろうとしています。",
    observe:"MakeCode の共有 URL を作れているか。",
    question:"公式が案内する代替方法は？",
    choices:["共有・公開リンクを保存し、別端末で URL から読み込む","ワールドを消して作り直す","スクリーンショットだけで復元する"],
    answer:0, why:"iPad の .mckd ファイル入出力には既知の制限があります。共有リンクを控え、読み込む側で URL を指定します。リンクの取り扱いは授業の共有範囲に合わせます。",
    say:"MakeCode の共有リンクをコピーして保存しましょう。次の端末では URL から読み込みます。",
    source:"coding"
  },
  {
    id:"T14", mode:"touch", category:"マルチプレイ", title:"「友達のワールドに入れない」",
    scene:"参加コードを入れましたが「接続できない」と出ます。ほかの参加者も確認中です。",
    observe:"ホストが開いているか、全員のゲーム版、参加コード、iPad のローカルネットワーク許可。",
    question:"講師が最初にする確認は？",
    choices:["ホストの開催状態と参加コードを確認し、その後に版・権限を調べる","生徒の全ワールドを削除する","コマンド欄で /join を打つ"],
    answer:0, why:"接続先が開催中かを先に確認します。続いて版の一致、ネットワークとローカルネットワーク権限を確認します。",
    say:"先生のワールドが今開いているかと、参加コードを一緒に確認しましょう。画面のエラーも読んでください。",
    source:"multi"
  },
  {
    id:"T15", mode:"touch", category:"マルチプレイ", title:"「途中で全員が追い出された」",
    scene:"ホストの通信が一度切れ、参加者が全員ワールドから外れました。",
    observe:"ホスト側がワールドに戻り、再びホストを開始したか。",
    question:"参加者へ最初に案内することは？",
    choices:["ホストの再開を待ち、新しい参加コードで入り直す","前のコードを連打する","各参加者がアプリを削除する"],
    answer:0, why:"ホストが切断されると参加者も切断されます。ホストが再開して、新しい参加コードを共有します。",
    say:"先生がワールドを開き直します。新しい参加コードが出てから入り直してください。",
    source:"multi"
  },
  {
    id:"T16", mode:"touch", category:"マルチプレイ", title:"「コードは合っているのに参加できない」",
    scene:"ホストは開催中で、参加コードとゲームのバージョンも一致しています。別の組織のアカウントでログインしている可能性があります。",
    observe:"ホストと参加者が同じ Microsoft 365 組織のアカウントを使っているか。",
    question:"次に確認する条件は？",
    choices:["全員が同じ組織のアカウントでサインインしているか","画面の明るさが同じか","同じ iPad の機種を使っているか"],
    answer:0, why:"Minecraft Education のマルチプレイには、同じ組織のアカウントが必要です。アカウント名の共有を求めず、組織の一致を確認します。",
    say:"参加コードと版は合っています。先生と同じ組織のアカウントで入っているか確認できますか？",
    source:"multi"
  },
  {
    id:"T17", mode:"touch", category:"移動・視点", title:"「歩けるけど走れない」",
    scene:"左の上矢印を一度押し続けると歩けます。生徒はジャンプを二度押ししていますが、速さは変わりません。",
    observe:"一度目の上矢印を離して、二度目を押したままにしているか。",
    question:"走る操作として案内するのは？",
    choices:["上矢印を素早く二度押しし、二度目を押し続ける","ジャンプを二度押ししたまま進む","ホットバーを長押しする"],
    answer:0, wrong:{1:"ジャンプの二度押しはクリエイティブで飛ぶ操作です。移動ボタンを見直しましょう。",2:"ホットバーの長押しは持ち物に関わります。歩くときに使ったボタンを見直しましょう。"},
    why:"公式のタッチ操作では、上矢印を二度押しし、二度目を押し続けると走ります。",
    say:"上の矢印をトン、トンと押して、二回目は指を離さないでください。速さが変わりましたか？",
    source:"touch"
  },
  {
    id:"T18", mode:"touch", category:"移動・視点", title:"「しゃがみたいのに前に進む」",
    scene:"足場の端でしゃがみたい生徒が、左の上矢印を二度押しています。画面には方向ボタンの中央も見えます。",
    observe:"移動ボタンの中央を使っているか。",
    question:"しゃがむための最初の案内は？",
    choices:["方向ボタン中央を二度タップする","上矢印を二度押しして長押しする","ジャンプを二度タップする"],
    answer:0, wrong:{1:"上矢印の二度押しと長押しは走る操作です。方向ボタンの中央を確認しましょう。",2:"ジャンプの二度押しはクリエイティブで飛ぶ操作です。方向ボタンの中央を確認しましょう。"},
    why:"タッチ操作でしゃがむ・解除するには方向ボタン中央を二度タップします。",
    say:"矢印の真ん中をトントンと押してみてください。姿勢が低くなりましたか？",
    source:"touch"
  },
  {
    id:"T19", mode:"touch", category:"持ち物", title:"「選ぶだけのつもりで道具を落とした」",
    scene:"画面下のホットバーで使う道具を選ぼうとして、その道具を長押ししています。道具が手元から離れました。",
    observe:"ホットバーの道具を短く押したか、長押ししたか。",
    question:"次に道具を選ぶときは？",
    choices:["ホットバーの道具を短く一度タップする","同じ道具を長押しし続ける","景色を二度タップする"],
    answer:0, wrong:{1:"ホットバーの長押しは道具を落とす操作です。押す時間を短くしてみましょう。",2:"景色の操作とホットバーの選択は別です。画面下の道具を見ましょう。"},
    why:"ホットバーのアイテムはタップで選択し、長押しで落とします。",
    say:"下の道具を一回だけポンと押しましょう。選ばれた印が変わりましたか？",
    source:"touch"
  },
  {
    id:"T20", mode:"touch", category:"マルチプレイ", title:"「Outdated server と表示された」",
    scene:"参加コードを入れた後に「Could not connect. Outdated server」と出ます。ホストはワールドを開いています。",
    observe:"ホストと参加者のタイトル画面右下に表示されるバージョン番号。",
    question:"原因を絞る最初の確認は？",
    choices:["両者の Minecraft Education のバージョンを比べる","iPad の画面の明るさを比べる","同じ参加コードを連続で入力する"],
    answer:0, wrong:{1:"明るさはバージョンのエラーに関係しません。タイトル画面の番号を見ましょう。",2:"同じコードを繰り返す前に、エラー文が示す版の違いを確認しましょう。"},
    why:"公式の接続案内では、このエラーは参加者とホストのバージョンが一致しないときに出ます。番号を比較してから更新を案内します。",
    say:"先生と自分のタイトル画面の右下にある番号を読んでみましょう。同じですか？",
    source:"multi"
  },
  {
    id:"T21", mode:"touch", category:"マルチプレイ", title:"「iPad だけ参加できない」",
    scene:"ホストと PC の参加者は入れています。同じ組織・同じ版の iPad だけが接続できず、設定で Minecraft Education のローカルネットワークがオフです。",
    observe:"iPad の設定にある Minecraft Education のローカルネットワーク許可。",
    question:"iPad 側で次に確認するのは？",
    choices:["ローカルネットワークを許可して接続を試す","ホストのワールドを削除する","iPad の Bluetooth を切る"],
    answer:0, wrong:{1:"ほかの端末は参加できています。ホストのデータには触れず、iPad の権限を先に確認しましょう。",2:"Bluetooth の状態ではなく、Minecraft Education のネットワーク権限を見ましょう。"},
    why:"公式の接続案内には、iPad でローカルネットワーク権限を確認する手順があります。許可後に同じコードで再試行し、結果を確かめます。",
    say:"iPad の設定で Minecraft Education のローカルネットワークをオンにできますか？ そのあと一度だけ入り直しましょう。",
    source:"multi"
  },
  {
    id:"T22", mode:"touch", category:"建築", title:"「友達は置けるのに自分だけ置けない」",
    scene:"同じワールドで友達は普通のブロックを置けます。自分は短くタップしても置けず、参加時の権限は Visitor と表示されています。",
    observe:"自分のプレイヤー権限が Visitor か Member か。",
    question:"講師が最初に確認・調整するのは？",
    choices:["ホスト側でその参加者の権限を確認し、必要なら Member にする","iPad を初期化する","自分に無断で Operator 権限を付ける"],
    answer:0, wrong:{1:"端末の不具合より、画面に表示された参加者権限を先に確認しましょう。",2:"Operator はコマンドなど広い権限を持ちます。建築に必要な範囲で確認しましょう。"},
    why:"ホストは参加者の Visitor／Member／Operator 権限を変更できます。まず通常の建築権限を確認し、教材で意図的に制限している区画かもホストに尋ねます。",
    say:"先生の画面で、あなたの権限が Visitor になっていないか確認します。ここは建ててよい場所ですか？",
    source:"multi"
  },
  {
    id:"K01", mode:"keyboard", category:"接続", title:"「無線キーボードで文字が出ない」",
    scene:"画面のキーボードならチャットに入力できますが、Bluetooth キーボードでは何も出ません。",
    observe:"キーボードの電源・電池と、iPad の設定 → Bluetooth の接続表示。",
    question:"最初にどこを確認しますか？",
    choices:["Bluetooth 設定で接続状態を確認し、チャット欄で一文字試す","W キーで歩けるかだけを見る","Minecraft Education のワールドを消す"],
    answer:0, why:"まず iPad 自体がキーボードを認識しているかを分けて確認します。未接続なら電源・電池・検出モード・ペアリングを調べます。",
    say:"iPad の設定で Bluetooth のキーボードが『接続済み』か見てください。そのあとチャット欄で a を一文字打ちましょう。",
    source:"bluetooth"
  },
  {
    id:"K02", mode:"keyboard", category:"接続", title:"「ケース型のキーボードが反応しない」",
    scene:"Smart Keyboard Folio を装着しています。Bluetooth の一覧に名前がありません。",
    observe:"対応機種か、背面の Smart Connector とキーボードの接点が合っているか。",
    question:"先に試すことは？",
    choices:["対応機種と接点を確認して装着し直す","Bluetooth のペアリングコードを探し続ける","iPad の画面を長押しする"],
    answer:0, why:"Smart Keyboard Folio／Smart Keyboard は Bluetooth ペアリングを使いません。対応機種と接点の装着を確かめます。",
    say:"このキーボードは Bluetooth の一覧には出ません。ケースを付け直して、チャット欄で文字が出るか見ましょう。",
    source:"smart"
  },
  {
    id:"K03", mode:"keyboard", category:"文字入力", title:"「日本語になってコマンドが打てない」",
    scene:"物理キーボードでチャット入力中。ローマ字が日本語に変換され、半角の / が入れづらい状態です。",
    observe:"入力欄にある未確定文字と、iPad の現在の入力言語。",
    question:"最初に案内するキー操作は？",
    choices:["Control＋Space で英語キーボードへ切り替え、半角文字を試す","Command＋Q でゲームを終了する","W を長押しする"],
    answer:0, why:"iPad の外付けキーボードでは Control＋Space で入力言語を切り替えられます。変換中の文字を確定・削除してから半角で入力します。",
    say:"まず変換中の文字を消し、Control と Space を一緒に押してください。英語の a がそのまま出ますか？",
    source:"switch"
  },
  {
    id:"K04", mode:"keyboard", category:"文字入力", title:"「画面のキーボードが出ない」",
    scene:"外付けキーボード接続中。画面上の文字キーを使いたいのに表示されません。",
    observe:"入力欄を選んでいるか、画面下のキーボード切替ボタンがあるか。",
    question:"次に試すことは？",
    choices:["入力欄を選択し、画面下のキーボードボタンから「キーボードを表示」","ゲームのワールドを削除する","iPad の Wi-Fi を切る"],
    answer:0, why:"物理キーボード接続中は画面キーボードが隠れることがあります。画面下の切替から表示できます。表示は iPadOS の構成により異なります。",
    say:"チャット欄を押し、画面下の小さなキーボードのマークから表示できるか見てください。",
    source:"switch"
  },
  {
    id:"K05", mode:"keyboard", category:"移動・視点", title:"「キーボードの W で歩けない」",
    scene:"物理キーボードでチャットには a と入力できます。しかしゲーム画面で W を押しても前進しません。",
    observe:"文字入力とゲーム内移動を別々に確認できたか。画面のタッチ操作は動くか。",
    question:"授業中の確実な案内は？",
    choices:["移動は画面左の上向き矢印で行い、キー操作の対応は後で端末別に調べる","W をさらに強く押してもらう","キーボードが文字入力できるのでワールドの権限を変える"],
    answer:0, wrong:{1:"強く押してもキーの割当は変わりません。画面左の移動ボタンで授業を続けましょう。",2:"文字入力ができても、ゲーム内の移動設定や権限とは別です。タッチ移動を試しましょう。"}, why:"物理キーボードの文字入力ができても、iPad 版のゲーム内キー操作まで同じとは限りません。授業は確実なタッチ操作で続けます。",
    say:"文字入力はできています。移動は画面左の上矢印を押しましょう。W の動作は授業後に確認します。",
    source:"touch"
  },
  {
    id:"K06", mode:"keyboard", category:"接続", title:"「USB のキーボードなのに Bluetooth に出ない」",
    scene:"iPad に USB 機器をつないでいます。生徒は Bluetooth の設定画面でキーボード名を探しています。",
    observe:"実際の接続方式、iPad の端子、変換アダプタと機器の対応。",
    question:"最初に伝えることは？",
    choices:["有線なら Bluetooth の一覧ではなく、接続とチャットで文字入力を確認する","無線のペアリングコードを入力する","ゲームを再インストールする"],
    answer:0, why:"有線と無線は接続経路が異なります。iPad・ハブ・キーボードの対応を確認し、文字入力欄で動作を試します。機器別の動作は保証できません。",
    say:"これはケーブル接続なので Bluetooth には出ません。まずチャット欄で一文字出るか試しましょう。",
    source:"wired"
  },
  {
    id:"K07", mode:"keyboard", category:"接続", title:"「ケーブルを挿しても文字が出ない」",
    scene:"USB キーボードを iPad に挿しましたが、チャット欄で一文字も出ません。接続直後に画面の許可表示を見ていません。",
    observe:"iPad がロック解除されているか。接続許可の表示、端子・変換アダプタの状態。",
    question:"端末側でまず確認することは？",
    choices:["iPad をロック解除し、アクセサリの許可表示と接続を確認する","Bluetooth のペアリングを始める","ワールドの設定を初期化する"],
    answer:0, why:"iPad の有線アクセサリは接続時にロック解除や許可が必要な場合があります。端末が認識した後、チャット欄で一文字を試します。",
    say:"まず iPad のロックを解除して、接続の許可が出ていないか見ましょう。続けてチャットで a を打ってみてください。",
    source:"accessory"
  },
  {
    id:"K08", mode:"keyboard", category:"文字入力", title:"「Caps Lock を押したら日本語になった」",
    scene:"物理キーボードで英字のコマンドを打っていた生徒が Caps Lock を押すと、日本語入力へ切り替わりました。",
    observe:"入力言語が変わったか。iPad のハードウェアキーボード設定で Caps Lock の言語切替が有効か。",
    question:"意図しない切替を止める設定は？",
    choices:["設定 → 一般 → キーボード → ハードウェアキーボードで Caps Lock の言語切替をオフにする","ゲームのチャットを常時開いたままにする","Bluetooth の登録を削除する"],
    answer:0, wrong:{1:"チャットを開くことでは入力言語の切替設定は変わりません。iPad のキーボード設定を見ましょう。",2:"接続自体はできています。言語切替の設定を先に調べましょう。"},
    why:"iPad の外付けキーボードは、設定によって Caps Lock で英語と日本語などを切り替えます。該当設定をオフにできます。",
    say:"Caps Lock で言語が変わっています。iPad のハードウェアキーボード設定を一緒に見ましょう。",
    source:"switch"
  },
  {
    id:"K09", mode:"keyboard", category:"文字入力", title:"「キーボードが出ないので / が押せない」",
    scene:"物理キーボードは接続済みですが、記号の位置が分からず画面上のキーボードを使いたい生徒がいます。チャット欄は選択済みです。",
    observe:"入力欄の下にキーボードの切替ボタンが表示されているか。",
    question:"接続を外さずに画面キーボードを使うには？",
    choices:["画面下のキーボード切替から「キーボードを表示」を選ぶ","物理キーボードを強く押し直す","ワールドを閉じて新規作成する"],
    answer:0, wrong:{1:"物理キーボードの接続は確認できています。画面下の切替を探しましょう。",2:"ワールドを作り直さず、入力欄のキーボード表示を確認しましょう。"},
    why:"Apple の案内では、外付けキーボード利用中も画面下のショートカットバーからオンスクリーンキーボードを表示できます。",
    say:"チャット欄の下に小さなキーボードのマークはありますか？ そこから表示を選びましょう。",
    source:"switch"
  }
];

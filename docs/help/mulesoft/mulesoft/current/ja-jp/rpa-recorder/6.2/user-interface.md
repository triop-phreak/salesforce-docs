---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 29f5b80841385be7ecff4bdb1ddeea63d1b51e51382a3820f2d4e13089c25a9d
title: ユーザーインターフェース
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-recorder/6.2/user-interface.md
canonical_url: https://docs.mulesoft.com/jp/rpa-recorder/6.2/user-interface
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6e2be890a1142543ed0d8a6a329027026813258ba9b627ce98d3de6c397fec6f
description: MuleSoft Documentation Site
products:
  - RPA Recorder
release: "6.2"
latest: false
---
# ユーザーインターフェース

RPA Recorder UI のすべてのセクションと要素を以下に説明します。

## [](#ホーム)ホーム

\[Home (ホーム)\] セクションには、RPA Recorder のメインコントロールがあります。RPA Recorder を RPA Manager から起動した場合は、既存の BPMN も表示されます。

![RPA Recorder のホーム画面](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/rpa-recorder-home.png)

## [](#レコーディング)レコーディング

RPA Recorder がプロセスのレコーディングを開始すると​**レコーディングツールバー**​が表示されます。このツールバーには次のボタンがあります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 14.2857%;">
<col style="width: 28.5714%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アイコン</th>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">ホットキー</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/rpa-recorder/6.2/_images/start-recording-icon.png" alt="Start Recording (レコーディングを開始) アイコン" width="20%" height="20%"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Start Recording (レコーディングを開始)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">新しいレコーディングセッションを開始します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>F8</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/rpa-recorder/6.2/_images/pause-recording-icon.png" alt="Pause Recording (レコーディングを一時停止) アイコン" width="20%" height="20%"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Pause Recording (レコーディングを一時停止)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">現在のレコーディングセッションを一時停止します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>F8</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/rpa-recorder/6.2/_images/finish-recording-icon.png" alt="Start Recording (レコーディングを開始) アイコン" width="20%" height="20%"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Finish Recording Session (レコーディングセッションを終了)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">現在のレコーディングセッションを終了して、​<a href="https://docs.mulesoft.com/jp/rpa-recorder/6.2/documents" class="xref page">ドキュメント</a>​の生成をトリガーします。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"> — </p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/rpa-recorder/6.2/_images/take-screenshot-icon.png" alt="Take Screenshot (スクリーンショットを取得) アイコン" width="20%" height="20%"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Take Screenshot (スクリーンショットを取得)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#Define Screenshot (スクリーンショットを定義)">[Define Screenshot (スクリーンショットを定義)]</a>​ ダイアログを開きます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>F9</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/rpa-recorder/6.2/_images/add-variable-icon.png" alt="Add Variable (変数を追加) アイコン" width="20%" height="20%"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Add Variable (変数を追加)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#Add Variable (変数を追加)">[Add Variable (変数を追加)]</a>​ ダイアログを開きます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>F10</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/rpa-recorder/6.2/_images/add-comment-icon.png" alt="Add Comment (コメントを追加) アイコン" width="20%" height="20%"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Add Comment (コメントを追加)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#Add Comment (コメントを追加)">[Add Comment (コメントを追加)]</a>​ ダイアログを開きます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>F11</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/rpa-recorder/6.2/_images/add-activity-icon.png" alt="Add Activity (アクティビティを追加) アイコン" width="20%" height="20%"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Add Activity (アクティビティを追加)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#Add Activity (アクティビティを追加)">[Add Activity (アクティビティを追加)]</a>​ ダイアログを開きます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>F12</code></p></td>
</tr>
</tbody>
</table>

## [](#レコーディング中のトースト通知)レコーディング中のトースト通知

レコーディングの状態が変化すると、トースト通知が表示されて現在の状態を示します。通知は 2 秒間表示されてから自動的に消えます。

## [](#スクリーンショットを定義する)スクリーンショットを定義する

手動でスクリーンショットを取得する前に、画面が自動的にフリーズします。手動スクリーンショットの取得方法を選択できます。

1. レコーディング中に ​`F9`​ を押して \[Define Screenshot (スクリーンショットを定義)\] ウィンドウを開きます。  
    ![「Define Screenshot (スクリーンショットを定義)」 ウィンドウ](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/define-screenshot-window.png)
2. ドロップダウンメニューからフリーズ遅延 (秒) または遅延なしを選択します。  
    ![フリーズ遅延の選択](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/select-freeze-delay.png)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">どのスクリーンショット方法を選択しても、タイマー遅延メカニズムが有効になります。</td></tr></tbody></table>

## [](#変数を追加する)変数を追加する

レコーディング中に ​`F10`​ を押すと、レコーディングドキュメントの一部として変数情報を追加できます。RPA Builder でプロセスの自動化を実装する場合に便利です。

![「Add Variable (変数を追加)」 ウィンドウ](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/add-variable-window.png)

追加できる変数の型は次のとおりです。

- Alphanumeric (英数字)
- Integer (整数)
- Float (浮動小数点)
- Boolean (ブール)
- Credential (ログイン情報)

**\[Add (追加)\]**​ をクリックして、変数情報をレコーディングドキュメントに保存します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">変数を追加する前に、レコーディングを一時停止してください。レコーディングの実行中に [Add Variable (変数を追加)] ウィンドウを開くと、レコーディングは自動的に一時停止します。</td></tr></tbody></table>

## [](#コメントを追加する)コメントを追加する

レコーディングの一部としてコメントを追加することで、特定のステップに関するインサイトでドキュメントを補強できます。

![「Add Comment (コメントを追加)」 ウィンドウ](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/add-comment.png)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">コメントを追加する前に、レコーディングを一時停止してください。レコーディングの実行中に [コメントを追加] ウィンドウを開くと、レコーディングは自動的に一時停止します。</td></tr></tbody></table>

## [](#アクティビティを追加する)アクティビティを追加する

BPMN レコーディングの一部としてアクティビティを追加できます。アクティビティの名前を入力して、種別を選択します。

![「Add Activity (アクティビティを追加)」 ウィンドウ](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/add-activity.png)

追加できるアクティビティ種別は次のとおりです。

- Web タスク
- ボットタスク
- ユーザータスク

Web Task を作成する場合は、最後に閉じた Web タスクのセッションの使用を続行するように選択できます。

ユーザータスクの場合は、RPA Recorder はドキュメントを保存しません。説明を入力する必要があります。

レコーディングを続行するには、ボットタスクを追加します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">アクティビティを追加するか、またはアクティビティの作成モードを変更する前に、レコーディングを一時停止してください。レコーディングの実行中にそれぞれのホットキーを使用してポップアップを開くと、レコーディングは自動的に一時停止します。</td></tr></tbody></table>

## [](#web-recording-browser)Web Recording Browser

Web Recording Browser を使用して、Web サイトナビゲーションアクションをレコーディングします。動作は通常の Web ブラウザーと同様であり、次のことができます。

- XPath や属性を操作して決定するのに使用する Web サイトの要素を自動的に識別する。
- Web 要素の属性選択を保存して、Web サイトで同じ Web 要素をレコーディングするときに再利用する。
- Web ナビゲーション中にマウスのフロート表示の位置をレコーディングする。

Web タスクを追加すると、Web Recording Browser が開きます。複数の Web タスクを追加する場合、​**\[Continue with already existing web session (既存の Web セッションで続行)\]**​ を選択して前の Web タスクから最後に読み込まれたページを表示し、その時点から続行できます。 それ以外の場合はブラウザーのアドレスバーに URL を入力でき、​**Enter**​ キーを押すか ​**\[Go (移動)\]**​ ボタン (​![「Go (移動)」 ボタン](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/play-icon.png)​) をクリックするとこの URL が読み込まれます。

![Web Recording Browser](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/web-recording-browser-blank.png)

### [](#web-要素の選択)Web 要素の選択

Web 要素の上にカーソルを置くと、ブラウザーで青い背景に強調表示されます。要素を操作 (マウスクリックまたはキーボードのキー入力など) した後で、要素の XPath と使用可能な属性が \[Attribute Selection (属性選択)\] パネルに表示されます。

強調表示された要素でのマウスのフロート表示イベントをレコーディングするには、​`F2`​ キーを押します。

![Select Web Element](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/web-recording-select-element.png)

デフォルトでは、\[Attribute Selection (属性選択)\] パネルは非表示になっています。展開するか折りたたむには、Web Recording Browser の右の境界線をクリックします。

### [](#web-要素属性の保存)Web 要素属性の保存

\[Attribute Selection (属性選択)\] パネルには、選択された Web 要素のデフォルトの抽出された XPath とすべて属性が表示されます。 要素の横にあるボックスをオンにして、1 つ以上の要素を選択します。属性を選択すると、RPA Recorder によって属性とその値が抽出された XPath に追加されます。

![「Add Attribute to XPath (XPath に属性を追加)」](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/add-attribute.png)

**\[Save selection (選択を保存)\]**​ をオンにすれば、Web 要素の属性選択を保存して、今後レコーディングするイベントに使用できます。 後で同じ Web サイトのレコーディング中に保存済み要素を選択した場合、保存済み属性が \[Attribute Selection (属性選択)\] パネルですでに選択済みと表示され、抽出された XPath に追加済みと表示されます。 特定の Web 要素に保存済み属性を使用しない場合は、​**\[Default (デフォルト)\]**​ ボタン (​![「Default (デフォルト)」 ボタン](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/default-icon.png)​) をクリックして Web 要素のデフォルトの抽出された XPath に戻します。

### [](#マウスのフロート表示の保存)マウスのフロート表示の保存

Web Recording Browser を使用中にマウスのフロート表示の位置をレコーディングできます。これは特に、ドロップダウンメニューを通じてナビゲーションを取得する場合に便利です。

Web レコーディング中にマウスのフロート表示アクションを取得するには、Web 要素で ​`F2`​ キーを押します。この取得は、選択した Web 要素の周りの青い点滅ボックスで示されます。

## [](#rpa-recorder-の設定)RPA Recorder の設定

RPA Recorder の動作環境を設定することができます。

設定セクションは次のセクションに分かれています。

- [設定](#settings)
- [ホットキー](#hotkeys)
- [ログファイル](#log-files)

### [](#settings)Settings (設定)

![60%](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/settings.png)

次の項目で RPA Recorder を設定します。

- **ディレクトリ**​
    
    ドキュメント (BPMN、PDF、XES) とアプリケーションログを保存するローカルフォルダー。
- **Create Process Documentation (PDF) (プロセスドキュメント (PDF) の作成)**
    
    オンにすると、レコーディングセッションの停止後にプロセスドキュメントファイルが PDF として保存されます。
- **Create Process Mining files (XES) (プロセスマイニングファイル (XES) の作成)**
    
    オンにすると、レコーディングセッションの停止後に XES プロセスファイルが作成されます。
- **Generate debug file (contains recorded events, window handles and system data) (デバッグファイル (レコーディングされたイベント、ウィンドウハンドル、システムデータを含む) の作成)**​
    
    オンにすると、レコーディングセッションの停止後にデバッグファイルが作成されます。
- **Screenshot Settings (スクリーンショット設定)**​
    
    - **Image quality (画質)**​:
        
        マウスをクリックするたびに取得されるスクリーンショットの品質を選択します。使用可能なオプションは、​**\[JPEG (compressed) (JPEG (圧縮))\]**​ と ​**\[PNG (lossless) (PNG (ロスレス))\]**​ です。
    - **Take screenshot automatically (スクリーンショットを自動的に取得)**​
        
        オンにすると、マウスをクリックするたびにスクリーンショットが自動的に取得されます。
    - **When recording Bot Tasks auto-capture screenshots of (ボットタスクのレコーディング時に自動的にキャプチャするスクリーンショット)**​:
        
        RPA Recorder がスクリーンショットを取得する場合の領域を選択します。使用可能なオプションは、​**\[Active application only (アクティブなアプリケーションのみ)\]**​ と ​**\[全画面\]**​ です。
- **Merge keystrokes (キーストロークをマージ)**​
    
    レコーディング中にキーボードから入力されたキーストロークを、入力されたタイムスタンプに基づいて、意味のある単語や文章として連結します。数値は、2 ～ 10 秒の秒数を指定します。
- **Verbosity level (冗長レベル)**​
    
    ドキュメントに詳細なプロセス情報を表示するかどうかを指定します。​**\[低\]**​ を選択すると、ドキュメントに情報は表示されません。

### [](#hotkeys)Hotkeys (ホットキー)

このセクションには、使用できるホットキーの情報と説明が表示されます。ホットキーはカスタマイズできません。

ホットキー機能は、​**\[Activate usage of hot keys (ホットキーの使用をアクティブ化)\]**​ ボックスをオンまたはオフにすることで有効化または無効化できます。アクティブ化すると、ホットキーで対応するアクションが呼び出されます。無効化すると、ホットキーでレコーダーを制御することはできず、レコーディング中にホットキーを押した場合は通常のキーストロークとしてレコーディングされます。

ホットキーはデフォルトでアクティブ化されています。

![ホットキーの設定ウィンドウ](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/hotkeys.png)

### [](#log-files)ログファイル

このセクションでは、RPA Recorder のログファイルとログディレクトリにアクセスできます。

最新のログファイルを開くには、​**\[Open Log File (ログファイルを開く)\]**​ をクリックします。ローカルコンピューターのすべての RPA Recorder ログが含まれるフォルダーを開くには、​**\[Open Log Directory (ログディレクトリを開く)\]**​ をクリックします。

![「Log Files (ログファイル)」 メニュー](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/log-files.png)

## [](#バージョン情報)バージョン情報

\[About (バージョン情報)\] 画面には、RPA Recorder に関する一般情報が表示されます。

- Version number (バージョン番号)
- Copyright information (著作権情報)

## [](#関連情報)関連情報

- [Process Recording Editor](https://docs.mulesoft.com/jp/rpa-recorder/6.2/process-rec-editor)
- [ドキュメント](https://docs.mulesoft.com/jp/rpa-recorder/6.2/documents)
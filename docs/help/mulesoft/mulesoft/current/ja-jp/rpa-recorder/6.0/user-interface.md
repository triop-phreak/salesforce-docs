---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 556d3c722a58a6cf14c31fecf63da293a9cfa96c6db65ed14a85b5438042bd1c
title: ユーザーインターフェース
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-recorder/6.0/user-interface.md
canonical_url: https://docs.mulesoft.com/jp/rpa-recorder/6.0/user-interface
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8478e63f27849717f28bcdfad909bc0140c4c6e8e2e1a4f3d45c10d94663b906
description: MuleSoft Documentation Site
products:
  - RPA Recorder
release: "6.0"
latest: false
---
# ユーザーインターフェース

RPA Recorder UI のすべてのセクションと要素を以下に説明します。

## [](#ホーム)ホーム

\[Home (ホーム)\] セクションには、RPA Recorder のメインコントロールがあります。RPA Recorder を RPA Manager から起動した場合は、既存の BPMN も表示されます。

![RPA Recorder のホーム画面](/mulesoft/current/ja-jp/rpa-recorder/6.0/_images/rpa-recorder-home.png)

## [](#レコーディング)レコーディング

RPA Recorder でプロセスをレコーディングしている間は次の機能を使用できます。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/rpa-recorder/6.0/_images/start-recording-icon.png" alt="Start Recording (レコーディングを開始) アイコン" width="20%" height="20%"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Start Recording (レコーディングを開始)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">新しいレコーディングセッションを開始します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>F8</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/rpa-recorder/6.0/_images/pause-recording-icon.png" alt="Pause Recording (レコーディングを一時停止) アイコン" width="20%" height="20%"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Pause Recording (レコーディングを一時停止)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">現在のレコーディングセッションを一時停止します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>F8</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/rpa-recorder/6.0/_images/finish-recording-icon.png" alt="Start Recording (レコーディングを開始) アイコン" width="20%" height="20%"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Finish Recording Session (レコーディングセッションを終了)。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">現在のレコーディングセッションを終了して、​<a href="https://docs.mulesoft.com/jp/rpa-recorder/6.0/documents" class="xref page">ドキュメント</a>の生成をトリガーします。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"> — </p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/rpa-recorder/6.0/_images/take-screenshot-icon.png" alt="Take Screenshot (スクリーンショットを取得) アイコン" width="20%" height="20%"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Take Screenshot (スクリーンショットを取得)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#Define Screenshot (スクリーンショットを定義)">[Define Screenshot (スクリーンショットを定義)]</a>​ ダイアログを開きます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>F9</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/rpa-recorder/6.0/_images/add-variable-icon.png" alt="Add Variable (変数を追加) アイコン" width="20%" height="20%"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Add Variable (変数を追加)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#Add Variable (変数を追加)">[Add Variable (変数を追加)]</a>​ ダイアログを開きます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>F10</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/rpa-recorder/6.0/_images/add-comment-icon.png" alt="Add Comment (コメントを追加) アイコン" width="20%" height="20%"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Add Comment (コメントを追加)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#Add Comment (コメントを追加)">[Add Comment (コメントを追加)]</a>​ ダイアログを開きます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>F11</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/rpa-recorder/6.0/_images/add-activity-icon.png" alt="Add Activity (アクティビティを追加) アイコン" width="20%" height="20%"></span></p></td>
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
    ![「Define Screenshot (スクリーンショットを定義)」 ウィンドウ](/mulesoft/current/ja-jp/rpa-recorder/6.0/_images/define-screenshot-window.png)
2. ドロップダウンメニューからフリーズ遅延 (秒) または遅延なしを選択します。  
    ![フリーズ遅延の選択](/mulesoft/current/ja-jp/rpa-recorder/6.0/_images/select-freeze-delay.png)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">どのスクリーンショット方法を選択しても、タイマー遅延メカニズムが有効になります。</td></tr></tbody></table>

## [](#変数を追加する)変数を追加する

レコーディング中に ​`F10`​ を押すと、レコーディングドキュメントの一部として変数情報を追加できます。RPA Builder でプロセスの自動化を実装する場合に便利です。

![「Add Variable (変数を追加)」 ウィンドウ](/mulesoft/current/ja-jp/rpa-recorder/6.0/_images/add-variable-window.png)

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

![「Add Comment (コメントを追加)」 ウィンドウ](/mulesoft/current/ja-jp/rpa-recorder/6.0/_images/add-comment.png)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">コメントを追加する前に、レコーディングを一時停止してください。レコーディングの実行中に [Add Comment (コメントを追加)] ウィンドウを開くと、レコーディングは自動的に一時停止します。</td></tr></tbody></table>

## [](#アクティビティを追加する)アクティビティを追加する

BPMN レコーディングの一部としてアクティビティを追加できます。アクティビティの名前を入力して、種別を選択します。

![「Add Activity (アクティビティを追加)」 ウィンドウ](/mulesoft/current/ja-jp/rpa-recorder/6.0/_images/add-activity.png)

追加できるアクティビティ種別は次のとおりです。

- Web タスク
- ボットタスク
- ユーザータスク

Web Task を作成する場合は、最後に閉じた Web タスクのセッションの使用を続行するように選択できます。

ユーザータスクの場合は、RPA Recorder はドキュメントを保存しません。そのため、説明を入力する必要があります。

レコーディングを続行するには、ボットタスクを追加します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">アクティビティを追加するか、またはアクティビティの作成モードを変更する前に、レコーディングを一時停止してください。レコーディングの実行中にそれぞれのホットキーを使用してポップアップを開くと、レコーディングは自動的に一時停止します。</td></tr></tbody></table>

## [](#rpa-recorder-の設定)RPA Recorder の設定

RPA Recorder の動作環境を設定することができます。

設定セクションは 2 つの部分に分かれています。

- [Settings (設定)](#settings-設定)
- [Hotkeys (ホットキー)](#hotkeys-ホットキー)

### [](#settings-設定)Settings (設定)

次の項目で RPA Recorder を設定します。

- **Directory (ディレクトリ)**​: ドキュメント (BPMN、PDF、XES) とアプリケーションログを保存するローカルフォルダーを指定します。
- **Create Process Documentation (PDF) (プロセスドキュメント (PDF) の作成)**​: オンにすると、レコーディングセッションの停止後にプロセスドキュメントファイルが PDF として保存されます。
- **Create Process Mining files (XES) (プロセスマイニングファイル (XES) の作成)**​: オンにすると、レコーディングセッションの停止後に XES プロセスファイルが作成されます。
- **Generate debug file with a list of raw recorded events (レコーディングされた未加工のイベントリストでデバッグファイルを生成)**​: オンにすると、レコーディングセッションの停止後にデバッグファイルが作成されます。
- **Take screenshot with every mouse click (マウスクリックごとにスクリーンショットを取得)**​: オンにすると、マウスをクリックするたびにスクリーンショットが自動的に取得されます。
    
    - **Area around the mouse click (マウスクリックの領域)**​: マウスをクリックしたときにトリミングされて取得されるスクリーンショットの領域を画面解像度に対するパーセント値で指定します。  
        トリミングされる領域のパーセント値は、画面解像度の 20 ～ 50% で指定します。
    - **Full screen (画面全体)**​: マシンに接続されているすべての画面のスクリーンショットが取得されます。
    - **Mouse click screenshot quality (マウスクリックのスクリーンショット品質)**​: マウスをクリックするたびに取得されるスクリーンショットの品質を指定します。
        
        - Compressed JPEG format (圧縮 JPEG 形式)
        - Loss-free PNG format (ロスレス PNG 形式)
- **Merge keystrokes (キーストロークをマージ)**​: レコーディング中にキーボードから入力されたキーストロークを、入力されたタイムスタンプに基づいて、意味のある単語や文章として連結します。  
    \[Number (数値)\] には、2 ～ 10 秒の秒数を指定します。
- **Verbosity level (冗長レベル)**​: ドキュメントに表示するプロセス情報の詳細レベルを指定します。​**\[Low (低)\]**​ を選択すると、ドキュメントに情報は表示されません。

### [](#hotkeys-ホットキー)Hotkeys (ホットキー)

このセクションには、使用できるホットキーの情報と説明が表示されます。ホットキーはカスタマイズできません。

![hotkeys](/mulesoft/current/ja-jp/rpa-recorder/6.0/_images/hotkeys.png)

## [](#バージョン情報)バージョン情報

\[About (バージョン情報)\] 画面には、RPA Recorder に関する一般情報が表示されます。

- Version number (バージョン番号)
- Copyright information (著作権情報)

## [](#関連情報)関連情報

- [ドキュメント](https://docs.mulesoft.com/jp/rpa-recorder/6.0/documents)
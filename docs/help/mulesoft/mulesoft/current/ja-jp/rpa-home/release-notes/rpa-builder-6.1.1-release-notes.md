---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ba7d0c60d452939529bdd14bfdc45bd1c7586d7422066356ae52bbf40c2675e4
title: RPA Builder 6.1.1 リリースノート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/release-notes/rpa-builder-6.1.1-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/release-notes/rpa-builder-6.1.1-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 062613d142398e6f614536c251c55cf48c492a06d5a6a945a2f8414b2cb8fc67
description: MuleSoft Documentation Site
products:
  - RPA
  - Release Notes
latest: true
---
# RPA Builder 6.1.1 リリースノート

RPA Builder とは、プロセスのアクションステップを指定することで自動化をビルドできるオンプレミスアプリケーションです。

## [](#2023-年-1-月-20-日)2023 年 1 月 20 日

## [](#新機能)新機能

- 新しい Mail Session (Outlook with OAuth) アクションステップでは、MS Outlook を使用してメールサーバーへの接続を確立し、OAuth を使用して認証することで、メール操作 (メールの読み取り、送信、変更など) を実行できます。
- 新しい Credentials for OAuth アクションステップでは、実行時に OAuth ログイン情報を生成できます。また、このアクションステップは、ワークフローの他のアクションステップ内で再利用できます。
- Combine String アクションステップで 20 個のサブ文字列をインバウンド変数として使用できるようになりました。
- Tables with AWS および Key values with AWS アクションステップの JSON 出力に ​`[Confidence (信頼性)]`​ 属性が含まれるようになりました。
- Generate and Modify Date and Time アクションステップでは、日付を簡単に比較できる次の 3 つの新しい変数が出力されます。
    
    - **Elapsed days (経過日数)**​: 01/01/01 の 00:00 から定義された日付の 00:00 までの経過日数が含まれます。結果は、日単位になります。
    - **Elapsed hours (経過時間)**​: 01/01/01 の 00:00 から定義された日時までの経過時間が含まれます (X 時間:00 分)。結果は、日および時間単位になります。
    - **Elapsed minutes (経過分数)**​: 01/01/01 の 00:00 から定義された日時までの経過分数が含まれます (X 時間:XX 分)。結果は、日、時間、分単位になります。
- 新しい OAuth ログイン情報アクティビティパラメーターでは、プロセスの複数のアクティビティで OAuth ログイン情報を処理できます。
- メニューバーの ​**\[Tools (ツール)\]**​ > ​**\[Generate OAuth Refresh Token (OAuth 更新トークンを生成)\]**​ を使用して OAuth トークンを生成できるようになりました。
- 明確化のために、\[Settings (設定)\] の ​**\[Use All Users as project home location (プロジェクトホームの場所として All Users を使用)\]**​ オプションで ​**\[Save Projects and Settings in All Users Folder (All Users フォルダーにプロジェクトと設定を保存)\]**​ が読み取られるようになりました。
- 報告されていたセキュリティの脆弱性が修正されました。

## [](#互換性)互換性

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アプリケーション</th>
<th class="tableblock halign-left valign-top">バージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Recorder</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">6.0.0 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Bot</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.0 以降</p></td>
</tr>
</tbody>
</table>

## [](#修正された問題)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 83.3333%;">
<col style="width: 16.6667%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[Process Run (プロセス実行)] 通知ウィンドウが適切な画面位置に表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11507122</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Excel Session の読み取りやネストされた Excel Session の書き込みを行うときに Excel Session アクションステップでデータの書き込みに失敗しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11643883</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[Export from Activity Library (アクティビティライブラリからエクスポート)] ダイアログで ​<strong>[Workflow Name (ワークフロー名)]</strong>​ と ​<strong>[Description (説明)]</strong>​ の値が正しく表示されるようになり、ワークフローをエクスポートする前に編集できるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11468915</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アクティビティパラメーターウィザードに、ドキュメントにリンクされているヘルプボタン (​<strong>?</strong>​) が表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11515249</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Web セッション ID を共有する複数のトランザクションを使用する場合に、Web Session (MS Edge) アクションステップに不適切な警告メッセージが表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11623542</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Message Box アクションステップウィザードで、​<strong>[Title (タイトル)]</strong>​ および ​<strong>[Text (テキスト)]</strong>​ 項目の値が空でないことが検証されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11864908</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AWS Textract を使用する Document Processing アクションステップの JSON 出力に、ドキュメントで処理された順序でテキストエントリが含まれるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11983243</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Read text in selected area (選択した領域のテキストを読み取り)]</strong>​ が選択されていて、無効な領域が定義されている場合に、Read PDF File アクションステップにエラーメッセージが表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11769277</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Keystrokes to Web Element アクションステップで ​<strong>[Input Text (入力テキスト)]</strong>​ に long 型の値が指定されても、ワークフローの実行に失敗しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11395408</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[General Settings (一般設定)] で ​<strong>[Use All Users as project home location (プロジェクトホームの場所として All Users を使用)]</strong>​ オプションが選択されている状態で複数のユーザーが同じプロセスを実行しようとしても RPA Builder でエラーが表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11789843</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>AppData</code>​ フォルダー内の ​<code>user.config</code>​ ファイルが破損していても、RPA Builder の開始が失敗しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11766449</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスにアクティビティライブラリにリンクされているアクティビティがある場合、ユーザーは異なる組織のプロセスをインポートできなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12065550</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com/s/)
- [MuleSoft サービス](https://www.mulesoft.com/support-and-services)
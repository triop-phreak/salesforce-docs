---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 738fbf7041389f11d22ef93b540fa2ddf3b20c107a163d25ac4e2bd6c5834fea
title: RPA Builder 6.2.0 リリースノート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/release-notes/rpa-builder-6.2.0-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/release-notes/rpa-builder-6.2.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2dde3abbe7045461c68cd426b567bcecc163f13c7f9f9dc7a3ba72f548323fff
description: MuleSoft Documentation Site
products:
  - RPA
  - Release Notes
latest: true
---
# RPA Builder 6.2.0 リリースノート

RPA Builder とは、プロセスのアクションステップを指定することで自動化をビルドできるオンプレミスアプリケーションです。

新機能、機能強化、バグ修正をすべて利用するには、必ず各 RPA アプリケーションの最新バージョンを使用してください。

## [](#2023-年-3-月-29-日)2023 年 3 月 29 日

## [](#新機能)新機能

- RPA Builder で、ブラウザーバージョンが検出され、一致する Web ドライバーが自動的に使用されるようになりました。
- \[Validation Result (検証結果)\] ウィンドウが改善されました。
- String Operations アクションステップの文字列操作が増えました。
- 認証方法を提供するために、REST Call アクションステップに ​**\[Authorization (認証)\]**​ タブが追加されました。
- Web Session (MS Edge) アクションステップに、Web Session (Chrome) アクションステップのプロパティが含まれるようになりました。
- 新しいアクションステップ Queries with AWS が追加されました。
- 新しいアクションステップ Write bot message が追加されました。
- 新しいアクションステップ Stopwatch Collection が追加されました。
- 新しいアクションステップ Checkpoint Collection が追加されました。
- Web レコーディングプロセスが改善され、レコーディングから Select Web Element、Confirm Alert Box、Get Web Element Text、Submit Form の各アクションステップがキャプチャされるようになりました。
- \[System parameters (システムパラメーター)\] ウィンドウから古い画面解像度チェックが削除されました。
- RPA Builder で、「Camunda Engine is not reachable.Please start the 'Tomcat\_Mulesoft\_​RPA\_B​uilder' windows service. (Camunda Engine にアクセスできません。「Tomcat\_Mulesoft\_RPA\_Builder」Windows サービスを開始してください。)」エラーメッセージが表示されなくなりました。
- Tomcat の連動関係をバージョン 9.0.73 にアップグレードしました。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">6.2.0 以降</p></td>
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
<p>アクティビティライブラリのタブがアクティビティライブラリエクスプローラーに表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11554928</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AI OCR (ファイルベースおよび画面ベース) ウィザードのキャプションが正しくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12537107</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アクティビティワークフロー ​<code>stc_trace.txt</code>​ ログファイルに誤ったアプリケーション名およびバージョンが表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12555299</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mail Session アクションステップで、[Error Handling (エラー処理)] 内の Managed ブロックが正常に機能するようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12591658</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mail Session (Outlook with OAuth) アクションステップの OAuth ウィザードの ​<strong>[テスト]</strong>​ ボタンで、​<strong>[Use custom settings (カスタム設定を使用)]</strong>​ をオンにした場合に変数が固定されていることが表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12724916</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>複数回認証を試みたときに [Tools (ツール)] 内の OAuthToken Creator にエラーが表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12744950</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ブラウザーウィザードでスクリーンショットを撮ってもメモリリークが発生しないようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11879490</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>DoAction</strong>​、​<strong>OnError</strong>​、​<strong>DoAlways</strong>​ の説明がワークベンチに表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12598769</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>BPMN ダイアグラムが空の場合、BPMN エディターにエラーが表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12635247</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>テスト実行の失敗後に ​<strong>[Run Process (プロセスを実行)]</strong>​ ボタンが適切に機能するようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12657543</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エクスプローラーのワークフローの場所からワークフローを開こうとしたときに、RPA Builder で誤ったエラーメッセージが表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12442457</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>URL が長すぎても、RPA Bot で Website Load Time アクションステップの実行に失敗しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11515294</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>複数のウィザードのキャプション、ウィザードのツールチップ、アクションステップのツールチップが更新されました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12542471</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>.png</code>​ ファイルが含まれるアクションステップを開いても、RPA Builder がクラッシュしなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12730588</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>REST Call アクションステップの自動生成されるヘッダーがウィザードで適切に更新されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12734325</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Credentials アクションステップに誤った AWS ログイン情報のヒントが表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12745009</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>マップされた変数がある場合、Rest Call アクションステップウィザードの ​<strong>[テスト]</strong>​ ボタンが機能しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12738402</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>空の App Session をキャプチャするときに、RPA Builder にエラーメッセージが表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12745092</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com/s/)
- [MuleSoft サービス](https://www.mulesoft.com/support-and-services)
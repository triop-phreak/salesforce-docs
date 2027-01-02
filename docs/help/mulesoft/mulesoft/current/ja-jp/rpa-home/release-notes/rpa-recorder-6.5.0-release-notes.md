---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4638d4c5d07337bd43c8c6847cb1ff60bd5d44b7749586ccb8653aac5e295c29
title: RPA Recorder 6.5.0 リリースノート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/release-notes/rpa-recorder-6.5.0-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/release-notes/rpa-recorder-6.5.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ee6aa97ddbb3eb782848a5832cf1c44a7c0f5438ba2970d7771cad5517e42ea6
description: MuleSoft Documentation Site
products:
  - RPA
  - Release Notes
latest: true
---
# RPA Recorder 6.5.0 リリースノート

RPA Recorder を使用して、自動化のビジネスプロセスをレコーディングできます。

新機能、機能強化、バグ修正をすべて利用するには、必ず各 RPA アプリケーションの最新バージョンを使用してください。

## [](#20231128)2023/11/28

## [](#新機能)新機能

- **\[Retake (リテーク)\]**​ オプションがドロップダウンにボタンとして表示されるようになりました。​**\[Retake (リテーク)\]**​ オプションを使用すると、画像ベースのマウスクリックをキャプチャする際の画面のフリーズを遅延させることができます。これにより、折りたたみ可能なメニューや非表示の要素を画面キャプチャによるフリーズの前に準備できます。遅延中は、ユーザーとマウスのアクションはレコーディングされません。
- 画像ベースのマウスクリックのツールバーから、最初の画面フリーズの遅延を直接設定できるようになりました。
- Web タスクのレコーディング時には、選択した領域に赤い境界線が表示されるようになりました。
- RPA Recorder のインストール時に、常に ​`RPARecorder`​ サブフォルダーが生成されるようになりました。
- RPA Recorder がデフォルトで TLSv1.3 を使用するようになり、すべての API 要求で HTTP が無効になりました。
- Notepad++ でレコーディングする場合、RPA Recording Editor の \[Documentation (ドキュメント)\] セクションでは、長いウィンドウタイトルと名前属性が切り捨てられるようになりました。
- \[Settings UI (設定 UI)\] パネルと \[Log files (ログファイル)\] パネル、そして \[Manual Activity (手動アクティビティ)\] ダイアログと \[Comment (コメント)\] ダイアログが更新されました。

## [](#その他の重要な変更)その他の重要な変更

- Web タスクで画像ベースのマウスクリックをレコーディングしている間は、属性選択パネルが無効になり、展開したり折りたたんだりすることができなくなりました。画像ベースのマウスクリックのレコーディングが終了すると、パネルを開くことができるようになります。
- Web タスクまたはボットタスクの画像ベースのマウスクリックのレコーディングが完了すると、レコーディングが再開されたことを示すメッセージが表示されるようになりました。
- Web タスクで画像ベースのマウスクリックをレコーディングしている間は、ブラウザーウィンドウを最小化できなくなり、ブラウザーウィンドウのアドレスバーとボタンが無効化されるようになりました。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Builder</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">6.4.0 以降</p></td>
</tr>
</tbody>
</table>

## [](#修正された問題)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>[Scaling Warning (スケーリング警告)] ダイアログをキャンセルした後、画像ベースのマウスクリックを再起動しても、複数のツールバーが表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13941631</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>画像ベースのマウスクリックをキャプチャしているときに Web タスクでキャプチャ領域を選択しても、​<code>「Selected area cannot be null (選択領域は NULL にできません)」</code>​のエラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13966122</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[Display Settings Warning (ディスプレイ設定の警告)] ダイアログを閉じても、​<code>「Screen capture is null (画面キャプチャが NULL です)」</code>​のエラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13980627</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Web タスクのレコーディング中に画像ベースのマウスクリックをキャプチャすると、ドロップダウンのメニュー項目のクリックがレコーディングされるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14043830</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Web タスクのレコーディング中に画像ベースのマウスクリックをキャプチャしているときに、ドロップダウンメニューを選択するとブラウザーウィンドウが適切にフリーズするようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14036847</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>画像ベースのマウスクリックをキャプチャするときに、画像のキャプチャステップで ​<em>Alt+F4</em>​ を押してもエラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14025390</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>画像ベースのマウスクリックをキャプチャするときに、経過時間が指定された遅延時間と一致するようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14007202</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>画像ベースのマウスクリックをキャプチャするときに、スケーリングの変更が認識されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13778082</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Recorder で、幅または高さの値が整数ではない場合でも、RPA Manager からの BPMN の読み込みに失敗しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13957382</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ピリオドを 2 つ含む無効な URL の Web ページを開こうとしても、RPA Recorder がクラッシュすることがなくなりました。その代わりに、​<code>「Page is not available (ページが利用できません)」</code>​というエラーメッセージが表示されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13990958</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ボットタスクでマウスフロート表示イベントをレコーディングすると、アクティブウィンドウがレコーディングされるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12752823</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ボットタスクでレコーディングされた BPMN を Notepad++ で開くと、HTML が適切にエスケープされ、レコーディングされたイベントのみがドキュメント化されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14292760</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>BPMN のダウンロードに失敗したときにエラーメッセージが表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14128004</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>BPMN のアップロードに失敗したときに表示されるエラーメッセージの内容を改善しました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12708752</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Recorder のメインウィンドウでアクティビティ名を検索する際に、BPMN が正しく配置されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14160638</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Recorder のメインウィンドウで BPMN を検索すると、BPMN が正常に読み込まれるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14283085</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Web タスクのレコーディング中にキャッシュを正しくクリアできるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14258875</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Web タスクのレコーディング中にブラウザーを前後に移動すると、​<code>「ページが利用できません」</code>​というエラーが表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12481508</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com/s/)
- [MuleSoft サービス](https://www.mulesoft.com/support-and-services)
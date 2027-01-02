---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: be946d8a4b55f61e758d96d36720d0b0e211cac6f061c3b6d461bb1538d82e25
title: RPA Recorder 6.4.0 リリースノート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/release-notes/rpa-recorder-6.4.0-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/release-notes/rpa-recorder-6.4.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5b45dc1082b11f408577e1e30a67cbe4bf072422b017c2149222dfe52b3953e6
description: MuleSoft Documentation Site
products:
  - RPA
  - Release Notes
latest: true
---
# RPA Recorder 6.4.0 リリースノート

RPA Recorder を使用して、自動化のビジネスプロセスをレコーディングできます。

新機能、機能強化、バグ修正をすべて利用するには、必ず各 RPA アプリケーションの最新バージョンを使用してください。

## [](#20230731)2023/07/31

## [](#新機能)新機能

- 画像ベースのマウスクリックを使用して、以前は適切にレコーディングできなかった UI 要素のマウスクリックをレコーディングできるようになりました。
- Web レコーディング中の日本語キーボード入力が完全にサポートされるようになりました。

## [](#非推奨)非推奨

RPA Recorder の \[Settings (設定)\] セクションから次の設定が削除されました。

- **Merge keystrokes (キーストロークをマージ)**
- **Verbosity level (冗長レベル)**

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
<p>Bot タスクのレコーディング中にファイルエクスプローラーウィンドウの検索ボックスを選択しても、RPA Recorder がクラッシュしなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13738438</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PDF ファイルで日本語文字が正しく表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13716617</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>マルチモニターを使用している場合に、IAM ログインウィンドウが画面からはみ出さなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13731442</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>トグル状態の UI 要素をクリックしてもエラーが返されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13658587</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com/s/)
- [MuleSoft サービス](https://www.mulesoft.com/support-and-services)
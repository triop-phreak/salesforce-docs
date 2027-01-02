---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0d98fa136f78d10f2889dc46556880321ba8496048139620931c1722bbd17d36
title: RPA Recorder 6.2.0 リリースノート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/release-notes/rpa-recorder-6.2.0-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/release-notes/rpa-recorder-6.2.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2c142cf15f41caa6f88defa2b324944e3e219011095983a6b3772c07df18efa1
description: MuleSoft Documentation Site
products:
  - RPA
  - Release Notes
latest: true
---
# RPA Recorder 6.2.0 リリースノート

RPA Recorder を使用して、自動化のビジネスプロセスをレコーディングできます。

新機能、機能強化、バグ修正をすべて利用するには、必ず各 RPA アプリケーションの最新バージョンを使用してください。

## [](#2023-年-3-月-29-日)2023 年 3 月 29 日

## [](#新機能)新機能

- .NET Framework の必要な最小バージョンが 4.8 になりました。
- Web Automation のレコーディングのパフォーマンスが改善されました。
- スクリーンショット取得のパフォーマンスが改善されました。
- スクリーンショット構成設定が改善されました。
- タスクマネージャーの RPA Recorder と Web Browser のサブプロセスの表示が改善されました。
- 複数のサードパーティおよび内部のライブラリが RPA Recorder 用に更新されました。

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
<p>サイトにアクセスできない場合、またはサイトが存在しない場合に、Web レコーディングブラウザーで「Page not available (ページがありません)」メッセージが適切に表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12353515</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>複数のスクリーンを使用しているときに縮小されたメインウィンドウが消えなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11974398</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ウィンドウのサイズを変更したときに、RPA Recording Editor の ​<strong>[自動化]</strong>​ セクションと ​<strong>[ドキュメント]</strong>​ セクションでコンテンツが正しく拡大縮小されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11335632</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Recorder で、マルチフレームページでレコーディングされた要素の XPath が適切に生成されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12359410</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com/s/)
- [MuleSoft サービス](https://www.mulesoft.com/support-and-services)
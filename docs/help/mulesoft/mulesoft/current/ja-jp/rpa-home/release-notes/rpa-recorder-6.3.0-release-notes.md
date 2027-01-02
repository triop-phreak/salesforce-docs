---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ed79cd39dcdf5a722acf415279b89dd82db46fda4bf6c7d9344461e5e72a1a1b
title: RPA Recorder 6.3.0 リリースノート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/release-notes/rpa-recorder-6.3.0-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/release-notes/rpa-recorder-6.3.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f80cc270595d2e507396d0a8451dc65af4cb2779ce831ecd8cd7812ad104105b
description: MuleSoft Documentation Site
products:
  - RPA
  - Release Notes
latest: true
---
# RPA Recorder 6.3.0 リリースノート

RPA Recorder を使用して、自動化のビジネスプロセスをレコーディングできます。

新機能、機能強化、バグ修正をすべて利用するには、必ず各 RPA アプリケーションの最新バージョンを使用してください。

## [](#20230703)2023/07/03

## [](#新機能)新機能

- Anypoint Identity Access Management (IAM) がサポートされるようになりました。
    
    組織が Anypoint Platform に移行されている場合は、RPA Manager から RPA Recorder を起動する際に、Anypoint のログイン情報を使用して RPA Recorder にログインしてください。
- Web 要素を選択する際に、クリック可能な領域が青い強調表示ではなく青い境界線で識別されるようになりました。
- プロセスのブロック、アプリケーションのスタッタリング、例外を削減することで、UI 自動化のパフォーマンスが向上しました。
- **\[Add Variable (変数を追加)\]**​ 機能が削除されました。
- Web とアプリケーションのレコーディングでマウスクリックイベントの表示色が統一されました。
- Web とアプリケーションのレコーディングで F2 マウスフロート表示イベントの表示が統一されました。
- **\[Save As (別名で保存)\]**​ ダイアログが簡素化されました。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">6.3.0 以降</p></td>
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
<p>Alt + F4 キーを押して ​<strong>[Add Activity (アクティビティを追加)]</strong>​ ダイアログを閉じたときや RPA Recorder が全画面のスクリーンショットを PNG 形式で保存したときに、パフォーマンスの問題が発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12725367</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CData タグを連結しても、BPMN の XML でエラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12975415</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ボットタスクでウィンドウタイトルが正しく表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13098224</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ボットタスクの起動後に Windows キーを押しても、RPA Recorder が正しく応答するようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12701793</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Recorder は、デフォルトで 70%に圧縮された JPG スクリーンショットファイルを保存するようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13203517</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Recorder ウィンドウの BPMN ビューアーがナビゲーションペインに重ならなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13538670</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com/s/)
- [MuleSoft サービス](https://www.mulesoft.com/support-and-services)
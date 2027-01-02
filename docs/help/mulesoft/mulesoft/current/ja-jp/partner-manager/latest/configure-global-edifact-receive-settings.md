---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dd5180ef204a3d63b5afc4a274396baf7b785dab7839fd3a121deef041eebc20
title: グローバル EDIFACT 受信設定の定義
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/configure-global-edifact-receive-settings.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/configure-global-edifact-receive-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 377fe5dea335b3e60d325a873c0c7112035a43c5c8c02d11d591d066ed3829da
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# グローバル EDIFACT 受信設定の定義

パートナーから受信した EDIFACT メッセージに UNA セグメントが含まれていない場合、Partner Manager では ​**\[Global EDIFACT settings: Receive from partners (グローバル EDIFACT 設定: パートナーから受信)\]**​ ウィンドウで指定された区切り文字を使用して受信した EDIFACT ペイロードを解析します。次の設定はホスト組織のプロファイルで定義します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">設定</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Data element separator (データ要素区切り文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Data element separator character (データ要素の区切り文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">+</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Component separator (コンポーネントの区切り文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Component element separator character (コンポーネント要素の区切り文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">:</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Repetition separator (反復の区切り文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Repetition separator character (反復の区切り文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">*</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Segment terminator (セグメント終端文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Segment terminator character (セグメントの終端文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">'</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Release character (リリース文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Release character (リリース文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">?</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

[ホストプロファイルの設定と管理](https://docs.mulesoft.com/jp/partner-manager/latest/configure-host)
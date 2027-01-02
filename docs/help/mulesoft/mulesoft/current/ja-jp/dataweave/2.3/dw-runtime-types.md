---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a5b923b6c989042fa9353b68308acbe0dbceb60cf84f3267e86c5cbe75597f07
title: Runtime 型 (dw::Runtime)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-runtime-types.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-runtime-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e21b3ac9ee9d9410a0d5d813bfe226611d344c9f022c0f0430902de1d01d6a76
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# Runtime 型 (dw::Runtime)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">定義</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TryResult</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type TryResult = { success: Boolean, result?: T, error?: { kind: String, message: String, stack?: Array&lt;String&gt;, location?: String } }</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オブジェクトと結果またはエラーメッセージ。​<code>success</code>​ が ​<code>false</code>​ の場合は、​<code>error</code>​ が含まれます。​<code>true</code>​ の場合は ​<code>result</code>​ が含まれます。</p></td>
</tr>
</tbody>
</table>
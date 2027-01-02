---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8de05657a22fba60a3bd4d917d93ade8ece334c09709b9d26135465116168cf0
title: Multipart 型 (dw::module::Multipart)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-multipart-types.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-multipart-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 60b63b0b761316190a1414c8ac3ee627a855ff41df74cbe703a2d94561604cea
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# Multipart 型 (dw::module::Multipart)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Multipart</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Multipart = { preamble?: String, parts: { _?: MultipartPart } }</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>MultiPart</code>​ 型: 完全な ​<code>Multipart</code>​ 形式のデータ構造。出力例は、マルチパート ​<code>form</code>​ 関数の <a href="https://docs.mulesoft.com/mule-runtime/4.3/dw-multipart-functions-form">ドキュメント</a>​を参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MultipartPart</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type MultipartPart = { headers?: { "Content-Disposition"?: { name: String, filename?: String }, "Content-Type"?: String }, content: Any }</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>MultipartPart</code>​ 型: <code>MultiPart</code>​ 形式内のパートのデータ構造。
出力例は、マルチパート ​<code>field</code>​ 関数の <a href="https://docs.mulesoft.com/mule-runtime/4.3/dw-multipart-functions-field">ドキュメント</a>​を参照してください。</p></td>
</tr>
</tbody>
</table>
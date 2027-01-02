---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 708be1acb7072d1155b7379bf3883b833e59bc3dec56ed7aad78c6c7ee34a355
title: Multipart 型 (dw::module::Multipart)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-multipart-types.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-multipart-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 12b9a3bc882a5e26c99d9fe60ec7b615264e3e08d0085e92520925139d6eb232
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# Multipart 型 (dw::module::Multipart)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 16.6666%;">
<col style="width: 33.3333%;">
<col style="width: 50.0001%;">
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>type Multipart = { preamble?: String, parts: { _?: MultipartPart } }</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>MultiPart</code>​ 型: 完全な ​<code>Multipart</code>​ 形式のデータ構造。出力例は、マルチパート ​<code>form</code>​ 関数の <a href="https://docs.mulesoft.com/dataweave/latest/dw-multipart-functions-form">ドキュメント</a>​を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MultipartPart</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>type MultipartPart = { headers?: { "Content-Disposition"?: { name: String, filename?: String }, "Content-Type"?: String }, content: Any }</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>MultipartPart</code>​ 型: <code>MultiPart</code>​ 形式内のパートのデータ構造。
出力例は、マルチパート ​<code>field</code>​ 関数の <a href="https://docs.mulesoft.com/dataweave/latest/dw-multipart-functions-field">ドキュメント</a>​を参照してください。</p>
</div></div></td>
</tr>
</tbody>
</table>
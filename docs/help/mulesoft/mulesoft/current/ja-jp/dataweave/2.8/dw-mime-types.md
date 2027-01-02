---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4a10b4e9ed714ff8a7fc7c184216f17e93fd7136763e54669972ec46a1fc1774
title: Mime タイプ (dw::module::Mime)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-mime-types.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-mime-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6973be13996897b32030cf32d21b95f357018b806bab2140055a2096d35226f3
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# Mime タイプ (dw::module::Mime)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">MimeType</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type MimeType = { "type": String, subtype: String, parameters: MimeTypeParameter }</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MIME タイプを表す DataWeave 型。
次の項目がサポートされています。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>type (型)</code>​: 「ビデオ」や「テキスト」など、データ型がどの汎用カテゴリに該当するかを表します。</p>
</li>
<li>
<p><code>subtype (サブタイプ)</code>​: MIME タイプで表される指定された型のデータの正確な種類を識別します。</p>
</li>
<li>
<p><code>parameters (パラメーター)</code>​: MIME タイプに添付されるパラメーター。</p>
</li>
</ul>
</div>
<div class="paragraph">
<p><em>DataWeave バージョン 2.7.0 で導入されました。</em>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MimeTypeError</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type MimeTypeError = { message: String }</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>fromString</code>​ 関数が失敗したときに返すデータの DataWeave 型。
次の項目がサポートされています。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>message</code>​: エラーメッセージ。</p>
</li>
</ul>
</div>
<div class="paragraph">
<p><em>DataWeave バージョン 2.7.0 で導入されました。</em>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MimeTypeParameter</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type MimeTypeParameter = { _?: String }</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MIME タイプパラメーターを表す DataWeave 型。</p>
</div>
<div class="paragraph">
<p><em>DataWeave バージョン 2.7.0 で導入されました。</em>​</p>
</div></div></td>
</tr>
</tbody>
</table>
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1bc4b37aafa8e3a8ded22906e8ee7b9aa2dd68f1b176ead85fa2f2816cd11803
title: Mule 型 (Mule)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-mule-types.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-mule-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bab908b1663cf9b1910056810417ecc92da00404704056769786bfd24c0d64b6
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# Mule 型 (Mule)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Error</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>type Error = { description?: String, detailedDescription?: String, errorType?: ErrorType, childErrors?: Array&lt;Error&gt; }</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エラーを表す複雑型。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>description?: String</code>​ (説明): エラーの簡潔な説明。</p>
</li>
<li>
<p><code>detailedDescription?: String</code>​: エラーの詳細な説明。このメッセージには、Java 例外に固有の情報が含まれる可能性があります。</p>
</li>
<li>
<p><code>errorType?: ErrorType</code>​: エラーの種別を返します。</p>
</li>
<li>
<p><code>childErrors?: Array&lt;Error&gt;</code>​: 子エラーが含まれます (ある場合)。たとえば、
Scatter-Gather ルーターは、そのすべてのルーティングエラーを子として集約し、エラーをスローする場合があります。</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>失敗したすべてのコンポーネントがエラーを集約するとは限らないため、この型では空のコレクションが返される可能性があります。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ErrorType</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>type ErrorType = { identifier?: String, namespace?: String, parentErrorType?: ErrorType }</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule コンポーネントがスローする可能性があるエラーの種別。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>エラー種別には、エンドユーザーが Mule 設定で指定できる ​<code>identifier</code>​ 文字列が含まれます。</p>
</li>
<li>
<p>すべてのエラーが ​<code>namespace</code>​ に属するため、同じ ​<code>identifier</code>​ 文字列を持ち、別の名前空間に属するエラーとの競合が回避されます。</p>
</li>
<li>
<p>エラー種別はより一般的なエラー種別の特殊化である可能性があり、この場合、​<code>parentErrorType</code>​ はより一般的なエラー種別を返します。この種別は、エラーハンドラー内でエラー種別を照合するときに使用されます。このため、エラー処理で一般的なエラー種別を選択した場合、より特殊化されたエラー種別も処理されます。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message (メッセージ)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>type Message = Object {class: "org.mule.runtime.api.message.Message"}</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule メッセージを表す型。</p>
</div></div></td>
</tr>
</tbody>
</table>
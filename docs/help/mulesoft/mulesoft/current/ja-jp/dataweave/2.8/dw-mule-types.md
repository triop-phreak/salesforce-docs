---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 06a462b002e0c8ab79809b98e0d87ce14083b829fcb207708165d98cc99adaec
title: Mule 型 (dw::Mule)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-mule-types.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-mule-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b55ffa61f36cc7f48f219e976f163f9c8ae728e37ada69eb472379d57ac82134
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# Mule 型 (dw::Mule)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Error (エラー)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Error = { description?: String, detailedDescription?: String, errorType?: ErrorType, childErrors?: Array&lt;Error&gt; }</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エラーを表し、次の項目を含む型。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>description</code>​ エラーの簡潔な説明。</p>
</li>
<li>
<p><code>detailedDescription</code>​: エラーの詳細な説明。このメッセージには、Java 例外に固有の情報が含まれる可能性があります。</p>
</li>
<li>
<p><code>errorType</code>​: エラーの種別を返します。</p>
</li>
<li>
<p><code>childErrors</code>​: 子エラーが含まれます (ある場合)。
たとえば、Scatter-Gather ルーターは、そのすべてのルートエラーを子として集約し、エラーをスローする場合があります。
失敗したすべてのコンポーネントがエラーを集約するとは限らないため、この型では空のコレクションが返される可能性があります。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ErrorType</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type ErrorType = { identifier?: String, namespace?: String, parentErrorType?: ErrorType | Null }</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule コンポーネントがスローする可能性があるエラーの種別。</p>
</div>
<div class="paragraph">
<p>エラー種別には、エンドユーザーが Mule 設定で指定できる ​<code>identifier</code>​ 文字列が含まれます。</p>
</div>
<div class="paragraph">
<p>すべてのエラーが ​<code>namespace</code>​ に属するため、同じ ​<code>identifier</code>​ 文字列を持ち、別の名前空間に属するエラーとの競合が回避されます。</p>
</div>
<div class="paragraph">
<p>エラー種別はより一般的なエラー種別の特殊化である可能性があり、この場合、​<code>parentErrorType</code>​ はより一般的なエラー種別を返します。この種別は、エラーハンドラー内でエラー種別を照合するときに使用されます。このため、エラー処理で一般的なエラー種別を選択した場合、より特殊化されたエラー種別も処理されます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message (メッセージ)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Message = Object {class: "org.mule.runtime.api.message.Message"}</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule メッセージを表す型。</p>
</div></div></td>
</tr>
</tbody>
</table>
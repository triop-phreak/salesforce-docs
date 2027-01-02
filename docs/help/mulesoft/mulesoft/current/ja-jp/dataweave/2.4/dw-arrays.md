---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dfa61247069416065233b4b57bad02a215a70f939a77953b259d0e81b2f8fb4a
title: Arrays (dw::core::Arrays)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-arrays.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-arrays
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 54e3a5fb6e037aa72a72673fd3b4d1a01b7ee026ca3df8c87f5c56bc47aca021
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# Arrays (dw::core::Arrays)

このモジュールには、配列を処理するためのヘルパー関数が含まれます。

このモジュールを使用するには、DataWeave コードにインポートする必要があります。その方法として、たとえば、行 ​`import * from dw::core::Arrays`​ を DataWeave スクリプトの ヘッダーに追加します。

## [](#関数)関数

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 75%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-arrays-functions-countby" class="xref page">countBy</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">マッチング関数が各要素の値に適用されるときに ​<code>true</code>​ を返す配列内の要素を数えます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-arrays-functions-divideby" class="xref page">divideBy</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">配列を、指定数の要素が含まれるサブ配列に分割します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-arrays-functions-drop" class="xref page">drop</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">最初の ​<code>n</code>​ 個の要素をドロップします。​<code>n &lt;= 0</code>​ の場合は元の配列を返し、​<code>n &gt; sizeOf(array)</code>​ の場合は空の配列を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-arrays-functions-dropwhile" class="xref page">dropWhile</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">条件を満たす場合に要素を配列から削除しますが、条件を満たさない要素に達したら選択プロセスを停止します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-arrays-functions-every" class="xref page">every</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">配列内のすべての要素が条件に一致すると ​<code>true</code>​ を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-arrays-functions-firstwith" class="xref page">firstWith</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">条件を満たす最初の要素を返すか、条件を満たす要素がない場合は ​<code>null</code>​ を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-arrays-functions-indexof" class="xref page">indexOf</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">配列内で最初に出現する要素のインデックスを返します。値が見つからない場合、​<code>-1</code>​ を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-arrays-functions-indexwhere" class="xref page">indexWhere</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">配列内で条件に一致する最初に出現する要素のインデックスを返します。条件を満たす要素がない場合は、​<code>-1</code>​ を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-arrays-functions-join" class="xref page">join</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オブジェクトの 2 つの配列を、指定された ID 条件で結合します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-arrays-functions-leftjoin" class="xref page">leftJoin</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オブジェクトの 2 つの配列を、指定された ID 条件で結合します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-arrays-functions-outerjoin" class="xref page">outerJoin</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オブジェクトの 2 つの配列を、指定された ​<code>ID</code>​ 条件で結合します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-arrays-functions-partition" class="xref page">partition</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">条件を満たす要素と条件を満たさない要素に配列を分割します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-arrays-functions-slice" class="xref page">slice</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">条件 (​<code>from &lt;= indexOf(array) &lt; until</code>​) を満たす要素の間隔を選択します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-arrays-functions-some" class="xref page">some</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">配列内の 1 つ以上の要素が指定された条件に一致すると ​<code>true</code>​ を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-arrays-functions-splitat" class="xref page">splitAt</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">配列を、指定された位置で 2 つに分割します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-arrays-functions-splitwhere" class="xref page">splitWhere</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">配列を、条件を満たす最初の位置で 2 つに分割します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-arrays-functions-sumby" class="xref page">sumBy</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">配列内の要素の値の合計を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-arrays-functions-take" class="xref page">take</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">最初の ​<code>n</code>​ 個の要素を選択します。​<code>n &lt;= 0</code>​ の場合は空の配列を返し、​<code>n &gt; sizeOf(array)</code>​ の場合は元の配列を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-arrays-functions-takewhile" class="xref page">takeWhile</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">条件を満たす場合に要素を配列から選択しますが、条件を満たさない要素に達したら選択プロセスを停止します。</p></td>
</tr>
</tbody>
</table>
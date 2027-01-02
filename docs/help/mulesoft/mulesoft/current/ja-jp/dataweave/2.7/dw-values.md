---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2f7c57cfd819d5078c0c912a0d7b4f6248cda8f44ff1f8a0eb4a3968ded76b63
title: Values (dw::util::Values)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.7/dw-values.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.7/dw-values
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ec0111bac5f78e395f456e1e1a555bc696b121cd53712a97b9822a5bfb4e3c3b
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.7"
latest: false
---
# Values (dw::util::Values)

このユーティリティモジュールは値の変更を簡略化します。

このモジュールを使用するには、DataWeave コードにインポートする必要があります。その方法として、たとえば、行 ​`import * from dw::util::Values`​ を DataWeave スクリプトの ヘッダーに追加します。

_DataWeave バージョン 2.2.2 で導入されました。_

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.7/dw-values-functions-attr" class="xref page">attr</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この関数は、XML 属性を選択するために使用する ​<code>PathElement</code>​ を作成し、型の ​<code>selector</code>​ 項目に特定の文字列を入力します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.7/dw-values-functions-field" class="xref page">field</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この関数は、​<em>オブジェクト項目</em>​を選択するために使用する ​<code>PathElement</code>​ データ型を作成し、型の ​<code>selector</code>​ 項目に特定の文字列を入力します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.7/dw-values-functions-index" class="xref page">index</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この関数は、​<em>配列要素</em>​を選択するために使用する ​<code>PathElement</code>​ データ型を作成し、型の ​<code>selector</code>​ 項目に、指定されたインデックスを入力します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.7/dw-values-functions-mask" class="xref page">mask</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この ​<code>mask</code>​ 関数は、指定された条件に一致するすべての​<em>単純</em>​要素を置き換えます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.7/dw-values-functions-update" class="xref page">update</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この ​<code>update</code>​ 関数は、指定された文字列値でオブジェクトの項目を更新します。</p></td>
</tr>
</tbody>
</table>

## [](#型)型

- [値のデータ型](https://docs.mulesoft.com/jp/dataweave/2.7/dw-values-types)
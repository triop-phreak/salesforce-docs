---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 53ec974d00cace46013b4bc2bacfe0a61c70893850c36a592d6074aa1b223d78
title: max
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-core-functions-max.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-core-functions-max
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 867a58fdbb3bdc359b9ca02449b3005e908fa5aeabd8ba865bfb72bfbef72cc0
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# max

## [](#max1)max(Array<T>): T | Null

配列内の最大の ​`Comparable`​ 値を返します。

項目のデータ型は同じである必要があります。同じでない場合、関数はエラーをスローします。配列が空の場合、関数は ​`null`​ を返します。

### [](#パラメーター)パラメーター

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>values</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力配列。配列の要素には、サポートされる任意のデータ型を使用できます。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、各入力配列の最大値を返します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output application/json
---
{ a: max([1, 1000]), b: max([1, 2, 3]), c: max([1.5, 2.5, 3.5]) }
```

#### [](#出力)出力

```JSON
{ "a": 1000, "b": 3, "c": 3.5 }
```
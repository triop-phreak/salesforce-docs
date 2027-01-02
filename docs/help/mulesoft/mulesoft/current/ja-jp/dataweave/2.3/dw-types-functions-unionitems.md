---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 67a026be389b91fd95622f2188017a947c2d4ec306d9bc8c371c01b9aff83e8b
title: unionItems
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-types-functions-unionitems.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-types-functions-unionitems
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 572190604966090d8f3cac78af420896651eb9548d808530c0654fff2540334e
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# unionItems

## [](#unionitems1)unionItems(Type): Array<Type>

特定の Union (結合) 型を定義するすべてのデータ型の配列を返します。 入力が Union (結合) 型でない場合、この関数は失敗します。

_DataWeave 2.3.0 で導入されました。Mule 4.3 以降でサポートされます。_​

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
<td class="tableblock halign-left valign-top"><p class="tableblock">t</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">チェックするデータ型。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`unionItems`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type AType = String | Number
output application/json
---
{
   a: unionItems(AType)
}
```

#### [](#出力)出力

```Json
{
  "a": ["String","Number"]
}
```
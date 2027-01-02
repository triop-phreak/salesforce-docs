---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4b41785378925658e8859ecccb0126be57ef46e7ba70bf7fad365744da5a6791
title: functionReturnType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.5/dw-types-functions-functionreturntype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.5/dw-types-functions-functionreturntype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d3d3f9c1361c05b539f0c95796f7ce8c8bf01a0894daadcbfa4dc62bcdf47546
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.5"
latest: false
---
# functionReturnType

## [](#functionreturntype1)functionReturnType(t: Type): Type | Null

関数の戻り値のデータ型の型を返します。 入力種別が Function (関数) 型でない場合、この関数は失敗します。

_DataWeave バージョン 2.3.0 で導入されました。_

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>t</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関数型。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`functionReturnType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output application/json
import * from dw::core::Types
type AFunction = (String, Number) -> Number
type AFunction2 = () -> Number
---
{
    a: functionReturnType(AFunction),
    b: functionReturnType(AFunction2)
}
```

#### [](#出力)出力

```Json
{
  "a": "Number",
  "b": "Number"
}
```
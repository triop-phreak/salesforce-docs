---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 17bb8fde74c02d5f24a48f5af568d603d37fca9d16fcad832ec0088edc899e2f
title: functionReturnType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-types-functions-functionreturntype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-types-functions-functionreturntype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d0d7d2ee36d40736612af410fd1c5ef09db7b55d2611a8aeeea6f9f75a086e9d
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# functionReturnType

## [](#functionreturntype1)functionReturnType(Type): Type | Null

関数の戻り値のデータ型の型を返します。 入力種別が Function (関数) 型でない場合、この関数は失敗します。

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
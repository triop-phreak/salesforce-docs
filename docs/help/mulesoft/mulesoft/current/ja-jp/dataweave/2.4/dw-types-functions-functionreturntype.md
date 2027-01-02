---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9b94e20325471945dd27470544f8c42cf49eb5ef4c7ba628f72b5ab6874eb6be
title: functionReturnType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-types-functions-functionreturntype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-types-functions-functionreturntype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 88ab974f2c532d8d65287ebf07e0ec9f4f379b69c8cafabbe99064365f45da08
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# functionReturnType

## [](#functionreturntype1)functionReturnType(t: Type): Type | Null

関数の戻り値のデータ型の型を返します。 入力種別が Function (関数) 型でない場合、この関数は失敗します。

_DataWeave バージョン 2.3.0 で導入されました。_​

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>t</code></p></td>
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
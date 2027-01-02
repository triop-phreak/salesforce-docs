---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cc97b05a48a1f571535d2c84a4cb4298720af872cb16c76491e013524e089003
title: intersectionItems
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-types-functions-intersectionitems.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-types-functions-intersectionitems
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e82cab5fb3a83b74f715bada1fb941dbba9d5acaf34b2813ccf2afdc81e0da44
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# intersectionItems

## [](#intersectionitems1)intersectionItems(t: Type): Array<Type>

特定の Intersection (交差) 型を定義するすべての型の配列を返します。 入力が Intersection (交差) 型でない場合、この関数は失敗します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">チェックするデータ型。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`intersectionItems`​ の動作を示します。 `AType`​ 変数は、2 つのオブジェクト間の ​`&`​ を使用して Intersection (交差) 型 ​`{name: String} & {age: Number}`​ を定義します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type AType = {name: String} & {age: Number}
output application/json
---
{
   a: intersectionItems(AType)
}
```

#### [](#出力)出力

```Json
{
  "a": ["Object","Object"]
}
```
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3085c27fad5efa37d71514ede708f4dea87142109c23faadcc8b67324c72cfb7
title: unionItems
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-types-functions-unionitems.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-types-functions-unionitems
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0d5757d337c7be03b8e72404a9a5ddd9b12be1a019d69b6b3c1b3839ff4b30df
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# unionItems

## [](#unionitems1)unionItems(t: Type): Array<Type>

特定の Union (結合) 型を定義するすべてのデータ型の配列を返します。 入力が Union (結合) 型でない場合、この関数は失敗します。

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
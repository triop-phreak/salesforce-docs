---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c4ee67df1c31d2f243f0db7979b2feb4aa48db782cb2a1a0c4d80d2e4b20abc8
title: mapLeafValues
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-tree-functions-mapleafvalues.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-tree-functions-mapleafvalues
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 205277d624f2d3ce014e4b9d5acf579d7a92972273224a014b7bffc4ca27a0e6
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# mapLeafValues

## [](#mapleafvalues1)mapLeafValues(value: Any, callback: (value: Any, path: Path) -> Any): Any

ツリー内のターミナル (リーフ) ノードをマップします。

リーフノードはオブジェクトまたは配列を値として持つことはできません。

_DataWeave バージョン 2.2.2 で導入されました。_​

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>value</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">マップする値。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>callback</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">マッパー関数。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、すべての文字列値を大文字に変換します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::util::Tree
output application/json
---
 {
     user: [{
         name: "mariano",
         lastName: "achaval"
     }],
     group: "data-weave"
 } mapLeafValues (value, path) -> upper(value)
```

#### [](#出力)出力

```Json
{
   "user": [
     {
       "name": "MARIANO",
       "lastName": "ACHAVAL"
     }
   ],
   "group": "DATA-WEAVE"
 }
```

### [](#例-2)例

次の例では、オブジェクト、配列、または属性の新しい値を返します。

#### [](#ソース-2)ソース

```DataWeave
%dw 2.0
output application/json
import * from dw::util::Tree
---
{
    name: "Mariano",
    test: [1,2,3]
} mapLeafValues ((value, path) -> if(isObjectType(path))
                                        "***"
                                  else if(isArrayType(path))
                                        "In an array"
                                  else "Is an attribute")
```

#### [](#出力-2)出力

```Json
{
  "name": "***",
  "test": [
    "In an array",
    "In an array",
    "In an array"
  ]
}
```
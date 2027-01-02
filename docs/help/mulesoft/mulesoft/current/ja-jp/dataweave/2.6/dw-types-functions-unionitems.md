---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d696a43178ffec146fbdb7936c459ddcfb827539645a2049be60b2d4d46d3263
title: unionItems
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.6/dw-types-functions-unionitems.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.6/dw-types-functions-unionitems
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fdc6ca3c857fa7824a7eeb3acf6e11ddb7a84d1502050ef2b5c8593941e99ad2
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.6"
latest: false
---
# unionItems

## [](#unionitems1)unionItems(t: Type): Array<Type>

特定の Union (結合) 型を定義するすべてのデータ型の配列を返します。 入力が Union (結合) 型でない場合、この関数は失敗します。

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
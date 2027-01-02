---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8376eec40402f5a479f5f911fdd8c3091239b8a267025a75ae22d6f1fff16dca
title: isLiteralType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-types-functions-isliteraltype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-types-functions-isliteraltype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 464e12fdd75ff499370fe78bcba9f129eb59efe5d98cc782aedcf388f08d599b
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# isLiteralType

## [](#isliteraltype1)isLiteralType(t: Type): Boolean

入力が Literal (リテラル) 型の場合は ​`true`​ を返します。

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

次の例では、さまざまな入力での ​`isLiteralType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type ALiteralType = "Mariano"
output application/json
---
{
   a: isLiteralType(ALiteralType),
   b: isLiteralType(Boolean)
}
```

#### [](#出力)出力

```Json
{
  "a": true,
  "b": false
}
```
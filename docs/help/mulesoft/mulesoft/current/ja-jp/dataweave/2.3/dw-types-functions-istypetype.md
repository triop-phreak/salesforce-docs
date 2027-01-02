---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c61e9088b25f1b5cb93701f706a34302a90d86f5c97cefd8349eba2ebb37d865
title: isTypeType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-types-functions-istypetype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-types-functions-istypetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cc92607bc31ebc580e40773dc95f7e33f8eff953394b607d4a3061332ad190f2
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# isTypeType

## [](#istypetype1)isTypeType(Type): Boolean

入力が Type (データ型) 型の場合は ​`true`​ を返します。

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

次の例では、さまざまな入力での ​`isTypeType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type AType = Type
output application/json
---
{
   a: isTypeType(AType),
   b: isTypeType(Type),
   c: isTypeType(String),
}
```

#### [](#出力)出力

```Json
{
  "a": true,
  "b": true,
  "c": false
}
```
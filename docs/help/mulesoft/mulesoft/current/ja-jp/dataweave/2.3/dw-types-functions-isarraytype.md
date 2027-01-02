---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0974e676407f639d80ae2a6aa2677c1859b9b7277d60976c75bf1ea1b766d164
title: isArrayType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-types-functions-isarraytype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-types-functions-isarraytype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 662f91939c3a8f86b11c18aab89a5166d2109d52690f6b5195f3420ec4d29bd5
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# isArrayType

## [](#isarraytype1)isArrayType(Type): Boolean

入力種別が Array (配列) 型の場合は ​`true`​ を返します。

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

次の例では、さまざまな入力での ​`isArrayType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type AType = Array<String>
output application/json
---
{
   a: isArrayType(AType),
   b: isArrayType(Boolean),
}
```

#### [](#出力)出力

```Json
{
  "a": true,
  "b": false
}
```
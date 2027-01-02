---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 109c69d2e0387fe75f1778a63dbc42af27521e3cd7df04248621aad8b0e9d9ec
title: isLiteralType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-types-functions-isliteraltype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-types-functions-isliteraltype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b408ddd2862511ee450ab2437fe24be0f28a5bd12211cd3be3201c788b5e84c4
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# isLiteralType

## [](#isliteraltype1)isLiteralType(Type): Boolean

入力が Literal (リテラル) 型の場合は ​`true`​ を返します。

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
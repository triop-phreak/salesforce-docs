---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 556408abf49d1d629fd884d34fc2b86750e15cf9ecb4b7d265e41f769b5dd703
title: isDateType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-types-functions-isdatetype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-types-functions-isdatetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0eeb887fb5cb91dd8830a9f4ce037d202b390676480fcda8f70d8762cdecb52c
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# isDateType

## [](#isdatetype1)isDateType(Type): Boolean

入力が Date (日付) 型の場合は ​`true`​ を返します。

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

次の例では、さまざまな入力での ​`isDateType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type ADate = Date
output application/json
---
{
   a: isDateType(ADate),
   b: isDateType(Date),
   c: isDateType(String),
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
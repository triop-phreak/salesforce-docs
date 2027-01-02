---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fa9b82be546ecad5d8fd68d9a524be161bcee44a1ef69e92682e5abbfb4aa56c
title: isTimeZoneType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-types-functions-istimezonetype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-types-functions-istimezonetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 90acbc49e72fc900df4a8b5e902df59bb506ac7f42d4f7ee0544e516222a1277
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# isTimeZoneType

## [](#istimezonetype1)isTimeZoneType(Type): Boolean

入力が TimeZone (タイムゾーン) 型の場合は ​`true`​ を返します。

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

次の例では、さまざまな入力での ​`isTimeZoneType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type ATimeZone = TimeZone
output application/json
---
{
   a: isTimeZoneType(ATimeZone),
   b: isTimeZoneType(TimeZone),
   c: isTimeZoneType(String),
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
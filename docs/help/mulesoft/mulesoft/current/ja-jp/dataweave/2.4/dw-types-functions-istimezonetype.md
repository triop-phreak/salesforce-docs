---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5fbf56c038d115784e68b8ecbfdcca7340aa456d2d17721bdb7cbe0787df5ecf
title: isTimeZoneType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-types-functions-istimezonetype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-types-functions-istimezonetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2752852868752d51944e1875d526bad5f3f59f2c29837d9c65e48e447ea4655e
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# isTimeZoneType

## [](#istimezonetype1)isTimeZoneType(t: Type): Boolean

入力が TimeZone (タイムゾーン) 型の場合は ​`true`​ を返します。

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
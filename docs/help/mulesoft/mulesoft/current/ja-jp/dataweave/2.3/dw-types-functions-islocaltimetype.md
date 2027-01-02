---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 496c1299c58fe89dd8478e7537e975a89a99b791c3aa4e618291be194796aee2
title: isLocalTimeType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-types-functions-islocaltimetype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-types-functions-islocaltimetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e5230a596dbacc6b41a424404a186b61a44a7247cefbc205fbc8fcb914388560
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# isLocalTimeType

## [](#islocaltimetype1)isLocalTimeType(Type): Boolean

入力が LocalTime (ローカル時刻) 型の場合は ​`true`​ を返します。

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

次の例では、さまざまな入力での ​`isLocalTimeType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type ALocalTime = LocalTime
output application/json
---
{
   a: isLocalTimeType(ALocalTime),
   b: isLocalTimeType(LocalTime),
   c: isLocalTimeType(String),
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
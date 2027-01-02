---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2ef941418c7b128818618789a385a67a864dbea661cdd65cfb6c2ddd209a77c5
title: isStringType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-types-functions-isstringtype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-types-functions-isstringtype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d9e5c20e425920b1229291fad4d37a6e7e8c65df53bafe69ada2c00626a7a7dd
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# isStringType

## [](#isstringtype1)isStringType(t: Type): Boolean

入力が String (文字列) 型の場合は ​`true`​ を返します。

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

次の例では、さまざまな入力での ​`isStringType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type AString = String
output application/json
---
{
   a: isStringType(AString),
   b: isStringType(String),
   c: isStringType(Boolean),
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
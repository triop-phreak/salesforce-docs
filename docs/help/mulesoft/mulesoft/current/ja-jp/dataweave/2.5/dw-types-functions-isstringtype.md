---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0e8bef04c82c8b70e4a65161da95c85084d081b09b9468d5e44bcfe82c20133a
title: isStringType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.5/dw-types-functions-isstringtype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.5/dw-types-functions-isstringtype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7eaddf69e1547043a078bb1ac6c4748abd95e2bba81c5705ae31259fb398650b
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.5"
latest: false
---
# isStringType

## [](#isstringtype1)isStringType(t: Type): Boolean

入力が String (文字列) 型の場合は ​`true`​ を返します。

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
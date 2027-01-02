---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a188dfc57b8c99a1de971a479ec9261525db4bcba7d07c23b9c4349c811702ba
title: isNumberType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-types-functions-isnumbertype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-types-functions-isnumbertype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 036c7d419949ade399481ae116a53561b6602d1d9aeb27c1794b4bcc46ac5135
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# isNumberType

## [](#isnumbertype1)isNumberType(Type): Boolean

入力が Number (数値) 型の場合は ​`true`​ を返します。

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

次の例では、さまざまな入力での ​`isNumberType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type ANumber = Number
output application/json
---
{
   a: isNumberType(ANumber),
   b: isNumberType(Number),
   c: isNumberType(String),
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
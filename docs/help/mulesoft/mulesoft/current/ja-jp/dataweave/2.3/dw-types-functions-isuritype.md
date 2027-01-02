---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7c3d45f7c7b85e5ff254ac3b8bf4391bcdcfde363d53ec04e7a8096b4e8063ec
title: isUriType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-types-functions-isuritype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-types-functions-isuritype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d89c8a8eb7a87b507157ca9cf7e99acba959fd8ee17cea65fb147aecb886a59f
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# isUriType

## [](#isuritype1)isUriType(Type): Boolean

入力が Uri (URI) 型の場合は ​`true`​ を返します。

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

次の例では、さまざまな入力での ​`isUriType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type AUri = Uri
output application/json
---
{
   a: isUriType(AUri),
   b: isUriType(Uri),
   c: isUriType(String),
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
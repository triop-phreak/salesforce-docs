---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d6a50a0829001f0a2ebdcad20bf305976c59f134c516ce51c32d3de0c2015b3b
title: metadataOf
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-types-functions-metadataof.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-types-functions-metadataof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fdf0d444fa57c068905e7d5910846855ded957a3e4517f9f05c629bc61a5ab34
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# metadataOf

## [](#metadataof1)metadataOf(Type): Object

特定の型にアタッチされたメタデータを返します。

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

次の例では、さまざまな入力での ​`metadataOf`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type AType = String {format: "YYYY-MM-dd"}
output application/json
---
{
   a: metadataOf(AType)
}
```

#### [](#出力)出力

```Json
{
  "a": {"format": "YYYY-MM-dd"}
}
```
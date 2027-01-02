---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ba00c78a86a39fa0a1e6f7b999bf39e0213b3a2cb69ce019feef5d1572df5daa
title: isUriType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.5/dw-types-functions-isuritype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.5/dw-types-functions-isuritype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e5fe8939b1c20e2550240991c1e195d8e36e8841d0bab6a63a61fb8fd2e6f092
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.5"
latest: false
---
# isUriType

## [](#isuritype1)isUriType(t: Type): Boolean

入力が Uri (URI) 型の場合は ​`true`​ を返します。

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
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7dc7c6340f5d94f98ef06a1b669dad51ee8566fe0753d44521d227a4e177f56c
title: isObjectType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.6/dw-types-functions-isobjecttype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.6/dw-types-functions-isobjecttype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e31592b5625c57249b733b11c239a69a905eefd427ea24d98304a08d6b71d7f9
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.6"
latest: false
---
# isObjectType

## [](#isobjecttype1)isObjectType(t: Type): Boolean

入力が Object (オブジェクト) 型の場合は ​`true`​ を返します。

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

次の例では、さまざまな入力での ​`isObjectType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type AType = {name: String}
output application/json
---
{
   a: isObjectType(AType),
   b: isObjectType(Boolean),
}
```

#### [](#出力)出力

```Json
{
  "a": true,
  "b": false
}
```
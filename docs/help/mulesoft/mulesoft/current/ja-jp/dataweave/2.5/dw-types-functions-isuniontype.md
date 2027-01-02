---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ae14f88b7b6b7053267ee62ff7484c3e491983893fc01cd68c88e6f2d048c185
title: isUnionType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.5/dw-types-functions-isuniontype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.5/dw-types-functions-isuniontype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8a9e7aa5bd9a2bd1344968062f1cf279dd5459b7fd9bfe1c5c4c3390955e0020
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.5"
latest: false
---
# isUnionType

## [](#isuniontype1)isUnionType(t: Type): Boolean

入力種別が Union (結合) 型の場合は ​`true`​ を返します。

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

次の例では、さまざまな入力での ​`isUnionType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type AType = String | Number
output application/json
---
{
   a: isUnionType(AType),
   b: isUnionType(Boolean),
}
```

#### [](#出力)出力

```Json
{
  "a": true,
  "b": false
}
```
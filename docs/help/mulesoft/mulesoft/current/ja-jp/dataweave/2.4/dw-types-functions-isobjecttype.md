---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 89eee77d78d2764bd162386677efc3bc36bbac06743614854a72b8824068af54
title: isObjectType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-types-functions-isobjecttype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-types-functions-isobjecttype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cc95ca2168e2bd3f89f0cbdee3e4a2f7c4b425c94fe4ca70ff17bfdea978aa5d
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# isObjectType

## [](#isobjecttype1)isObjectType(t: Type): Boolean

入力が Object (オブジェクト) 型の場合は ​`true`​ を返します。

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
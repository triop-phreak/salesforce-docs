---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 34141f91e883e5ad7eed68e7e75d4043a47ad2d649d631a23f35f32fbc121188
title: isBooleanType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.7/dw-types-functions-isbooleantype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.7/dw-types-functions-isbooleantype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f6f8a314cc992414bc34141e248c32d4158f85f1bfcd848bf7782b79e2d98f5b
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.7"
latest: false
---
# isBooleanType

## [](#isbooleantype1)isBooleanType(t: Type): Boolean

入力が Boolean (ブール) 型の場合は ​`true`​ を返します。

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

次の例では、さまざまな入力での ​`isBooleanType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type ABoolean = Boolean
output application/json
---
{
   a: isBooleanType(ABoolean),
   b: isBooleanType(Boolean),
   c: isBooleanType(String),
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
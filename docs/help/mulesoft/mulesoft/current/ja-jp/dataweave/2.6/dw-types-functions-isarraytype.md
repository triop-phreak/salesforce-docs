---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4c3241831a6c64c97f28b3e4296bdc4d0c8659dad4427f1508b85a2831893365
title: isArrayType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.6/dw-types-functions-isarraytype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.6/dw-types-functions-isarraytype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0e36e070574ff70c9617c4dd7b6cf89f0fdb2d46d734fc65d8c58ac3fb3b4598
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.6"
latest: false
---
# isArrayType

## [](#isarraytype1)isArrayType(t: Type): Boolean

入力種別が Array (配列) 型の場合は ​`true`​ を返します。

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

次の例では、さまざまな入力での ​`isArrayType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type AType = Array<String>
output application/json
---
{
   a: isArrayType(AType),
   b: isArrayType(Boolean),
}
```

#### [](#出力)出力

```Json
{
  "a": true,
  "b": false
}
```
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0ef6b45ab2eab4372bcac623d58dcf768d6717e1b7732c3a28b8637ffa0c400e
title: isKeyType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.5/dw-types-functions-iskeytype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.5/dw-types-functions-iskeytype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e36f9545f6f75bb5b00e2222c56045e4c6c988b0555fd05a9f4e0cf7d8967ee2
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.5"
latest: false
---
# isKeyType

## [](#iskeytype1)isKeyType(t: Type): Boolean

入力が Key (キー) 型の場合は ​`true`​ を返します。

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

次の例では、さまざまな入力での ​`isKeyType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type AKey = Key
output application/json
---
{
   a: isKeyType(AKey),
   b: isKeyType(Key),
   c: isKeyType(Boolean),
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
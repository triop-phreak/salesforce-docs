---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 84d3df438631e8c2b51b8f4e332f7a4e3c5c1d80d6ff856845780a61f90462c8
title: isKeyType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-types-functions-iskeytype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-types-functions-iskeytype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bc2c20629a2aa0979bb8d32f201d46d8614ee629ab965ac900291b42a5407d72
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# isKeyType

## [](#iskeytype1)isKeyType(t: Type): Boolean

入力が Key (キー) 型の場合は ​`true`​ を返します。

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
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f1758853faab9ceb227e7a0bac8c75b5acf5d52bcc9e727bb35f5fdedfb13519
title: literalValueOf
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-types-functions-literalvalueof.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-types-functions-literalvalueof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 105ee2ec3f29baec399dee0eaa2b97b96c197d048543ddad3a53cd9fc6e50f73
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# literalValueOf

## [](#literalvalueof1)literalValueOf(t: Type): String | Number | Boolean

Literal (リテラル) 型に属する入力の値を返します。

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

次の例では、さまざまな入力での ​`literalValueOf`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type AType = "Mariano"
output application/json
---
{
   a: literalValueOf(AType)
}
```

#### [](#出力)出力

```Json
{
  "a": "Mariano"
}
```
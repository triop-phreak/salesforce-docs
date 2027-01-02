---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dcde0792ffb02b89995d3112888add2739f63d7539afbb6c49cfe0d17fe0b53e
title: baseTypeOf
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-types-functions-basetypeof.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-types-functions-basetypeof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f3cdf533c6d60cf5c7441609d8a13259aa684789a180d9fa6281b1491df8fd2e
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# baseTypeOf

## [](#basetypeof1)baseTypeOf(t: Type): Type

特定のデータ型の基本データ型を返します。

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

次の例では、さまざまな入力での ​`baseTypeOf`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type AType = String {format: "YYYY-MM-dd"}
output application/json
---
{
   a: baseTypeOf(AType)
}
```

#### [](#出力)出力

```Json
{
  "a": "String"
}
```
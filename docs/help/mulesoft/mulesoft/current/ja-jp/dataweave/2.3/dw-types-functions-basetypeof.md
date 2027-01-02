---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c28437d221a72374136456857f2161499bad54e339f7a574de1e019f5cc7ab24
title: baseTypeOf
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-types-functions-basetypeof.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-types-functions-basetypeof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3aa23583f3b8beaf91b9f0970fcd23a3cebea04d63bae817bab97bfde5953e14
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# baseTypeOf

## [](#basetypeof1)baseTypeOf(Type): Type

特定のデータ型の基本データ型を返します。

_DataWeave 2.3.0 で導入されました。Mule 4.3 以降でサポートされます。_​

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
<td class="tableblock halign-left valign-top"><p class="tableblock">t</p></td>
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
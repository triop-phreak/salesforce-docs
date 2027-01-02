---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7b36b8105de067bc8154a3223a978c9a63e3167c0a2a38823eab6aece7bdd4b3
title: isFunctionType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-types-functions-isfunctiontype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-types-functions-isfunctiontype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1d099bf99d0991f08ed1c6dced6e13433e4cf32086f8c9bf78f5be922d841cab
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# isFunctionType

## [](#isfunctiontype1)isFunctionType(Type): Boolean

入力が Function (関数) 型の場合は ​`true`​ を返します。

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

次の例では、さまざまな入力での ​`isFunctionType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Types
type AFunction = (String) -> String
output application/json
---
{
   a: isFunctionType(AFunction),
   b: isFunctionType(Boolean)
}
```

#### [](#出力)出力

```Json
{
  "a": true,
  "b": false
}
```
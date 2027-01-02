---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f74ee150016c8fb7eecbd24efda7d99b8c72d9af8852e1f2e7ee8961f68db44b
title: orElse
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-runtime-functions-orelse.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-runtime-functions-orelse
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f9ff6c46bdc77cfb36ceded98e5d8739f5d9c4adb0130a841fba3247a7b7e1bc
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# orElse

## [](#orelse1)orElse<T, R>(previous: TryResult<T>, orElse: () -> R): T | R

`try`​ に対する ​`previous`​ 引数が失敗する場合、​`orElse`​ 引数の結果を返します。それ以外の場合、この関数では ​`previous`​ 引数の値を返します。

_DataWeave バージョン 2.2.0 で導入されました。_​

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>previous</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>try</code>​ に対する前のコールの結果。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>orElse</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>previous</code>​ 引数が失敗する場合に返す引数。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例は、異なる try をチェーニングする方法を示しています。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::Runtime
var user = {}
var otherUser = {name: "DW"}
output application/json
---
{
    a: try(() -> user.name!) orElse "No User Name",
    b: try(() -> otherUser.name) orElse "No User Name"
}
```

#### [](#出力)出力

```JSON
{
  "a": "No User Name",
  "b": "DW"
}
```
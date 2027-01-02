---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: eccdc9bfd8978fc98d336ba7c537f0134ec552c90816ffefb357fac0ba44f40f
title: valueSet
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-objects-functions-valueset.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-objects-functions-valueset
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 24f438ce442bf3bd44fd441f8133bc102160d346069c9648f4ff81c409bc8d75
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# valueSet

## [](#valueset1)valueSet(​{ (K)?: V }​): Array<V>

オブジェクト内のキー-値ペアからの値の配列を返します。

このメソッドは​**非推奨**​です。代わりに、Core モジュールの ​`valuesOf`​ を使用してください。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>obj</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">評価するオブジェクト。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、入力オブジェクトからの値を返します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Objects
output application/json
---
{ "valueSet" : valueSet({a: true, b: 1}) }
```

#### [](#出力)出力

```JSON
{ "valueSet" : [true,1] }
```
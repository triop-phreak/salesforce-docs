---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5c84180874df27f262b0c5a6ed23f66c5792713830b5e662d00d7e6425153236
title: nameSet
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-objects-functions-nameset.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-objects-functions-nameset
source_site: docs.mulesoft.com
content_type: documentation
content_hash: be3ffa19236bfeda10162c70068ac8209e0745cf0c67b8a8bf5aeedf63bc0158
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# nameSet

## [](#nameset1)nameSet(Object): Array<String>

オブジェクトからのキーの配列を返します。

このメソッドは​**非推奨**​です。代わりに、Core モジュールの ​`namesOf`​ を使用してください。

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

次の例では、入力オブジェクトからのキーを返します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Objects
output application/json
---
{ "nameSet" : nameSet({ "a" : true, "b" : 1}) }
```

#### [](#出力)出力

```JSON
{ "nameSet" : ["a","b"] }
```
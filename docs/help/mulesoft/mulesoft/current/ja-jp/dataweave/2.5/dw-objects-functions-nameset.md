---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8bd85646f26af24e83e15d5eaf51455f22fe03930109860b6fc3fef64a44d301
title: nameSet
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.5/dw-objects-functions-nameset.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.5/dw-objects-functions-nameset
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2a795f2ed16589806ea88c81e14bc8136d18a396b27624d6758105d8697217d9
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.5"
latest: false
---
# nameSet

## [](#nameset1)nameSet(obj: Object): Array<String>

オブジェクトからのキーの配列を返します。

_この関数は​**非推奨**​です。代わりに ​[dw::Core::namesOf](https://docs.mulesoft.com/jp/dataweave/2.5/dw-core-functions-namesof)​ を使用してください。_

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>obj</code></p></td>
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
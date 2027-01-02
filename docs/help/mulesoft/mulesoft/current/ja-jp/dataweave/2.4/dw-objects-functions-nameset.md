---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 18f0c99d5f58b2ffe44fb695ed57cc77eed6ab4450ad0d3382d90c1a5e7147cd
title: nameSet
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-objects-functions-nameset.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-objects-functions-nameset
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 821243f18ab14737214962c4bc31da53dec2f4a7c8da96847f2b47c1b30c4cfb
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# nameSet

## [](#nameset1)nameSet(obj: Object): Array<String>

オブジェクトからのキーの配列を返します。

_この関数は​**非推奨**​です。代わりに [dw::Core::namesOf](https://docs.mulesoft.com/jp/dataweave/2.4/dw-core-functions-namesof) を使用してください。_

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
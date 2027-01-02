---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5910863a60849a04ac106f40ae60bc7388e5f8d670d48886d1339502cc4bc493
title: valueSet
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-objects-functions-valueset.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-objects-functions-valueset
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f64520be592301cc1d68e45859e84fbc377245d41d638fce6fb56f371a3d2c93
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# valueSet

## [](#valueset1)valueSet<K, V>(obj: { (K)?: V }): Array<V>

オブジェクト内のキー-値ペアからの値の配列を返します。

_この関数は​**非推奨**​です。代わりに ​[dw::Core::valuesOf](https://docs.mulesoft.com/jp/dataweave/2.8/dw-core-functions-valuesof)​ を使用してください。_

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
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 57592fdb1ee45902eef78b36c4ac727c4910a0fe6d7d5b665b9c8f4096966717
title: take
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-arrays-functions-take.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-arrays-functions-take
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 28f88351d9c6fdd7d5b03d94bd616ec88063a102608fe7492c1b217f9a3a0329
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# take

## [](#take1)take(Array<T>, Number): Array<T>

最初の ​`n`​ 個の要素を選択します。​`n <= 0`​ の場合は空の配列を返し、​`n > sizeOf(array)`​ の場合は元の配列を返します。

_DataWeave 2.2.0 で導入されました。Mule 4.2 以降でサポートされます。_​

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>array</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要素の配列。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>n</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">選択する要素の数。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、入力配列の最初の 2 個の要素の値を含む配列を出力します。

#### [](#ソース)ソース

```DataWeave
 %dw 2.0
 import * from dw::core::Arrays
 var users = ["Mariano", "Leandro", "Julian"]
 output application/json
 ---
 take(users, 2)
```

#### [](#出力)出力

```json
[
  "Mariano",
  "Leandro"
]
```
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6ba97ecd4bd30bc56144adb41417f0f0066585e4c1a6443e5bae9bb901584966
title: take
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-arrays-functions-take.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-arrays-functions-take
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bd84f476d7011208add2f7d71adc1ca2a88d0ab7c8cced97676f986ff67cee2c
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# take

## [](#take1)take<T>(array: Array<T>, n: Number): Array<T>

最初の ​`n`​ 個の要素を選択します。​`n <= 0`​ の場合は空の配列を返し、​`n > sizeOf(array)`​ の場合は元の配列を返します。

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

## [](#take2)take(array: Null, n: Any): Null

`take`​ を ​`null`​ 値に使用できるようにするヘルパー関数。

_DataWeave バージョン 2.4.0 で導入されました。_​
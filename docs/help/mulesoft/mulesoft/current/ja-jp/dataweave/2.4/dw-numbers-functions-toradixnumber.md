---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: def86c9fb5b13a1b0cb58697a3254216124b49c869749db6862de7e5ed9cd62a
title: toRadixNumber
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-numbers-functions-toradixnumber.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-numbers-functions-toradixnumber
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f6bf67cbeecafd107ba3a6bd704573497e9d8b02968078f2bec9db0ed3f0574d
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# toRadixNumber

## [](#toradixnumber1)toRadixNumber(number: Number, radix: Number): String

10 進数を他の基数の数値文字列に変換します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>number</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10 進数。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>radix</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">結果の数値の基数。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`toRadixNumber`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import toRadixNumber from dw::core::Numbers
output application/json
---
{
    a: toRadixNumber(2, 2),
    b: toRadixNumber(255, 16)
}
```

#### [](#出力)出力

```JSON
{
  "a": "10",
  "b": "ff"
}
```
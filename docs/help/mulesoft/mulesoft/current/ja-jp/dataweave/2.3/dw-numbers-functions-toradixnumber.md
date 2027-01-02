---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ddf1d700857c897d0d3d34deb855cee5c9d13615edec90765ea231ec1de7f146
title: toRadixNumber
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-numbers-functions-toradixnumber.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-numbers-functions-toradixnumber
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1a96253d13bc79e18b064bdad642ff35d27910714389493934b913acee41a62b
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# toRadixNumber

## [](#toradixnumber1)toRadixNumber(Number, Number): String

10 進数を他の基数の数値文字列に変換します。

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
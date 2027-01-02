---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2ddbfbcfc81684efef9bab97d1b49e761e4f2571390ee3b857e4150188b6da5f
title: fromRadixNumber
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-numbers-functions-fromradixnumber.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-numbers-functions-fromradixnumber
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b3b0711e87c499899d395b734760660cd0d52c83126aa5d48bad1d24562b4898
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# fromRadixNumber

## [](#fromradixnumber1)fromRadixNumber(String, Number): Number

指定された基数の数値を 10 進数に変換します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>numberText</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">数値テキスト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>radix</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">基数。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`fromRadixNumber`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import fromRadixNumber from dw::core::Numbers
output application/json
---
{
    a: fromRadixNumber("10", 2),
    b: fromRadixNumber("FF", 16)
}
```

#### [](#出力)出力

```JSON
{
  "a": 2,
  "b": 255
}
```
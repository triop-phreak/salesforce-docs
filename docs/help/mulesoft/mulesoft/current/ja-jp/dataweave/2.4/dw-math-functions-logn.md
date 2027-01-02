---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9b13514918a4b18d604bfd815b7508eb7446395c4fb3d8d671168b387db1cb79
title: logn
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-math-functions-logn.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-math-functions-logn
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 83253b7eddcf6a751c2770b5193aee0523279bf09959321c8da99f7faff2b43b
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# logn

## [](#logn1)logn(a: Number): Number | NaN

数値の自然対数 (​`e`​ を底とする) を返します。

入力値が 0 以下の場合、結果は ​`NaN`​ (または ​`null`​) になります。

_DataWeave バージョン 2.4.0 で導入されました。_​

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>a</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>自然対数に変換する数値。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`logn`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::util::Math
output application/json
---
{
   "logn10":  logn(10),
   "logn13": logn(0.13),
   "logn-20": logn(-20)
}
```

#### [](#出力)出力

```Json
{
   "logn10": 2.302585092994046,
   "logn13": -2.0402208285265546,
   "logn-20": null
}
```
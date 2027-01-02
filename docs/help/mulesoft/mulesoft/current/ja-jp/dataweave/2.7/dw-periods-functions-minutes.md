---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bda1e3d0b748fce45c10203b8f2d7b31636180e12354e267c40ee3e76bbe95aa
title: minutes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.7/dw-periods-functions-minutes.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.7/dw-periods-functions-minutes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 309f3dfc27ec04d805169b6690cf6329e6787071c3df6ebf8bc25aae2a0137f2
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.7"
latest: false
---
# minutes

## [](#minutes1)minutes(nMinutes: Number): Period

指定された分数から Period (期間) 値を作成します。

この関数では、​`duration`​ 関数を入力値に適用します。

_DataWeave バージョン 2.4.0 で導入されました。_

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>nMinutes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">整数または小数としての分数。
             正または負の数値が有効です。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`minutes`​ の動作を示します。 DateTime (日時) 値に対して時間数を加算および減算します。また、小数値 ​`4.555`​ を Period (期間) 形式 (​`PT4M33.3S`​) に、整数 ​`4`​ を Period (期間) 形式 (​`PT4M`​) にも変換します。​`minutes(-1) + minutes(2)`​ では秒数が返されます。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Periods
output application/json
---
{
   nextMinute: |2020-10-05T20:22:34.385Z| + minutes(1),
   previousMinute: |2020-10-05T20:22:34.385Z| - minutes(1),
   decimalInputPeriod: minutes(4.555),
   wholeNumberInputPeriod: minutes(4),
   addNegativeValue: minutes(-1) + minutes(2)
}
```

#### [](#出力)出力

```Json
{
   "nextMinute": "2020-10-05T20:23:34.385Z",
   "previousMinute": "2020-10-05T20:21:34.385Z",
   "decimalInputPeriod": "PT4M33.3S",
   "wholeNumberInputPeriod": "PT4M",
   "addNegativeValue": 60
}
```
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 422f00047566b43bc71597cc5d4dcebb36362e5ac1f2c678278130c0efa42c6c
title: years
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-periods-functions-years.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-periods-functions-years
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4b9ea747808ffc092818de3d94cadfe89f240069bc97c8eaa38bbd25fc7e932e
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# years

## [](#years1)years(nYears: Number): Period

指定された年数から Period (期間) 値を作成します。

この関数では、​`period`​ 関数を入力値に適用します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>nYears</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">年数の整数。
             正または負の数値が有効です。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`years`​ の動作を示します。 DateTime (日時) 値に 1 年を加算し、整数 4 を Period (期間) 形式の年数 (​`P4Y`​) に変換します。 `years(-1) + years(2)`​ では月数が返されます。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Periods
output application/json
---
{
  nextYear: |2020-10-05T20:22:34.385Z| + years(1),
  fourYearPeriod: years(4),
  addNegativeValue: years(-1) + years(2)
}
```

#### [](#出力)出力

```Json
{
   "nextYear": "2021-10-05T20:22:34.385Z",
   "fourYearPeriod": "P4Y",
   "addNegativeValue": 12
}
```
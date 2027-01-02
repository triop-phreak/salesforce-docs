---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2e674b7b214ebf51037e24d8bde1fa6fc02ceeec189f1fa84aa442949439671c
title: localTime
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-dates-functions-localtime.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-dates-functions-localtime
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2248a896cbacdd3a564411c1623d3ff3b458e3148641091156c3bd0229ab2ae8
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# localTime

## [](#localtime1)localTime(parts: LocalTimeFactory): LocalTime

`hour`​ 項目、​`minutes`​ 項目、​`seconds`​ 項目について指定された値から ​`LocalTime`​ 値を作成します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>parts</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>hour</code>​ 項目、​<code>minutes</code>​ 項目、​<code>seconds</code>​ 項目の ​<code>Number</code>​ 値。有効な値は、​<code>hour</code>​ 項目では 0 ～ 23、​<code>minutes</code>​ 項目では 0 ～ 59、​<code>seconds</code>​ 項目では 0 ～ 59 (59.99 などの小数を含む) です。
            名前-値のペアは任意の順序で指定できますが、出力はデフォルトの ​<code>LocalTime</code>​ 値として並び替えられます (​<code>10:10:10</code>​ など)。入力項目は ​<code>LocalDateTimeFactory</code>​ 型の一部です。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、​`LocalTime`​ 型の値を作成する方法を示しています。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Dates
output application/json
---
{
  newLocalTime: localTime({ hour: 12, minutes: 30, seconds: 40})
}
```

#### [](#出力)出力

```Json
{
   "newLocalTime": "12:30:40"
}
```
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 31b08d30947c3e00e304e4b00d19e3056f5a61a1be493aafd95ef5ff70d85207
title: dateTime
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.7/dw-dates-functions-datetime.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.7/dw-dates-functions-datetime
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f4dabe132de7f32ccaf78559da7cffe7a8ff8030d87688b0df4df2a6772fe3a9
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.7"
latest: false
---
# dateTime

## [](#datetime1)dateTime(parts: DateTimeFactory): DateTime

`year`​ 項目、​`month`​ 項目、​`day`​ 項目、​`hour`​ 項目、​`minutes`​ 項目、​`seconds`​ 項目、​`timezone`​ 項目について指定された値から ​`DateTime`​ 値を作成します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>parts</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>year</code>​ 項目、​<code>month</code>​ 項目、​<code>day</code>​ 項目、​<code>hour</code>​ 項目、​<code>minutes</code>​ 項目、​<code>seconds</code>​ 項目の ​<code>Number</code>​ 値で、その後に ​<code>timezone</code>​ 項目の ​<code>TimeZone</code>​ 値が続きます。有効な値は、​<code>month</code>​ では 1 ～ 12、​<code>day</code>​ では 1 ～ 31、​<code>hour</code>​ では 0 ～ 23、​<code>minutes</code>​ では 0 ～ 59、seconds では 0 ～ 59 (59.99 などの小数を含む) です。名前-値のペアは任意の順序で指定できますが、出力はデフォルトで ​<code>DateTime</code>​ 値として並び替えられます (​<code>2012-10-11T10:10:10-03:00</code>​ など)。入力項目は ​<code>DateTimeFactory</code>​ 型の一部です。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、​`DateTime`​ 型の値を作成する方法を示しています。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Dates
output application/json
---
{
    newDateTime: dateTime({year: 2012, month: 10, day: 11, hour: 12, minutes: 30, seconds: 40 , timeZone: |-03:00|})
}
```

#### [](#出力)出力

```Json
{
   "newDateTime": "2012-10-11T12:30:40-03:00"
}
```
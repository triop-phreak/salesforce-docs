---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e45ac5c71e1dfcb132cb248f4d1925ddccc974e46154393e427b8a49c2fcad55
title: dateTime
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-dates-functions-datetime.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-dates-functions-datetime
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3bf0ce8682c6f23cf55c190cfe7ca32c9b862e3a308a2438105ca938fb76ec12
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# dateTime

## [](#datetime1)dateTime(parts: DateTimeFactory): DateTime

`year`​ 項目、​`month`​ 項目、​`day`​ 項目、​`hour`​ 項目、​`minutes`​ 項目、​`seconds`​ 項目、​`timezone`​ 項目について指定された値から ​`DateTime`​ 値を作成します。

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
<p>​<code>year</code>​ 項目、​<code>month</code>​ 項目、​<code>day</code>​ 項目、​<code>hour</code>​ 項目、​<code>minutes</code>​ 項目、​<code>seconds</code>​ 項目の ​<code>Number</code>​ 値で、その後に ​<code>timezone</code>​ 項目の ​<code>TimeZone</code>​ 値が続きます。有効な値は、​<code>month</code>​ では 1 ～ 12、​<code>day</code>​ では 1 ～ 31、​<code>hour</code>​ では 0 ～ 23、​<code>minutes</code>​ では 0 ～ 59、seconds では 0 ～ 59 (59.99 などの小数を含む) です。名前-値のペアは任意の順序で指定できますが、出力はデフォルトで ​<code>DateTime</code>​ 値として並び替えられます (​<code>2012-10-11T10:10:10-03:00</code>​ など)。入力項目は ​<code>DateTimeFactory</code>​ 型の一部です。</p>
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
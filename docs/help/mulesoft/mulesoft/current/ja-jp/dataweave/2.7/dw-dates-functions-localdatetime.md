---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d8a8329ca3a8cf44832f2557495d2351d3abfb33869a3dcffb19a07d62d7c730
title: localDateTime
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.7/dw-dates-functions-localdatetime.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.7/dw-dates-functions-localdatetime
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b35036e3cdd4dcb90f6d78f9879628d93fdb28a50543c82f5a82f3425edc9627
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.7"
latest: false
---
# localDateTime

## [](#localdatetime1)localDateTime(parts: LocalDateTimeFactory): LocalDateTime

`year`​ 項目、​`month`​ 項目、​`day`​ 項目、​`hour`​ 項目、​`minutes`​ 項目、​`seconds`​ 項目について指定された値から ​`LocalDateTime`​ 値を作成します。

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
<p><code>year</code>​ 項目、​<code>month</code>​ 項目、​<code>day</code>​ 項目、​<code>hour</code>​ 項目、​<code>minutes</code>​ 項目、​<code>seconds</code>​ 項目の ​<code>Number</code>​ 値。有効な値は、​<code>month</code>​ 項目では 1 ～ 12、​<code>day</code>​ 項目では 1 ～ 31、​<code>hour</code>​ 項目では 0 ～ 23、​<code>minutes</code>​ 項目では 0 ～ 59、​<code>seconds</code>​ 項目では 0 ～ 59 (59.99 などの小数を含む) です。
          名前-値のペアは任意の順序で指定できますが、出力はデフォルトの ​<code>LocalDateTime</code>​ 値として並び替えられます (​<code>2012-10-11T10:10:10</code>​ など)。入力項目は ​<code>LocalDateTimeFactory</code>​ 型の一部です。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、​`LocalDateTime`​ 型の値を作成する方法を示しています。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Dates
output application/json
---
{
    newLocalDateTime: localDateTime({year: 2012, month: 10, day: 11, hour: 12, minutes: 30, seconds: 40})
}
```

#### [](#出力)出力

```Json
{
   "newLocalDateTime": "2012-10-11T12:30:40"
}
```
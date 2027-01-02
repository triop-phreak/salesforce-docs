---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0e15e4a26817fc03ca6ed715e509681dfc60c5afdb3955ad255a9864df072172
title: atBeginningOfDay
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-dates-functions-atbeginningofday.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-dates-functions-atbeginningofday
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4ad7c042972b23cbc8eedb5f7ea064cda305284027dee67dcb89d35690a1bde6
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# atBeginningOfDay

## [](#atbeginningofday1)atBeginningOfDay(dateTime: DateTime): DateTime

入力内の ​`Time`​ 値を指定された​_日_​の開始に変更する新しい ​`DateTime`​ 値を返します。

入力内の時間、分、秒は ​`00:00:00`​ に変更されます。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>dateTime</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>参照する ​<code>DateTime</code>​ 値。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、​`DateTime`​ 入力内の ​`Time`​ 値を指定された日の開始に変更します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Dates
output application/json
---
{
  "atBeginningOfDayDateTime": atBeginningOfDay(|2020-10-06T18:23:20.351-03:00|)
}
```

#### [](#出力)出力

```Json
{
  "atBeginningOfDayDateTime": "2020-10-06T00:00:00-03:00"
}
```

## [](#atbeginningofday2)atBeginningOfDay(localDateTime: LocalDateTime): LocalDateTime

入力内の ​`Time`​ 値を指定された​_日_​の開始に変更する新しい ​`LocalDateTime`​ 値を返します。

入力内の時間、分、秒は ​`00:00:00`​ に変更されます。

_DataWeave バージョン 2.4.0 で導入されました。_​

### [](#パラメーター-2)パラメーター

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>localDateTime</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>参照する ​<code>LocalDateTime</code>​ 値。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#例-2)例

次の例では、​`LocalDateTime`​ 入力内の ​`Time`​ 値を指定された日の開始に変更します。

#### [](#ソース-2)ソース

```DataWeave
%dw 2.0
import * from dw::core::Dates
output application/json
---
{
  "atBeginningOfDayLocalDateTime": atBeginningOfDay(|2020-10-06T18:23:20.351|)
}
```

#### [](#出力-2)出力

```Json
{
  "atBeginningOfDayLocalDateTime": "2020-10-06T00:00:00"
}
```
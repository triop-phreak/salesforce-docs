---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0f99873e2729ac1242f22c724d8534a76d5e986dff03039eb5573f72fc0f524d
title: Coercions (dw::util::Coercions)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-coercions.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-coercions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d8ecc328af1ca0a399dfa39dc702b4b47650fab68fea58c6b7e041168ece95bf
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# Coercions (dw::util::Coercions)

このユーティリティモジュールは型の強制を強化します。

このモジュールを使用するには、DataWeave コードにインポートする必要があります。その方法として、たとえば、行 ​`import * from dw::util::Coercions`​ を DataWeave スクリプトの ヘッダーに追加します。

_DataWeave バージョン 2.4.0 で導入されました。_​

## [](#関数)関数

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-coercions-functions-toarray" class="xref page">toArray</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>String</code>​ 値を文字の ​<code>Array</code>​ に分割します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-coercions-functions-tobinary" class="xref page">toBinary</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定されたエンコーディングを使用して ​<code>String</code>​ 値を ​<code>Binary</code>​ 値に変換します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-coercions-functions-toboolean" class="xref page">toBoolean</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>String</code>​ 値を ​<code>Boolean</code>​ 値に変換します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-coercions-functions-todate" class="xref page">toDate</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>String</code>​ 値を ​<code>Date</code>​ 値に変換して、形式とロケールを受け入れます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-coercions-functions-todatetime" class="xref page">toDateTime</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>milliseconds</code>​ または ​<code>seconds</code>​ を単位として使用して ​<code>Number</code>​ 値を ​<code>DateTime</code>​ 値に変換します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-coercions-functions-tolocaldatetime" class="xref page">toLocalDateTime</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>String</code>​ 値を ​<code>LocalDateTime</code>​ 値に変換して、形式とロケールを受け入れます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-coercions-functions-tolocaltime" class="xref page">toLocalTime</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>String</code>​ 値を ​<code>LocalTime</code>​ 値に変換して、形式とロケールを受け入れます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-coercions-functions-tonumber" class="xref page">toNumber</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">選択した単位に応じて ​<code>DateTime</code>​ 値を秒数またはミリ秒数に変換する ​<code>toNumber</code>​ のバリエーション。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-coercions-functions-toperiod" class="xref page">toPeriod</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>String</code>​ 値を ​<code>Period</code>​ 値に変換します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-coercions-functions-toregex" class="xref page">toRegex</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>String</code>​ 値を ​<code>Regex</code>​ 値に変換します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-coercions-functions-tostring" class="xref page">toString</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>Number</code>​ 値 (整数または小数) を ​<code>String</code>​ 値に変換し、形式、ロケール、丸めモード値を受け入れる ​<code>toString</code>​ のバリエーション。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-coercions-functions-totime" class="xref page">toTime</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>String</code>​ 値を ​<code>Time</code>​ 値に変換して、形式とロケールを受け入れます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-coercions-functions-totimezone" class="xref page">toTimeZone</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>String</code>​ 値を ​<code>TimeZone</code>​ 値に変換します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-coercions-functions-touri" class="xref page">toUri</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>String</code>​ 値を ​<code>Uri</code>​ 値に変換します。</p></td>
</tr>
</tbody>
</table>

## [](#型)型

- [Coercions 型](https://docs.mulesoft.com/jp/dataweave/2.4/dw-coercions-types)
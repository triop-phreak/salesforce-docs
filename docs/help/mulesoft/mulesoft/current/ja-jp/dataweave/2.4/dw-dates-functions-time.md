---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 47d97f55cbc6bafe95d51e9b86320e0273836352b5e30d03af415699cabf8c65
title: time
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-dates-functions-time.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-dates-functions-time
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dd2b18e40d3f58c39d8d8b165484b3d175a7b8816eb6dc85eb827210a6cd98d4
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# time

## [](#time1)time(parts: TimeFactory): Time

`hour`​ 項目、​`minutes`​ 項目、​`seconds`​ 項目、​`timezone`​ 項目について指定された値から ​`Time`​ 値を作成します。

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
<p>​<code>hour</code>​ 項目、​<code>minutes</code>​ 項目、​<code>seconds</code>​ 項目の ​<code>Number</code>​ 値と、​<code>timezone</code>​ 項目の ​<code>TimeZone</code>​ 値。有効な値は、​<code>hour</code>​ 項目では 0 ～ 23、​<code>minutes</code>​ 項目では 0 ～ 59、​<code>seconds</code>​ 項目では 0 ～ 59 (59.99 などの小数を含む) です。​<code>timezone</code>​ は有効な ​<code>TimeZone</code>​ 値である必要があります (​<code>|-03:00|</code>​ など)。名前-値のペアは任意の順序で指定できますが、出力はデフォルトの ​<code>Time</code>​ 値として並び替えられます (​<code>10:10:10-03:00</code>​ など)。入力項目は ​<code>TimeFactory</code>​ 型の一部です。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、​`Time`​ 型の値を作成する方法を示しています。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Dates
output application/json
---
{
  newTime: time({ hour: 12, minutes: 30, seconds: 40 , timeZone: |-03:00|})
}
```

#### [](#出力)出力

```Json
{
   "newTime": "12:30:40-03:00"
}
```
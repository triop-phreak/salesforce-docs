---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0468f43c907457875e588b242f0bad99dc1daabc381664e48434dd0dda5ad362
title: toLocalTime
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-coercions-functions-tolocaltime.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-coercions-functions-tolocaltime
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f026d49498b3fa83ca1ae45d5d2cd86b2fb850d76496ecad702ba180e30bf1d6
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# toLocalTime

## [](#tolocaltime1)toLocalTime(str: String, format: String | Null = null, locale: String | Null = null): LocalTime

`String`​ 値を ​`LocalTime`​ 値に変換して、形式とロケールを受け入れます。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>str</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>LocalTime</code>​ 値に変換する ​<code>String</code>​ 値。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>format</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>LocalTime</code>​ 値に対して使用する書式設定。
             ​<code>null</code>​ 値は ​<code>LocalTime</code>​ 値に対して無効です。
             このパラメーターでは、ISO-8601 に基づいた Java 文字パターンを受け入れます。​<code>22:15:30.000000</code>​ などの ​<code>LocalTime</code>​ 値の形式は ​<code>HH:mm:ss.n</code>​ となります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>locale</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用する省略可能な ISO 3166 国コード (​<code>US</code>​、​<code>AR</code>​、​<code>ES</code>​ など)。​<code>null</code>​ または欠落値では JVM のデフォルトが使用されます。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`toLocalTime`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::util::Coercions
output application/json
---
{
   toLocalTimeEx: toLocalTime("23:57:59"),
   toLocalTimeEx2: toLocalTime("13:44:12.283","HH:mm:ss.n")
}
```

#### [](#出力)出力

```DataWeave
{
  "toLocalTimeEx": "23:57:59",
  "toLocalTimeEx2": "13:44:12.283"
}
```
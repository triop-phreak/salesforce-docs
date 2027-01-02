---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cd231f53caba1811d069da2505578d9285996e4a05d59ffa3b79273d8cf69461
title: encodeURIComponent
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-url-functions-encodeuricomponent.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-url-functions-encodeuricomponent
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a0a86665215940e9bab76dfa1b9922856b02effe1b79c7d603616de2d49a78de
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# encodeURIComponent

## [](#encodeuricomponent1)encodeURIComponent(text: String): String

UTF-8 エンコーディングを使用して、URI コンポーネント内の特定の文字をエスケープします。

2 つのサロゲート文字で構成される文字には、4 つのエスケープシーケンスのみを使用できます。 `encodeURIComponent`​ は、​_次の文字を除く_​すべての文字をエスケープします。アルファベット、10 進数、​`- _ . ! ~ * ' ( )`​. `encodeURIComponent`​ は ​`encodeURI`​ とは異なり、​`encodeURI`​ の予約文字と番号記号 ​`#`​ をエンコードします。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">含まれるもの</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">予約文字</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">エスケープされない文字</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アルファベット、10 進数、- _ . ! ~ * ' ( )</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">番号記号</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>text</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">URI コンポーネント文字列。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな URI コンポーネントをエンコードします。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::URL
output application/json
---
{
  "comparing_encode_functions_output" : {
  	"encodeURIComponent" : encodeURI(" PATH/ TO /ENCODE "),
  	"encodeURI" : encodeURI(" PATH/ TO /ENCODE "),
  	"encodeURIComponent_to_hex" : encodeURIComponent(";,/?:@&="),
  	"encodeURI_not_to_hex" : encodeURI(";,/?:@&="),
  	"encodeURIComponent_not_encoded" : encodeURIComponent("-_.!~*'()"),
  	"encodeURI_not_encoded" : encodeURI("-_.!~*'()")
  }
}
```

#### [](#出力)出力

```JSON
{
  "comparing_encode_functions_output": {
    "encodeURIComponent": "%20PATH/%20TO%20/ENCODE%20",
    "encodeURI": "%20PATH/%20TO%20/ENCODE%20",
    "encodeURIComponent_to_hex": "%3B%2C%2F%3F%3A%40%26%3D",
    "encodeURI_not_to_hex": ";,/?:@&=",
    "encodeURIComponent_not_encoded": "-_.!~*'()",
    "encodeURI_not_encoded": "-_.!~*'()"
  }
}
```
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c901c0dc95c42b6f560a74bdf74f25f26d03a46189a03de962178a410ffeef67
title: decodeURIComponent
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-url-functions-decodeuricomponent.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-url-functions-decodeuricomponent
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6640e46f63924a44859dd99d3ae423d0300730e6258e198dc60f18bf0be40b89
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# decodeURIComponent

## [](#decodeuricomponent1)decodeURIComponent(text: String): String

`encodeURIComponent`​ または類似のルーチンによって以前に作成された Uniform Resource Identifier (URI) コンポーネントをデコードします。

例については、「​`encodeURIComponent`​」を参照してください。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>text</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">URI コンポーネント文字列。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな URI コンポーネントをデコードします。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::URL
output application/json
---
{
  "decodeURIComponent": {
    "decodeURIComponent" : decodeURIComponent("%20PATH/%20TO%20/DECODE%20"),
    "decodeURIComponent" : decodeURIComponent("%3B%2C%2F%3F%3A%40%26%3D"),
    "decodeURIComponent" : decodeURIComponent("%2D%5F%2E%21%7E%2A%27%28%29%24"),
  }
}
```

#### [](#出力)出力

```JSON
{
   decodeURIComponent: {
     decodeURIComponent: " PATH/ TO /DECODE ",
     decodeURIComponent: ";,/?:@&=",
    decodeURIComponent: "-_.!~*'()\$"
   }
}
```
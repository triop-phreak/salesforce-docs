---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bfcf4f48bc176e99e473b3fcfd15c17d9e78ca806a390454e7a641412c5a8415
title: isUpperCase
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-strings-functions-isuppercase.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-strings-functions-isuppercase
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 51802c9dc7fde3da3ed362d7f9f1eaedf26d77c153a0a35939a43b4a200972d9
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# isUpperCase

## [](#isuppercase1)isUpperCase(String): Boolean

`text`​ に大文字のみが含まれるかどうかを確認します。

_DataWeave 2.2.0 で導入されました。Mule 4.2 以降でサポートされます。_​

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
<td class="tableblock halign-left valign-top"><p class="tableblock">入力文字列。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力とサイズでの ​`isNumeric`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import isUpperCase from dw::core::Strings
output application/json
---
{
  "a": isUpperCase(null),
  "b": isUpperCase(""),
  "c": isUpperCase("  "),
  "d": isUpperCase("ABC"),
  "e": isUpperCase("aBC"),
  "f": isUpperCase("A C"),
  "g": isUpperCase("A1C"),
  "h": isUpperCase("A/C")
}
```

#### [](#出力)出力

```JSON
{
  "a": false,
  "b": false,
  "c": false,
  "d": true,
  "e": false,
  "f": false,
  "g": false,
  "h": false
}
```

## [](#isuppercase2)isUpperCase(Null): Boolean

`isUpperCase`​ を ​`null`​ 値に使用できるようにするヘルパー関数。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5d527cba49f4ab276c13809fe28e1205b42906d4d76a606e3902964b168b792f
title: isLowerCase
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-strings-functions-islowercase.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-strings-functions-islowercase
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 557694a5bba932a19610243bcd1aceb8dc9720d4706359b9a168663203326a9e
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# isLowerCase

## [](#islowercase1)isLowerCase(String): Boolean

`text`​ に小文字のみが含まれるかどうかを確認します。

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
import isLowerCase from dw::core::Strings
output application/json
---
{
  "a": isLowerCase(null),
  "b": isLowerCase(""),
  "c": isLowerCase("  "),
  "d": isLowerCase("abc"),
  "e": isLowerCase("aBC"),
  "f": isLowerCase("a c"),
  "g": isLowerCase("a1c"),
  "h": isLowerCase("a/c")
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

## [](#islowercase2)isLowerCase(Null): Boolean

`isLowerCase`​ を ​`null`​ 値に使用できるようにするヘルパー関数。
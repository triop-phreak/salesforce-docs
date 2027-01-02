---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3c7dc306861c4fc363c2bf7a34924246cda144a524d63aca82f731139d8e3588
title: isNumeric
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-strings-functions-isnumeric.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-strings-functions-isnumeric
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 60025b8b1e32206e3029c6b4d96ccbb9c26754646b9a2745f9eeadf54ee50618
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# isNumeric

## [](#isnumeric1)isNumeric(String): Boolean

`text`​ に Unicode 数字のみが含まれるかどうかを確認します。

小数点は Unicode 数字ではないため、false が返されます。 このメソッドでは先頭の記号 (プラスまたはマイナス) は許可されません。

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
import isNumeric from dw::core::Strings
output application/json
---
{
  "a": isNumeric(null),
  "b": isNumeric(""),
  "c": isNumeric("  "),
  "d": isNumeric("123"),
  "e": isNumeric("१२३"),
  "f": isNumeric("12 3"),
  "g": isNumeric("ab2c"),
  "h": isNumeric("12-3"),
  "i": isNumeric("12.3"),
  "j": isNumeric("-123"),
  "k": isNumeric("+123")
}
```

#### [](#出力)出力

```JSON
{
  "a": false,
  "b": false,
  "c": false,
  "d": true,
  "e": true,
  "f": false,
  "g": false,
  "h": false,
  "i": false,
  "j": false,
  "k": false
}
```

## [](#isnumeric2)isNumeric(Null): Boolean

`isNumeric`​ を ​`null`​ 値に使用できるようにするヘルパー関数。
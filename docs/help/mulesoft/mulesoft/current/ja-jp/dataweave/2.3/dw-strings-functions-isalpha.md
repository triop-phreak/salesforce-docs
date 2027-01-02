---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7f5de500b2d48051444108d34f1f8b8baefed3e659b7e4ffc536f30c18835837
title: isAlpha
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-strings-functions-isalpha.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-strings-functions-isalpha
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c55e25141693e72ca901431026828121768cc367da24ae25c8d92c34f524d987
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# isAlpha

## [](#isalpha1)isAlpha(String): Boolean

`text`​ に Unicode 数字のみが含まれるかどうかを確認します。小数点は Unicode 数字ではないため、​`false`​ が返されます。

このメソッドでは先頭の記号 (プラスまたはマイナス) は許可されません。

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
import isAlpha from dw::core::Strings
output application/json
---
{
  "a": isAlpha(null),
  "b": isAlpha(""),
  "c": isAlpha("  "),
  "d": isAlpha("abc"),
  "e": isAlpha("ab2c"),
  "f": isAlpha("ab-c")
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
  "f": false
}
```

## [](#isalpha2)isAlpha(Null): Boolean

`isAlpha`​ を ​`null`​ 値に使用できるようにするヘルパー関数。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9776fe7fc745b16f399243c461c0bb4207e8fe55c2c8032e940a66d7434d3c28
title: isAlpha
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-strings-functions-isalpha.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-strings-functions-isalpha
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3ce26c1d4ad83a1f3cff247033dca9746cd7887bddb53ab10fca61acea3628f3
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# isAlpha

## [](#isalpha1)isAlpha(text: String): Boolean

`text`​ に Unicode 数字のみが含まれるかどうかを確認します。小数点は Unicode 数字ではないため、​`false`​ が返されます。

このメソッドでは先頭の記号 (プラスまたはマイナス) は許可されません。

_DataWeave バージョン 2.2.0 で導入されました。_​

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

次の例では、さまざまな入力とサイズでの ​`isAlpha`​ の動作を示します。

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

## [](#isalpha2)isAlpha(text: Null): Boolean

`isAlpha`​ を ​`null`​ 値に使用できるようにするヘルパー関数。

_DataWeave バージョン 2.2.0 で導入されました。_​
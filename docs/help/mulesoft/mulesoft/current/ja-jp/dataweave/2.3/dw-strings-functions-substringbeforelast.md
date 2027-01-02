---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a5f415e26d9cb65b26d1d20d1829525fb84250cd0c82983c2417446ad9c0f16f
title: substringBeforeLast
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-strings-functions-substringbeforelast.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-strings-functions-substringbeforelast
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f3f0aacda1adad7c35258bac403822eaaacd8234252c5ad9407035c8d3303525
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# substringBeforeLast

## [](#substringbeforelast1)substringBeforeLast(String, String): String

区切り文字の最後の出現位置より前にあるサブ文字列を取得します。区切り文字は返されません。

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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>separator</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">検索対象の文字列。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力とサイズでの ​`substringBeforeLast`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
{
  "a": substringBeforeLast(null, "'"),
  "b": substringBeforeLast("", "-"),
  "c": substringBeforeLast("abc", "b"),
  "d": substringBeforeLast("abcba", "b"),
  "e": substringBeforeLast("abc", "d"),
  "f": substringBeforeLast("abc", "")
}
```

#### [](#出力)出力

```JSON
{
  "a": null,
  "b": "",
  "c": "a",
  "d": "abc",
  "e": "",
  "f": "ab"
}
```

## [](#substringbeforelast2)substringBeforeLast(Null, String): Null

`substringBeforeLast`​ を ​`null`​ 値に使用できるようにするヘルパー関数。
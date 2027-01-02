---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 84fb0fa234f16cc1883b8794492900d1b957b5a7984747e6955b3ec1469272b1
title: substringAfter
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-strings-functions-substringafter.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-strings-functions-substringafter
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c2203e7fd8a4ddbf631b7105c12f363ef7b775828fb14499b4fa6ebc079903c5
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# substringAfter

## [](#substringafter1)substringAfter(String, String): String

区切り文字の最初の出現位置より後にあるサブ文字列を取得します。区切り文字は返されません。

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

次の例では、さまざまな入力とサイズでの ​`substringAfter`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
{
  "a": substringAfter(null, "'"),
  "b": substringAfter("", "-"),
  "c": substringAfter("abc", "b"),
  "d": substringAfter("abcba", "b"),
  "e": substringAfter("abc", "d"),
  "f": substringAfter("abc", "")
}
```

#### [](#出力)出力

```JSON
{

  "a": null,
  "b": "",
  "c": "c",
  "d": "cba",
  "e": "",
  "f": "bc"
}
```

## [](#substringafter2)substringAfter(Null, String): Null

`substringAfter`​ を ​`null`​ 値に使用できるようにするヘルパー関数。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 86c0bdcd0e08ccf21883bd2ba7fbd1478fa3069d1e3773321f90db4ee2536c1c
title: substringBefore
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-strings-functions-substringbefore.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-strings-functions-substringbefore
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c580ed70dab86167f11835d5a6a823a2e57cf695d657691d50ce7a9aaa4cf588
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# substringBefore

## [](#substringbefore1)substringBefore(String, String): String

区切り文字の最初の出現位置より前にあるサブ文字列を取得します。区切り文字は返されません。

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

次の例では、さまざまな入力とサイズでの ​`substringBefore`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
{
  "a": substringBefore(null, "'"),
  "b": substringBefore("", "-"),
  "c": substringBefore("abc", "b"),
  "d": substringBefore("abc", "c"),
  "e": substringBefore("abc", "d"),
  "f": substringBefore("abc", "")
}
```

#### [](#出力)出力

```JSON
{
  "a": null,
  "b": "",
  "c": "a",
  "d": "ab",
  "e": "",
  "f": ""
}
```

## [](#substringbefore2)substringBefore(Null, String): Null

`substringBefore`​ を ​`null`​ 値に使用できるようにするヘルパー関数。
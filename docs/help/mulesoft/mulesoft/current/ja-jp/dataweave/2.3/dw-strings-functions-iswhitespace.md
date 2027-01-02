---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f8f56a54115c3a55ce4a2912b6120af64cfe659a2247c7fba293a52a5f8c96b7
title: isWhitespace
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-strings-functions-iswhitespace.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-strings-functions-iswhitespace
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f54a5787b7d7304bd0790279a2450ee70d90671a8594980fe949f67466e99340
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# isWhitespace

## [](#iswhitespace1)isWhitespace(String): Boolean

`text`​ に空白のみが含まれるかどうかを確認します。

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

次の例では、さまざまな入力とサイズでの ​`isWhitespace`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import isWhitespace from dw::core::Strings
output application/json
---
{
  "a": isWhitespace(null),
  "b": isWhitespace(""),
  "c": isWhitespace("  "),
  "d": isWhitespace("abc"),
  "e": isWhitespace("ab2c"),
  "f": isWhitespace("ab-c")
}
```

#### [](#出力)出力

```JSON
{
  "a": false,
  "b": true,
  "c": true,
  "d": false,
  "e": false,
  "f": false
}
```

## [](#iswhitespace2)isWhitespace(Null): Boolean

`isWhitespace`​ を ​`null`​ 値に使用できるようにするヘルパー関数。
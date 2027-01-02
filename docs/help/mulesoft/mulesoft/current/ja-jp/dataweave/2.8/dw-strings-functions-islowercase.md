---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6c4f84031fb890028b3faf0c7f446583b8f8c16e7c48b717eff2dffcc9dd45a3
title: isLowerCase
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-strings-functions-islowercase.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-strings-functions-islowercase
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3f287e0c5ee8e9d47d52b0cb95967849e3bf08e4de5dd627b773860a178364b8
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# isLowerCase

## [](#islowercase1)isLowerCase(text: String): Boolean

`text`​ に小文字のみが含まれるかどうかを確認します。

_DataWeave バージョン 2.2.0 で導入されました。_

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>text</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力文字列。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力とサイズでの ​`isLowerCase`​ の動作を示します。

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

## [](#islowercase2)isLowerCase(text: Null): Boolean

`isLowerCase`​ を ​`null`​ 値に使用できるようにするヘルパー関数。

_DataWeave バージョン 2.2.0 で導入されました。_
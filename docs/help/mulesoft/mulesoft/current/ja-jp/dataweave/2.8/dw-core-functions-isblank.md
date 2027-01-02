---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c682af57db628f490ba11fa8a4058cd7f88076eee8bd384579f349b3f5136eb8
title: isBlank
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-core-functions-isblank.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-core-functions-isblank
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c89f436b31e8627ed0da8c75eb2355a653617f042cc20050c33f1795a92d6841
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# isBlank

## [](#isblank1)isBlank(text: String | Null): Boolean

特定の文字列が空 (​`""`​) か、完全に空白で構成されているか、​`null`​ の場合は、​`true`​ を返します。それ以外の場合、関数は ​`false`​ を返します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">評価する入力文字列。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、特定の値が空白かどうかを示します。また、​`not`​ および ​`!`​ 演算子を使用して、値が空白でないことを確認します。 `!`​ 演算子は Dataweave 2.2.0 からサポートされるようになりました。​`!`​ は、Mule 4.2 以降のバージョンでのみ使用してください。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output  application/json
var someString = "something"
var nullString = null
---
{
  // checking if the string is blank
  "emptyString" : isBlank(""),
  "stringWithSpaces" : isBlank("      "),
  "textString" : isBlank(someString),
  "somePayloadValue" : isBlank(payload.nonExistingValue),
  "nullString" : isBlank(nullString),

  // checking if the string is not blank
  "notEmptyTextString" : not isBlank(" 1234"),
  "notEmptyTextStringTwo" : ! isBlank("")
}
```

#### [](#出力)出力

```JSON
{
  "emptyString": true,
  "stringWithSpaces": true,
  "textString": false,
  "somePayloadValue": true,
  "nullString": true,
  "notEmptyTextString": true,
  "notEmptyTextStringTwo": false
}
```
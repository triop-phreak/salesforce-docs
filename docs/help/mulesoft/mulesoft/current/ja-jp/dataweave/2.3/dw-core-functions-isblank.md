---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5fd7112c20f1edf210f5489dbacd21e9a8744fe30e825cd97e3fc62d1e97f4e7
title: isBlank
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-core-functions-isblank.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-core-functions-isblank
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b6215e6aac5b593b0b34f6ce2bf8f984427c25e0b4639367144090bb8416d3a5
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# isBlank

## [](#isblank1)isBlank(String | Null): Boolean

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>text</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">評価する入力文字列。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、特定の値が空白かどうかを示します。また、​`not`​ および ​`!`​ 演算子を使用して、値が空白でないことを確認します。

`!`​ 演算子は Dataweave 2.2.0 からサポートされるようになりました。​`!`​ は、Mule 4.2 以降のバージョンでのみ使用してください。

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
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0b93ee57f8611bdc9d3fcff8e1941978c6e96cf921bd2609659be87d9d33119c
title: upper
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-core-functions-upper.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-core-functions-upper
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7f79863ce476ca98d66fd179e4b0eb952cf5e2d3b10e7c8591a601ba9c338b6e
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# upper

## [](#upper1)upper(text: String): String

指定された文字列を大文字で返します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">大文字に変換する文字列。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、小文字を大文字に変換します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output application/json
---
{ "name" : upper("mulesoft") }
```

#### [](#出力)出力

```JSON
{ "name": "MULESOFT" }
```

## [](#upper2)upper(value: Null): Null

`upper`​ を ​`null`​ 値に使用できるようにするヘルパー関数。
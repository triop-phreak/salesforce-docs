---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 62283cfc0892cd9da7c2e9af97c4f0acf6bb6fc19c4c0363de9188ec504e0932
title: dasherize
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-strings-functions-dasherize.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-strings-functions-dasherize
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a22ebab98cd05e6f6bf586628b841d46f866606b8a5c678928b8269322f6532a
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# dasherize

## [](#dasherize1)dasherize(text: String): String

文字列内のスペース、アンダースコア、キャメルケースをダッシュ (ハイフン) に置き換えます。

スペース、アンダースコア、キャメルケースが存在しない場合、出力は入力と一致します。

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

次の例では、入力のスペース、アンダースコア、キャメルケースを置き換えます。 入力「customer」は、出力で変更されていません。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
{
  "a" : dasherize("customer"),
  "b" : dasherize("customer_first_name"),
  "c" : dasherize("customer NAME"),
  "d" : dasherize("customerName")
}
```

#### [](#出力)出力

```JSON
{
  "a": "customer",
  "b": "customer-first-name",
  "c": "customer-name",
  "d": "customer-name"
}
```

## [](#dasherize2)dasherize(text: Null): Null

`dasherize`​ を ​`null`​ 値に使用できるようにするヘルパー関数。
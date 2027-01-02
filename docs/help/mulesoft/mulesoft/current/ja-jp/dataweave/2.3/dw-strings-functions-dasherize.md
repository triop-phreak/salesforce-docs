---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 109d42e3838c2671f84a6c0d51a92551b44c7dc946dc6553bd80eed870c9640e
title: dasherize
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-strings-functions-dasherize.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-strings-functions-dasherize
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 41048fe6075ee2f4243d5dab6ac05b1ae70dcfa4460b9d59a8356d7d3ebb5a5c
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# dasherize

## [](#dasherize1)dasherize(String): String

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

## [](#dasherize2)dasherize(Null): Null

`dasherize`​ を ​`null`​ 値に使用できるようにするヘルパー関数。
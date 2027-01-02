---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2c6006c7747487b132d221ce5f21ba4e228db73c71ade488cca75c83a7f2af1c
title: capitalize
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-strings-functions-capitalize.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-strings-functions-capitalize
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 03ea187dae5cb7d090497ceb7da485b470e626b468e73eb7181dd5ac96a4e982
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# capitalize

## [](#capitalize1)capitalize(String): String

文字列内の各単語の先頭を大文字にします。

この関数は、アルファベット以外のすべての文字を区切り文字として扱い、アンダースコアをスペースに置き換えます。たとえば、​`capitalize("a*s_b’s")`​ は ​`"A*S B’S"`​ になります。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">先頭を大文字にする文字列。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、文字列セットの単語の先頭を大文字にします。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
{
  "a" : capitalize("customer"),
  "b" : capitalize("customer_first_name"),
  "c" : capitalize("customer NAME"),
  "d" : capitalize("customerName"),
  "e" : capitalize("a*s_b’s")
}
```

#### [](#出力)出力

```JSON
{
  "a": "Customer",
  "b": "Customer First Name",
  "c": "Customer Name",
  "d": "Customer Name",
  "e": "A*S B’S"
}
```

## [](#capitalize2)capitalize(Null): Null

`capitalize`​ を ​`null`​ 値に使用できるようにするヘルパー関数。
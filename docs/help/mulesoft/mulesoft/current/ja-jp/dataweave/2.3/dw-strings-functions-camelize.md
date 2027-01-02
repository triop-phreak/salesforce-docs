---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 94f99a398723cf7982a7be13f8d8c16c596d5a0fd95b5911892541545bd6e811
title: camelize
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-strings-functions-camelize.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-strings-functions-camelize
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4cfd66e37a929643f622ed3f7329742607237bc461d0b211567c123235c903b6
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# camelize

## [](#camelize1)camelize(String): String

文字列内のアンダースコアに基づいて、キャメルケースの文字列を返します。

文字列の先頭のアンダースコアを含め、すべてのアンダースコアを削除します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">キャメルケースに変換する文字列。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、アンダースコアを含む文字列をキャメルケースに変換します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
{
  "a" : camelize("customer_first_name"),
  "b" : camelize("_name_starts_with_underscore")
}
```

#### [](#出力)出力

```JSON
{
   "a": "customerFirstName",
   "b": "nameStartsWithUnderscore"
 }
```

## [](#camelize2)camelize(Null): Null

`camelize`​ を ​`null`​ 値に使用できるようにするヘルパー関数。
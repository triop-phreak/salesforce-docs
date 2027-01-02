---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a3017c6512c665f6ee79801899878b010da3736d47b048b0e563c0f407aebdb8
title: endsWith
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-core-functions-endswith.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-core-functions-endswith
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 37a4f9b029dbd0cc3086e07f376a4227299cae0d4d24cfc5151c0d9e24a51cc1
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# endsWith

## [](#endswith1)endsWith(String, String): Boolean

文字列が指定されたサブ文字列で終了する場合は ​`true`​、それ以外の場合は ​`false`​ を返します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">入力文字列 (​<code>String</code>​ (文字列))。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>suffix</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力文字列の末尾で検索するサフィックス文字列。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、「Mariano」の末尾にある「no」 (「to」ではない) を検索します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output application/json
---
[ "Mariano" endsWith "no", "Mariano" endsWith "to" ]
```

#### [](#出力)出力

```JSON
[ true, false ]
```
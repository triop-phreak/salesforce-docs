---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ac40024b61a433ab0057b16880021e73b95d67ac87a439b27a3ca9ffa26f0d36
title: isEmpty
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-core-functions-isempty.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-core-functions-isempty
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 04919fed1f602a2bf6bb6d58847e179f5184194d24ca4f0bf764859d2695949f
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# isEmpty

## [](#isempty1)isEmpty(elements: Array<Any>): Boolean

特定の入力値が空の場合は ​`true`​、それ以外の場合は ​`false`​ を返します。

このバージョンの ​`isEmpty`​ は、配列で動作します。その他のバージョンは、文字列またはオブジェクトで動作し、null 値を処理します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>elements</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">評価する入力配列。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、入力配列が空かどうかを示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output application/json
---
[ isEmpty([]), isEmpty([1]) ]
```

#### [](#出力)出力

```JSON
[ true, false ]
```

## [](#isempty2)isEmpty(value: String): Boolean

入力文字列が空の場合は ​`true`​、それ以外の場合は ​`false`​ を返します。

### [](#パラメーター-2)パラメーター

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>value</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">評価する文字列。</p></td>
</tr>
</tbody>
</table>

### [](#例-2)例

次の例では、入力文字列が空かどうかを示します。

#### [](#ソース-2)ソース

```DataWeave
%dw 2.0
output application/json
---
[ isEmpty(""), isEmpty("DataWeave") ]
```

#### [](#出力-2)出力

```JSON
[ true, false ]
```

## [](#isempty3)isEmpty(value: Object): Boolean

特定のオブジェクトが空の場合は ​`true`​、それ以外の場合は ​`false`​ を返します。

### [](#パラメーター-3)パラメーター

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>value</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">評価するオブジェクト。</p></td>
</tr>
</tbody>
</table>

### [](#例-3)例

次の例では、入力オブジェクトが空かどうかを示します。

#### [](#ソース-3)ソース

```DataWeave
%dw 2.0
output application/json
---
[ isEmpty({}), isEmpty({name: "DataWeave"}) ]
```

#### [](#出力-3)出力

```JSON
[ true, false ]
```

## [](#isempty4)isEmpty(value: Null): true

入力が ​`null`​ の場合は ​`true`​ を返します。

### [](#パラメーター-4)パラメーター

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>value</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この場合は ​<code>null</code>​ が値です。</p></td>
</tr>
</tbody>
</table>

### [](#例-4)例

次の例では、入力が ​`null`​ かどうかを示します。

#### [](#ソース-4)ソース

```DataWeave
%dw 2.0
output application/json
---
{ "nullValue" : isEmpty(null) }
```

#### [](#出力-4)出力

```JSON
{ "nullValue": true }
```
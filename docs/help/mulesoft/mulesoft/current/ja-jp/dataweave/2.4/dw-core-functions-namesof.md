---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a9833a64e35e53cee3349c4cabd7c08869130dd20396859aea02735bd058b83d
title: namesOf
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-core-functions-namesof.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-core-functions-namesof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5c86564241470d67248af236039ef513bf48ab57e864474a50ebdb9fc38a154b
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# namesOf

## [](#namesof1)namesOf(obj: Object): Array<String>

特定のオブジェクト内のすべてのキーの名前が含まれる文字列の配列を返します。

_DataWeave バージョン 2.3.0 で導入されました。_​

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>obj</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">評価するオブジェクト。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、入力オブジェクト内のキー - 値ペアからのキーを返します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output application/json
---
{ "namesOf" : namesOf({ "a" : true, "b" : 1}) }
```

#### [](#出力)出力

```JSON
{ "namesOf" : ["a","b"] }
```

## [](#namesof2)namesOf(obj: Null): Null

`namesOf`​ を ​`null`​ 値に使用できるようにするヘルパー関数。

_DataWeave バージョン 2.4.0 で導入されました。_​
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3d7e41450fb52ddff6c10e1e4cfeeed7e91abc0074b7f3df43ead1c012af08cc
title: filterObject
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-core-functions-filterobject.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-core-functions-filterobject
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 09d8732ea1726f92d7129c168343a5c67fdcc53a1de217f52e296a51bb6af222
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# filterObject

## [](#filterobject1)filterObject<K, V>(@StreamCapable value: { (K)?: V }, criteria: (value: V, key: K, index: Number) -> Boolean): { (K)?: V }

オブジェクト内のキー-値ペアのリストを反復処理し、一致するオブジェクトのみを返す式を適用することで、残りを出力から除外します。

式は ​`true`​ または ​`false`​ を返す必要があります。オブジェクトのキー、値、またはインデックスに対して式が ​`true`​ を返した場合、そのオブジェクトは出力に取得されます。これらのいずれかに対して式が ​`false`​ を返した場合、そのオブジェクトは出力から除外されます。一致する値がない場合、出力配列は空になります。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>value</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">評価する取得元オブジェクト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>criteria</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オブジェクトの ​<code>value</code>​、​<code>key</code>​、または ​<code>index</code>​ を選択するブール式。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、オブジェクトの値が ​`"apple"`​ と等しい場合にそのオブジェクトを出力します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output application/json
---
{"a" : "apple", "b" : "banana"} filterObject ((value) -> value == "apple")
```

#### [](#出力)出力

```JSON
{ "a": "apple" }
```

### [](#例-2)例

次の例では、キーが「letter」で開始するオブジェクトのみを出力します。DataWeave ​`startsWith`​ 関数は ​`true`​ または ​`false`​ を返します。キーの代わりに匿名パラメーターを使用して式を記述することができます (​`((value, key) → key startsWith "letter")`​: ($$ startsWith "letter")\`)。

#### [](#ソース-2)ソース

```DataWeave
%dw 2.0
output application/json
---
{"letter1": "a", "letter2": "b", "id": 1} filterObject ((value, key) -> key startsWith "letter")
```

#### [](#出力-2)出力

```JSON
{ "letter1": "a", "letter2": "b" }
```

### [](#例-3)例

次の例では、インデックスが 1 未満の、配列内のオブジェクトのみを出力します。1 番目のオブジェクトは常にこれに該当します。インデックスの代わりに匿名パラメーターを使用して式を記述することができます (​`((value, key, index) → index < 1)`​: `($$$ < 1)`​)。

#### [](#ソース-3)ソース

```DataWeave
%dw 2.0
output application/json
---
{ "1": "a", "2": "b", "3": "c"} filterObject ((value, key, index) -> index < 1)
```

#### [](#出力-3)出力

```json
{ "1": "a" }
```

### [](#例-4)例

次の例では、入力 JSON オブジェクト内の ​`null`​ 以外の値のみを含むオブジェクトを出力します。

#### [](#ソース-4)ソース

```DataWeave
%dw 2.0
output application/json
var myObject = {
    str1 : "String 1",
    str2 : "String 2",
    str3 : null,
    str4 : "String 4",
}
---
myObject filterObject $ != null
```

#### [](#出力-4)出力

```json
{
  "str1": "String 1",
  "str2": "String 2",
  "str4": "String 4"
}
```

## [](#filterobject2)filterObject(value: Null, criteria: (value: Nothing, key: Nothing, index: Nothing) -> Any): Null

`filterObject`​ を ​`null`​ 値に使用できるようにするヘルパー関数。
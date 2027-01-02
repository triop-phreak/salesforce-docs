---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 27b2fd6fe4d60eab24fff96514b0d398896e4438303f973820b45c036005e30e
title: update
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.5/dw-values-functions-update.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.5/dw-values-functions-update
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d18e804e3f9f6cf54592ec8251ddd292771e6b52223bea4182c33a8bde57f0cd
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.5"
latest: false
---
# update

## [](#update1)update(objectValue: Object, fieldName: String): UpdaterValueProvider<Object>

この ​`update`​ 関数は、指定された文字列値でオブジェクトの項目を更新します。

この関数は、指定された項目と値を含む新しいオブジェクトを返します。

_DataWeave バージョン 2.2.2 で導入されました。_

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>objectValue</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">更新するオブジェクト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>fieldName</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">項目の名前を提供する文字列。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、指定された値でオブジェクト ​`{name: "Mariano"}`​ の ​`name`​ 項目を更新します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import * from dw::util::Values
output application/json
---
{name: "Mariano"} update "name" with "Data Weave"
```

#### [](#出力)出力

```Json
{
  "name": "Data Weave"
}
```

## [](#update2)update(objectValue: Object, fieldName: PathElement): UpdaterValueProvider<Object>

この ​`update`​ 関数は、指定された ​`PathElement`​ 値でオブジェクト項目を更新します。

この関数は、指定された項目と値を含む新しいオブジェクトを返します。

_DataWeave バージョン 2.2.2 で導入されました。_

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>objectValue</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">更新するオブジェクト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>fieldName</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">項目名を指定する ​<code>PathElement</code>​。</p></td>
</tr>
</tbody>
</table>

### [](#例-2)例

次の例では、オブジェクト ​`{name: "Mariano"}`​ の ​`name`​ 項目の値を更新します。これは ​`field("name")`​ を使用して ​`PathElement`​ を返し、それを ​`update`​ に渡します。​`with "Data Weave"`​ を使用して ​`name`​ の値 (​`Data Weave`​) を指定します。

#### [](#ソース-2)ソース

```DataWeave
%dw 2.0
import * from dw::util::Values
output application/json
---
{name: "Mariano"} update field("name") with "Data Weave"
```

#### [](#出力-2)出力

```Json
{
  "name": "Data Weave"
}
```

## [](#update3)update(arrayValue: Array, indexToUpdate: Number): UpdaterValueProvider<Array>

指定された値で配列インデックスを更新します。

この ​`update`​ 関数は、指定されたインデックスの値を変更する新しい配列を返します。

_DataWeave バージョン 2.2.2 で導入されました。_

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>objectValue</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">更新する配列。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>indexToUpdate</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">更新する配列のインデックス。インデックスは数値である必要があります。</p></td>
</tr>
</tbody>
</table>

### [](#例-3)例

次の例では、入力配列 ​`[1,2,3]`​ 内の値 ​`2`​ (インデックスは ​`1`​) を ​`5`​ に置き換えます。

#### [](#ソース-3)ソース

```DataWeave
%dw 2.0
import * from dw::util::Values
output application/json
---
[1,2,3] update 1 with 5
```

#### [](#出力-3)出力

```Json
[
   1,
   5,
   3
 ]
```

## [](#update4)update(arrayValue: Array, indexToUpdate: String): UpdaterValueProvider<Array>

この ​`update`​ 関数は、指定された文字列値で、指定された配列内のすべてのオブジェクトを更新します。

_DataWeave バージョン 2.2.2 で導入されました。_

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>objectValue</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">更新するオブジェクトの配列。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>indexToUpdate</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">更新する項目の名前を提供する文字列。</p></td>
</tr>
</tbody>
</table>

### [](#例-4)例

次の例では、オブジェクトの配列内の ​`role`​ 項目の値を更新します。

#### [](#ソース-4)ソース

```DataWeave
%dw 2.0
import * from dw::util::Values
output application/json
---
[{role: "a", name: "spiderman"}, {role: "b", name: "batman"}] update "role" with "Super Hero"
```

#### [](#出力-4)出力

```Json
[{
   "role": "Super Hero",
   "name": "spiderman"
 },
 {
   "role": "Super Hero",
   "name": "batman"
}]
```

## [](#update5)update(arrayValue: Array, indexToUpdate: PathElement): UpdaterValueProvider<Array>

この ​`update`​ 関数は、指定された ​`PathElement`​ 値で、指定された配列のインデックスを更新します。

この関数は、指定されたインデックスの位置に指定された値が含まれる新しい配列を返します。

_DataWeave バージョン 2.2.2 で導入されました。_

### [](#パラメーター-5)パラメーター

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>objectValue</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">更新する配列。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>indexToUpdate</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">更新する配列のインデックス。インデックスは ​<code>PathElement</code>​ として指定する必要があります。</p></td>
</tr>
</tbody>
</table>

### [](#例-5)例

次の例では、入力配列内の要素の値を更新します。これは ​`index(1)`​ を使用してインデックスを ​`PathElement`​ として返し、それを ​`update`​ に渡します。このインデックスの位置にある値 ​`2`​ を ​`5`​ に置き換えます。

#### [](#ソース-5)ソース

```DataWeave
%dw 2.0
import * from dw::util::Values
output application/json
---
[1,2,3] update index(1) with 5
```

#### [](#出力-5)出力

```Json
[
   1,
   5,
   3
 ]
```

## [](#update6)update(value: Array | Object | Null, path: Array<String | Number | PathElement>): UpdaterValueProvider<Array | Object | Null>

指定された値で、指定されたパスの位置にある値を更新します。

_DataWeave バージョン 2.2.2 で導入されました。_

### [](#パラメーター-6)パラメーター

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>objectValue</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">更新する値。配列、オブジェクト、または null 値を受け入れます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>path</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">更新するパス。パスは文字列、数値、または ​<code>PathElement</code>​ の配列である必要があります。</p></td>
</tr>
</tbody>
</table>

### [](#例-6)例

次の例では、ユーザーの名前を更新します。

#### [](#ソース-6)ソース

```DataWeave
%dw 2.0
import * from dw::util::Values
output application/json
---
{user: {name: "Mariano"}} update ["user", field("name")] with "Data Weave"
```

#### [](#出力-6)出力

```Json
{
   "user": {
     "name": "Data Weave"
   }
 }
```

### [](#例-7)例

この例では、いずれかの繰り返し項目を更新します。

#### [](#入力)入力

```XML
<users>
  <user>
    <name>Phoebe</name>
    <language>French</language>
  </user>
  <user>
    <name>Joey</name>
    <language>English</language>
  </user>
</users>
```

#### [](#ソース-7)ソース

```DataWeave
%dw 2.0
import * from dw::util::Values
output application/xml
---
payload update ["users", "user", "language"] with (if ($ == "English") "Gibberish" else $)
```

#### [](#出力-7)出力

```XML
<users>
  <user>
    <name>Phoebe</name>
    <language>French</language>
  </user>
  <user>
    <name>Joey</name>
    <language>Gibberish</language>
  </user>
</users>
```

## [](#update7)update(value: Null, toUpdate: Number | String | PathElement): UpdaterValueProvider<Null>

`update`​ を ​`null`​ 値に使用できるようにするヘルパー関数。

_DataWeave バージョン 2.2.2 で導入されました。_
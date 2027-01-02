---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6bdcc06c862fa41e630bfbf002fe3d89677178c49a3c8c54ed7a1da447079d4d
title: mask
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-values-functions-mask.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-values-functions-mask
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d463d0a339f9ada1971b37cfd1f85f17452a52731f18bd77e370d6ce740f93c2
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# mask

## [](#mask1)mask(value: Null, fieldName: String | Number | PathElement): (newValueProvider: (oldValue: Any, path: Path) -> Any) -> Null

`mask`​ を ​`null`​ 値に使用できるようにするヘルパー関数。

_DataWeave バージョン 2.2.2 で導入されました。_​

## [](#mask2)mask(value: Any, selector: PathElement): (newValueProvider: (oldValue: Any, path: Path) -> Any) -> Any

この ​`mask`​ 関数は、指定された条件に一致するすべての​_単純_​要素を置き換えます。

単純要素に子要素はありません。また、単純要素をオブジェクトまたは配列にすることはできません。

_DataWeave バージョン 2.2.2 で導入されました。_​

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
<td class="tableblock halign-left valign-top"><p class="tableblock">マスクで使用する値。値には任意の DataWeave 型を使用できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>selector</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>PathElement</code>​ セレクター。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例は、オブジェクトの配列内の ​`password`​ 項目の値をマスクする方法を示しています。これは ​`field("password")`​ を使用して ​`PathElement`​ を返し、それを ​`mask`​ に渡します。​`with "**"**`**​ を使用して、マスクで使用する値 (​**​) を指定します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output application/json
import * from dw::util::Values
---
[{name: "Peter Parker", password: "spiderman"}, {name: "Bruce Wayne", password: "batman"}] mask field("password") with "*****"
```

#### [](#出力)出力

```Json
[
   {
     "name": "Peter Parker",
     "password": "*****"
   },
   {
     "name": "Bruce Wayne",
     "password": "*****"
   }
 ]
```

## [](#mask3)mask(value: Any, fieldName: String): (newValueProvider: (oldValue: Any, path: Path) -> Any) -> Any

この ​`mask`​ 関数は、項目をその名前で選択します。

_DataWeave バージョン 2.2.2 で導入されました。_​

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
<td class="tableblock halign-left valign-top"><p class="tableblock">マスクで使用する値。値には任意の DataWeave 型を使用できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>fieldName</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">マスクする項目の名前を指定する文字列。</p></td>
</tr>
</tbody>
</table>

### [](#例-2)例

次の例は、入力内の項目の名前を使用してマスクを実行する方法を示しています。この値を持つすべての項目の値を変更します。

#### [](#ソース-2)ソース

```DataWeave
%dw 2.0
output application/json
import * from dw::util::Values
---
[{name: "Peter Parker", password: "spiderman"}, {name: "Bruce Wayne", password: "batman"}] mask "password" with "*****"
```

#### [](#出力-2)出力

```Json
[
   {
     "name": "Peter Parker",
     "password": "*****"
   },
   {
     "name": "Bruce Wayne",
     "password": "*****"
   }
 ]
```

## [](#mask4)mask(value: Any, i: Number): (newValueProvider: (oldValue: Any, path: Path) -> Any) -> Any

この ​`mask`​ 関数は、配列の要素をそのインデックスで選択します。

_DataWeave バージョン 2.2.2 で導入されました。_​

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
<td class="tableblock halign-left valign-top"><p class="tableblock">マスクする値。値には任意の DataWeave 型を使用できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>index</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">マスクするインデックス。インデックスは数値である必要があります。</p></td>
</tr>
</tbody>
</table>

### [](#例-3)例

次の例は、ネストされた配列内のすべての要素に対して ​`mask`​ がどのように動作するかを示しています。 インデックス ​`1`​ の位置にある各要素の値を ​`false`​ に変更します。

#### [](#ソース-3)ソース

```DataWeave
%dw 2.0
output application/json
import * from dw::util::Values
---
[[123, true], [456, true]] mask 1 with false
```

#### [](#出力-3)出力

```Json
[
   [
     123,
     false
   ],
   [
     456,
     false
   ]
 ]
```
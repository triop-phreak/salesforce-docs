---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0666f8fd09bab86281e1318fc189a71f37a1613f7e8a461bdd4b6f4431de428d
title: sizeOf
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.5/dw-core-functions-sizeof.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.5/dw-core-functions-sizeof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 444af45a0ffeb3ebb2727a0a70471252f58bad17d91be96daaa9731e4c37171f
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.5"
latest: false
---
# sizeOf

## [](#sizeof1)sizeOf(array: Array<Any>): Number

配列内の要素数を返します。配列が空の場合は ​`0`​ を返します。

このバージョンの ​`sizeOf`​ は、配列、または配列の配列を入力として使用します。 その他のバージョンは、オブジェクト、文字列、またはバイナリ値の配列で動作します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>array</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力配列。配列の要素には、サポートされる任意のデータ型を使用できます。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、入力配列内の要素数をカウントします。​`3`​ を返します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output application/json
---
sizeOf([ "a", "b", "c"])
```

#### [](#出力)出力

```JSON
3
```

### [](#例-2)例

次の例では、入力配列内の要素数を返します。

#### [](#ソース-2)ソース

```DataWeave
%dw 2.0
output application/json
---
{
  "arraySizes": {
     size3: sizeOf([1,2,3]),
     size2: sizeOf([[1,2,3],[4]]),
     size0: sizeOf([])
   }
}
```

#### [](#出力-2)出力

```JSON
{
   "arraySizes": {
     "size3": 3,
     "size2": 2,
     "size0": 0
   }
}
```

## [](#sizeof2)sizeOf(object: Object): Number

オブジェクト内のキー-値ペア数を返します。

この関数はオブジェクトの配列を受け入れます。入力オブジェクトが空の場合は ​`0`​ を返します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>object</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 つ以上のキー-値ペアを含む入力オブジェクト。</p></td>
</tr>
</tbody>
</table>

### [](#例-3)例

次の例では、入力オブジェクト内のキー-値ペア数をカウントし、​`2`​ を返します。

#### [](#ソース-3)ソース

```DataWeave
%dw 2.0
output application/json
---
sizeOf({a: 1, b: 2})
```

#### [](#出力-3)出力

```JSON
2
```

### [](#例-4)例

次の例では、オブジェクト内のキー-値ペア数をカウントします。

#### [](#ソース-4)ソース

```DataWeave
%dw 2.0
output application/json
---
{
   objectSizes : {
     sizeIs2: sizeOf({a:1,b:2}),
     sizeIs0: sizeOf({})
   }
}
```

#### [](#出力-4)出力

```JSON
{
  "objectSize": {
    "sizeIs2": 2,
    "sizeIs0": 0
  }
}
```

## [](#sizeof3)sizeOf(binary: Binary): Number

バイナリ値の配列内の要素数を返します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>binary</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">バイナリ値の入力配列。</p></td>
</tr>
</tbody>
</table>

### [](#例-5)例

次の例では、バイナリ値の配列のサイズを返します。

#### [](#ソース-5)ソース

```DataWeave
%dw 2.0
output application/json
---
sizeOf(["\u0000" as Binary, "\u0001" as Binary, "\u0002" as Binary])
```

#### [](#出力-5)出力

```JSON
3
```

## [](#sizeof4)sizeOf(text: String): Number

文字列内の文字数 (空白を含む) を返します。

文字列が空の場合は ​`0`​ を返します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>text</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力テキスト。</p></td>
</tr>
</tbody>
</table>

### [](#例-6)例

次の例では、入力文字列 ​`"abc"`​ 内の文字数を返します。

#### [](#ソース-6)ソース

```DataWeave
%dw 2.0
output application/json
---
sizeOf("abc")
```

#### [](#出力-6)出力

```JSON
3
```

### [](#例-7)例

次の例では、入力配列内の文字数を返します。文字列 ​`"my string"`​ 内の空白スペースはカウントされます。また、​`sizeOf("123" as Number)`​ では、​`123`​ が数値に強制変換されて文字列ではなくなるため、​`1`​ が返されます。

#### [](#ソース-7)ソース

```DataWeave
%dw 2.0
output application/json
---
{
  sizeOfSting2 : sizeOf("my string"),
  sizeOfEmptyString: sizeOf(""),
  sizeOfNumber : sizeOf("123" as Number)
}
```

#### [](#出力-7)出力

```JSON
{
  "sizeOfSting2": 9,
  "sizeOfEmptyString": 0,
  "sizeOfNumber": 1
}
```

## [](#sizeof5)sizeOf(n: Null): Null

`sizeOf`​ を ​`null`​ 値に使用できるようにするヘルパー関数。

_DataWeave バージョン 2.4.0 で導入されました。_
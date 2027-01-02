---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 21a5f13ff34efe34215039c4b48cd7e736957b414328bdbcf82e564867d76083
title: filter
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-core-functions-filter.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-core-functions-filter
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ea0ba03315dcb4648f55a94455209eaf3bc1fb4db4f2d58287889562cdfd2dac
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# filter

## [](#filter1)filter<T>(@StreamCapable items: Array<T>, criteria: (item: T, index: Number) -> Boolean): Array<T>

配列を反復処理し、一致する値を返す式を適用します。

式は ​`true`​ または ​`false`​ を返す必要があります。配列の値またはインデックスに対して式が ​`true`​ を返した場合、その値は出力配列に取得されます。 配列の値またはインデックスに対して式が ​`false`​ を返した場合、その項目は出力から除外されます。一致する値がない場合、出力配列は空になります。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>items</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">絞り込む配列。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>criteria</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>item</code>​ または ​<code>index</code>​ を選択するブール式。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、配列内で ​`2`​ より大きい値の配列を返します。

#### [](#ソース)ソース

```DataWeave
[9,2,3,4,5] filter (value, index) -> (value > 2)
```

#### [](#出力)出力

```JSON
[9,3,4,5]
```

### [](#例-2)例

次の例では、年齢が 30 歳以上のすべてのユーザーの配列を返します。 このスクリプトでは、ラムダ式内の各要素のデータにアクセスします。

#### [](#ソース-2)ソース

```DataWeave
%dw 2.0
---
[{name: "Mariano", age: 37}, {name: "Shoki", age: 30}, {name: "Tomo", age: 25}, {name: "Ana", age: 29}]
          filter ((value, index) -> value.age >= 30)
```

#### [](#出力-2)出力

```JSON
[
   {
     "name": "Mariano",
     "age": 37
   },
   {
     "name": "Shoki",
     "age": 30
   }
]
```

### [](#例-3)例

次の例では、​`1`​ より大きいインデックス (​`$$`​) で検出された、値が ​`5`​ 未満のすべての項目の配列を返します。これは、匿名関数で名前付きパラメーターを使用するのではなく、匿名パラメーターをセレクターとして使用しています。

#### [](#ソース-3)ソース

```DataWeave
%dw 2.0
output application/json
---
[9, 2, 3, 4, 5] filter (($$ > 1) and ($ < 5))
```

#### [](#出力-3)出力

```JSON
[3,4]
```

### [](#例-4)例

この例では、​`user`​ キーと ​`error`​ キーを使用するオブジェクトを含む JSON 配列を読み取り、​`filter`​ 関数を使用して、​`error`​ キーの値が ​`null`​ のオブジェクトのみを返します。

#### [](#ソース-4)ソース

```DataWeave
%dw 2.0
output application/json

var users = [
   {
      "user": {
         "name": "123",
         "lastName": "Smith"
      },
      "error": "That name doesn't exists"
   },
   {
      "user": {
         "name": "John",
         "lastName": "Johnson"
      },
      "error": null
   }
]
---
users filter ((item, index) -> item.error == null)
```

#### [](#出力-4)出力

```JSON
[
  {
    "user": {
      "name": "John",
      "lastName": "Johnson"
    },
    "error": null
  }
]
```

### [](#例-5)例

次の例では、JSON 配列を読み取り、​`filter`​ 関数を使用してアクティブな電話番号を抽出します。

#### [](#ソース-5)ソース

```DataWeave
%dw 2.0
output application/json
---
{
    id: payload.Id,
    markCode: payload.marketCode,
    languageCode: payload.languageCode,
    username: payload.profile.base.username,
    phoneNumber: (payload.profile.base.phone filter ($.activeInd == "Y" and $.primaryInd== "Y")).number default []
}
```

#### [](#入力)入力

```JSON
{
  "Id": "1184001100000000517",
  "marketCode": "US",
  "languageCode": "en-US",
  "profile": {
  "base": {
     "username": "TheMule",
     "activeInd": "R",
     "phone": [
       {
          "activeInd": "Y",
          "type": "mobile",
          "primaryInd": "Y",
          "number": "230678123"
       },
       {
         "activeInd": "N",
         "type": "mobile",
         "primaryInd": "N",
         "number": ""
       },
       {
          "activeInd": "Y",
          "type": "mobile",
          "primaryInd": "Y",
          "number": "154896523"
       }
      ]
    }
  }
 }
```

#### [](#出力-5)出力

```JSON
{
  "id": "1184001100000000517",
  "markCode": "US",
  "languageCode": "en-US",
  "username": "TheMule",
  "phoneNumber": [
    "230678123"
    "154896523"
  ]
}
```

## [](#filter2)filter(@StreamCapable text: String, criteria: (character: String, index: Number) -> Boolean): String

文字列を反復処理し、一致する値を返す式を適用します。

式は ​`true`​ または ​`false`​ を返す必要があります。配列の文字またはインデックスに対して式が ​`true`​ を返した場合、その文字は出力文字列に取得されます。 配列の文字またはインデックスに対して式が ​`false`​ を返した場合、その文字は出力から除外されます。一致する値がない場合、出力文字列は空になります。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>text</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">絞り込むテキスト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>criteria</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用する条件。</p></td>
</tr>
</tbody>
</table>

### [](#例-6)例

次の例では、​`filter`​ を使用して偶数番目にあるすべての文字を削除する方法を示しています。

#### [](#ソース-6)ソース

```DataWeave
%dw 2.0
output application/json
---
"hello world" filter ($$ mod 2) == 0
```

#### [](#出力-6)出力

```Json
"hlowrd"
```

## [](#filter3)filter(@StreamCapable value: Null, criteria: (item: Nothing, index: Nothing) -> Any): Null

`filter`​ を ​`null`​ 値に使用できるようにするヘルパー関数。
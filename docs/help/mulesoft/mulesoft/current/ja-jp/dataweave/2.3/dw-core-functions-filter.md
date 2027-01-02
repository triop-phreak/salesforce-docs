---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a490214d6c68bea459690ab7c35038578ac33e6a7916cb752ec92997835df73e
title: filter
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-core-functions-filter.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-core-functions-filter
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 13aae525c8aeb3b33fe46d948c8d7913ef433a23d9427a047bfd50c76df76eb8
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# filter

## [](#filter1)filter(Array<T>, (item: T, index: Number) -> Boolean): Array<T>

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>items</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">絞り込む配列。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>criteria</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>item</code>​ または ​<code>index</code>​ を選択するブール式。</p></td>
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

次の例では、​`2`​ より大きいインデックスで検出されたすべての値の配列を返します。

#### [](#ソース-2)ソース

```DataWeave
[9,2,3,4,5] filter ((value, index) -> (index > 2))
```

#### [](#出力-2)出力

```JSON
[4,5]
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

次の例では、JSON 配列を読み取り、​`filter`​ 関数を使用して有効な電話番号を抽出します。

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

#### [](#dataweave-スクリプト)DataWeave スクリプト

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

## [](#filter2)filter(Null, (item: Nothing, index: Nothing) -> Boolean): Null

`filter`​ を ​`null`​ 値に使用できるようにするヘルパー関数。
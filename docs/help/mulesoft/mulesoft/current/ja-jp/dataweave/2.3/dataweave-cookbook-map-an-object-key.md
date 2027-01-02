---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dca311ba989514c34b3484a01ea37547b734caa69b4630b441f9a2abf4ce2ebf
title: オブジェクトキーのマップ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dataweave-cookbook-map-an-object-key.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dataweave-cookbook-map-an-object-key
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4194efabb3ddfd2cd60352f64ea0459faf007d8c5710dd6470d8a313e42a4e4a
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# オブジェクトキーのマップ

この DataWeave 例では、​`mapObject`​ 関数を使用してオブジェクトの配列を反復処理し、指定された条件の値と一致する新しいオブジェクトを追加します。

開始する前に、DataWeave バージョン 2 (​`%dw 2.0`​) は Mule 4 アプリケーションを対象とすることに注意してください。Mule 3 アプリケーションの場合、Mule 3.9 ドキュメントセットの DataWeave バージョン 1 (​[`%dw 1.0`](#3.9@mule-runtime::dataweave-examples.adoc)​) の例を参照してください。他の Mule バージョンの場合は、目次の Mule Runtime バージョンセレクターを使用できます。

入力はシートが含まれる JSON オブジェクトで構成されています。すべてのシートの値 (たとえば、​`(sheet)1`​、​`(sheet)2`​) はオブジェクトの配列です。DataWeave スクリプトでは、シート番号が ​`append`​ オブジェクトの ​`Id`​ キーの値に等しい場合、別のオブジェクト ​`append`​ を最後の項目として一致するシート配列に追加します。 例では、​`fun extractNumber`​ 関数を使用してシートページ名 ​`pageName`​ からシート番号を抽出します。 続いて、DataWeave 関数の ​`mapObject`​ はルートのすべてのシートで反復され、​`extractNumber`​ が ​`append.Id`​ 値に一致する場合、この関数によって ​`append`​ オブジェクトが一致するシートオブジェクトに追加されます。

DataWeave スクリプト:

```dataweave
%dw 2.0
output application/json

var append =
    {
    "Id": "2",
    "Access": "4444",
    "Subteam": "1",
    }

fun extractNumber(pageName: Key) =
     (pageName as String match  /\(sheet\)([0-9]+)/)[1]
---
payload mapObject ((value, key, index) -> do {
        if(extractNumber(key) == append.Id)
            {(key): value << append}
         else
            {(key): value}
})
```

入力 JSON ペイロード:

```json
{
"(sheet)1": [
{
  "Id": 1.0,
  "Team": "Mule",
  "timestamp": "2019-09-26T16:37:54",
  "Access": 12431
}
],
"(sheet)2": [
{
  "Id": 2.0,
  "Team": "Max",
  "timestamp": "2019-09-26T16:37:54",
  "Access": 81243
},
{
  "Id": 2.0,
  "Team": "Max Mule",
  "timestamp": "2019-09-26T18:00:54",
  "Access": 67676
}
]
}
```

出力 JSON:

```json
{
  "(sheet)1": [
    {
      "Id": 1.0,
      "Team": "Mule",
      "timestamp": "2019-09-26T16:37:54",
      "Access": 12431
    }
  ],
  "(sheet)2": [
    {
      "Id": 2.0,
      "Team": "Max",
      "timestamp": "2019-09-26T16:37:54",
      "Access": 81243
    },
    {
      "Id": 2.0,
      "Team": "Max Mule",
      "timestamp": "2019-09-26T18:00:54",
      "Access": 67676
    },
    {
      "Id": "2",
      "Access": "4444",
      "Subteam": "1"
    }
  ]
}
```

## [](#関連する例)関連する例

- [DataWeave を使用したデータのマップ](https://docs.mulesoft.com/jp/dataweave/2.3/dataweave-cookbook-map)
- [オブジェクト要素の配列としてのマップ](https://docs.mulesoft.com/jp/dataweave/2.3/dataweave-cookbook-map-object-elements-as-an-array)
- [データの抽出](https://docs.mulesoft.com/jp/dataweave/2.3/dataweave-cookbook-extract-data)
- [XML から JSON への変換](https://docs.mulesoft.com/jp/dataweave/2.3/dataweave-cookbook-perform-basic-transformation)
- [キーの名前の変更](https://docs.mulesoft.com/jp/dataweave/2.3/dataweave-cookbook-rename-keys)

## [](#関連情報)関連情報

- [DataWeave の型](https://docs.mulesoft.com/jp/dataweave/2.3/dataweave-types)
- [DataWeave セレクター](https://docs.mulesoft.com/jp/dataweave/2.3/dataweave-selectors)
- [DataWeave の解説書](https://docs.mulesoft.com/jp/dataweave/2.3/dataweave-cookbook)
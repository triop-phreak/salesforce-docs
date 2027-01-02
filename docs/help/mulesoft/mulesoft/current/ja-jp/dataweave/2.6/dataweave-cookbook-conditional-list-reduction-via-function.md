---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5bfaabba51473d552f58cb587391227e43ea34e80dd909c6adebdcf46c740eb6
title: 関数を使用したリストの条件付き削減
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.6/dataweave-cookbook-conditional-list-reduction-via-function.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.6/dataweave-cookbook-conditional-list-reduction-via-function
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a2fac47ff85420d14b27fd584c047eaa2e5f5228ed5f9c78668a03c70d2b5576
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.6"
latest: false
---
# 関数を使用したリストの条件付き削減

この DataWeave の例では、入力をフラット化してシンプルにします。入力の各要素で、値がある場合にのみ ​`contentTypes`​ 項目を含めます。次に、このコンテンツをよりわかりやすい形式に再編成します。 開始する前に、Mule 4 アプリケーションでは DataWeave のバージョン 2.x が使用されることに注意してください。Mule 3 アプリケーションでの DataWeave については、​[DataWeave バージョン 1.2 の例](#1.2@dataweave::dataweave-examples.adoc)​を参照してください。 他の DataWeave バージョンの場合は、DataWeave の目次のバージョンセレクターを使用できます。

この例では、次の関数を使用します。

- 入力配列の各要素を調べる ​`map`​。
- `tags`​ 配列の複数の要素を 1 つの項目に集約する ​`reduce`​。
- (​`[0]`​ で) 各文字列の最初の部分のみを選択して 2 番目の部分を破棄するために「tags」配列の値を解析する ​`splitBy`​。
- 区切り文字としてカンマを使用して、これらの要素を 1 つの文字列に連結する ​`++`​。
- `contentTypes`​ 配列が 0 より大きい場合にのみ最後の項目を含める ​`if`​。

DataWeave スクリプト:

```dataweave
%dw 2.0
output application/json
fun reduceMapFor(data) = data reduce(($$ splitBy ":")[0] ++ "," ++ ($ splitBy ":")[0])
---
payload.results map
    {
        email: $.profile.email,
        name: $.profile.firstName,
        tags: reduceMapFor($.data.interests.tags[0]),
        (contenttypes: reduceMapFor($.data.interests.contenttypes[0])) if (sizeOf($.data.interests.contenttypes[0]) > 0)
    }
```

入力 JSON ペイロード:

```json
{
  "results": [
    {
      "profile": {
        "firstName": "john",
        "lastName": "doe",
        "email": "johndoe@demo.com"
      },
      "data": {
        "interests": [
          {
            "language": "English",
            "tags": [
              "digital-strategy:Digital Strategy",
              "innovation:Innovation"
            ],
            "contenttypes": []
          }
        ]
      }
    },
    {
      "profile": {
        "firstName": "jane",
        "lastName": "doe",
        "email": "janedoe@demo.com"
      },
      "data": {
        "interests": [
          {
            "language": "English",
            "tags": [
              "tax-reform:Tax Reform",
              "retail-health:Retail Health"
            ],
            "contenttypes": [
              "News",
              "Analysis",
              "Case studies",
              "Press releases"
            ]
          }
        ]
      }
    }
  ],
  "objectsCount": 2,
  "totalCount": 2,
  "statusCode": 200,
  "errorCode": 0,
  "statusReason": "OK"
}
```

出力 JSON:

```json
[
  {
    "email": "johndoe@demo.com",
    "name": "john",
    "tags": "digital-strategy,innovation"
  },
  {
    "email": "janedoe@demo.com",
    "name": "jane",
    "tags": "tax-reform,retail-health",
    "contenttypes": "News,Analysis,Case studies,Press releases"
  }
]
```

## [](#関連する例)関連する例

- [出力からの項目の除外](https://docs.mulesoft.com/jp/dataweave/2.6/dataweave-cookbook-exclude-field)
- [存在する項目の出力](https://docs.mulesoft.com/jp/dataweave/2.6/dataweave-cookbook-output-a-field-when-present)
- [定数ディレクティブの使用](https://docs.mulesoft.com/jp/dataweave/2.6/dataweave-cookbook-use-constant-directives)
- [リスト内のデータをフラット化する関数の定義](https://docs.mulesoft.com/jp/dataweave/2.6/dataweave-cookbook-define-function-to-flatten-list)
- [関数を引数として渡す](https://docs.mulesoft.com/jp/dataweave/2.6/dataweave-cookbook-pass-functions-as-arguments)

## [](#関連情報)関連情報

- [DataWeave セレクター](https://docs.mulesoft.com/jp/dataweave/2.6/dataweave-selectors)
- [DataWeave の解説書](https://docs.mulesoft.com/jp/dataweave/2.6/dataweave-cookbook)
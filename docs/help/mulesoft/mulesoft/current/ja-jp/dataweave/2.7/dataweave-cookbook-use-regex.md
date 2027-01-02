---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1b4e6ede9e43a8f5afa31c723332ded5e336d4409d28872c8a3bddf9821a7708
title: DataWeave での正規表現の使用
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.7/dataweave-cookbook-use-regex.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.7/dataweave-cookbook-use-regex
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e2a56bc079ec2290f4d6ac9343849910d6634c66ce29df63d659b6039c693818
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.7"
latest: false
---
# DataWeave での正規表現の使用

いくつかの DataWeave 関数は、引数として正規表現を受け入れます。これを使用して、一致を返したりチェックしたりできます。関数と変数を含む DataWeave 式を組み込んだ正規表現を作成することもできます。

開始する前に、Mule 4 アプリケーションでは DataWeave のバージョン 2.x が使用されることに注意してください。Mule 3 アプリケーションでの DataWeave については、​[DataWeave バージョン 1.2 の例](#1.2@dataweave::dataweave-examples.adoc)​を参照してください。 他の DataWeave バージョンの場合は、DataWeave の目次のバージョンセレクターを使用できます。

## [](#ex01)文字列から一致を返す

この例では、いくつかの DataWeave 関数で正規表現を使用して、入力変数「mycompany.com」との一致を返します。

- `contains`​ は、入力文字列の一部に一致する正規表現に基づいて ​`true`​ を返します。
- `find`​ は、入力文字列内の一致する場所を指定するインデックスの配列を返します。この関数は、入力文字列を文字列配列として扱います。
- `match`​ は、正規表現に一致するサブ文字列の配列を返します。
- `matches`​ は、正規表現が入力文字列と完全に一致するため ​`true`​ を返します。
- `replace`​ は、正規表現 ​`\..*m`​ に基づいて、入力文字列の ​`.com`​ を ​`.net`​ に変更する URL を返します。
- `scan`​ は、正規表現が一致するカンマ区切りのサブ文字列のサブ配列を返します。
- `splitBy`​ は、入力の ​`.`​ に基づいて入力文字列をサブ文字列の配列に分割します。

DataWeave スクリプト:

```dataweave
%dw 2.0
var myString = "mycompany.com"
output application/json
---
{
	"contains" : myString contains(/c.m/),
	"find" : myString find(/[m|n].|m$/),
	"match" : myString match(/([a-z]*).[a-z]*/),
	"matches" : myString matches(/([a-z]*).[a-z]*/),
	"replaceWith" : myString replace /\..*m/ with ".net",
	"scan" : myString scan(/([a-z]*).(com)/),
	"splitBy" : myString splitBy(/[.\/]/)
}
```

出力 JSON:

```json
{
  "contains": true,
  "find": [
    [
      0
    ],
    [
      4
    ],
    [
      7
    ],
    [
      12
    ]
  ],
  "match": [
    "mycompany.com",
    "mycompany"
  ],
  "matches": true,
  "replaceWith": "mycompany.net",
  "scan": [
    [
      "mycompany.com",
      "mycompany",
      "com"
    ]
  ],
  "splitBy": [
    "mycompany",
    "com"
  ]
}
```

関数のドキュメントについては、以下を参照してください。

- [contains](https://docs.mulesoft.com/jp/dataweave/2.7/dw-core-functions-contains)
- [find](https://docs.mulesoft.com/jp/dataweave/2.7/dw-core-functions-find)
- [match](https://docs.mulesoft.com/jp/dataweave/2.7/dw-core-functions-match)
- [matches](https://docs.mulesoft.com/jp/dataweave/2.7/dw-core-functions-matches)
- [replace](https://docs.mulesoft.com/jp/dataweave/2.7/dw-core-functions-replace)
- [scan](https://docs.mulesoft.com/jp/dataweave/2.7/dw-core-functions-scan)
- [splitby](https://docs.mulesoft.com/jp/dataweave/2.7/dw-core-functions-splitby)

## [](#ex02)正規表現での DataWeave 変数と関数の使用

この例は、DataWeave の連結関数 (​`++`​) を使用して正規表現を作成し、DataWeave 変数を正規表現に組み込みます。 この正規表現は「somebiz」を照合します。この例では、​`replace`​ と ​`with`​ を使用して「somebiz」を「abcd」に置き換えます。

DataWeave スクリプト:

```dataweave
%dw 2.0
var myCompany = { "name" : "biz" }
var myInputA = "somebiz-98765"
output application/json
---
{
  example: myInputA replace (("(^s.*e)" ++ myCompany.name) as Regex) with ("abcd")
}
```

出力 JSON:

```json
{
  "example": "abcd-98765"
}
```

## [](#関連情報)関連情報

- [Regex (正規表現) (dw::Core 型)](https://docs.mulesoft.com/jp/dataweave/2.7/dataweave-types#dw_type_regex)
- [Core 型 (dw::Core)](https://docs.mulesoft.com/jp/dataweave/2.7/dw-core-types)
- [DataWeave セレクター](https://docs.mulesoft.com/jp/dataweave/2.7/dataweave-selectors)
- [DataWeave の解説書](https://docs.mulesoft.com/jp/dataweave/2.7/dataweave-cookbook)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b0cec6d4923b41b86fb0473665e51a03f72029adf43ddd516a53127a603d2c5a
title: 存在する項目の出力
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.5/dataweave-cookbook-output-a-field-when-present.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.5/dataweave-cookbook-output-a-field-when-present
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a43350a5c5273cf1aa66f5384c046f98784b503df1c77d8c3c3b9c1b4a6de672
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.5"
latest: false
---
# 存在する項目の出力

この DataWeave の例では、入力の JSON 配列に存在する項目を出力します。配列の最初のオブジェクトには ​`"insurance"`​ が含まれていますが、2 番目のオブジェクトには含まれていません。XML 出力には、この構造が反映されています。 開始する前に、Mule 4 アプリケーションでは DataWeave のバージョン 2.x が使用されることに注意してください。Mule 3 アプリケーションでの DataWeave については、​[DataWeave バージョン 1.2 の例](#1.2@dataweave::dataweave-examples.adoc)​を参照してください。 他の DataWeave バージョンの場合は、DataWeave の目次のバージョンセレクターを使用できます。

この例では、次の関数を使用します。

- 入力配列内の各要素を調べる ​`map`​。
- どのような場合に ​`insurance`​ 項目を出力するのかを決定する ​`if($.insurance?)`​。

DataWeave スクリプト:

```dataweave
%dw 2.0
output application/xml
---
users: { (payload map
        user: {
          name: $.name,
          (insurance: $.insurance) if($.insurance?)
        } )
}
```

入力 JSON ペイロード:

```json
[
  {
    "name" : "Julian",
    "gender" : "Male",
    "age" : 41,
    "insurance": "Osde"
  },
  {
    "name" : "Mariano",
    "gender" : "Male",
    "age" : 33
  }
]
```

出力 XML:

```xml
<?xml version='1.0' encoding='US-ASCII'?>
<users>
  <user>
    <name>Julian</name>
    <insurance>Osde</insurance>
  </user>
  <user>
    <name>Mariano</name>
  </user>
</users>
```

## [](#関連する例)関連する例

- [DataWeave を使用したデータのマップ](https://docs.mulesoft.com/jp/dataweave/2.5/dataweave-cookbook-map)
- [出力からの項目の除外](https://docs.mulesoft.com/jp/dataweave/2.5/dataweave-cookbook-exclude-field)
- [XML タグへの属性の挿入](https://docs.mulesoft.com/jp/dataweave/2.5/dataweave-cookbook-insert-attribute)
- [関数を使用したリストの条件付き削減](https://docs.mulesoft.com/jp/dataweave/2.5/dataweave-cookbook-conditional-list-reduction-via-function)
- [型に応じた形式の変更](https://docs.mulesoft.com/jp/dataweave/2.5/dataweave-cookbook-format-according-to-type)

## [](#関連情報)関連情報

- [DataWeave の型](https://docs.mulesoft.com/jp/dataweave/2.5/dataweave-types)
- [DataWeave セレクター](https://docs.mulesoft.com/jp/dataweave/2.5/dataweave-selectors)
- [DataWeave の解説書](https://docs.mulesoft.com/jp/dataweave/2.5/dataweave-cookbook)
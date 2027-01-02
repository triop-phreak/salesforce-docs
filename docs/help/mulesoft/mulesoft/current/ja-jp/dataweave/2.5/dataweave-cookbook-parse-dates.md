---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bc99cb4a3f2e5a42efd6de5b17738672c8f373f16afe2a270206744f982bde40
title: DataWeave を使用した日付の解析
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.5/dataweave-cookbook-parse-dates.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.5/dataweave-cookbook-parse-dates
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f7d38a586a444c427d05858a54f74e828753567feb3f8e0d91f1abcad5d3ef1d
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.5"
latest: false
---
# DataWeave を使用した日付の解析

これらの DataWeave の例では、DataWeave ヘッダーで関数 (​`fun`​) を定義して、さまざまな日付形式内の日付区切り文字 (​`/`​、​`.`​、​`-`​) を正規化して、すべてで同じ区切り文字 (​`-`​) が使用されるようにします。 開始する前に、Mule 4 アプリケーションでは DataWeave のバージョン 2.x が使用されることに注意してください。Mule 3 アプリケーションでの DataWeave については、​[DataWeave バージョン 1.2 の例](#1.2@dataweave::dataweave-examples.adoc)​を参照してください。 他の DataWeave バージョンの場合は、DataWeave の目次のバージョンセレクターを使用できます。

この例では、次の関数を使用します。

- すべての日付を 1 つのパターンに一致させる ​`replace`​。
- `date`​ 要素を調べる ​`mapObject`​。スクリプトで正規化関数を各 ​`date`​ に適用します。
- 値のデータ型を特定の日付形式の Date (日付) 型に変更する ​`as`​ (2 番目の DataWeave スクリプト)。

## [](#例-string-文字列-型として日付を返す)例: String (文字列) 型として日付を返す

DataWeave スクリプト:

```dataweave
%dw 2.0
output application/xml
fun normalize(date) = (date) replace "/" with "-" replace "." with "-"
---
dates: (payload.dates mapObject {
    normalized_as_string: normalize($)
})
```

入力 XML ペイロード:

```xml
<dates>
  <date>26-JUL-16</date>
  <date>27/JUL/16</date>
  <date>28.JUL.16</date>
</dates>
```

出力 XML:

```xml
<?xml version='1.0' encoding='US-ASCII'?>
<dates>
  <normalized_as_string>26-JUL-16</normalized_as_string>
  <normalized_as_string>27-JUL-16</normalized_as_string>
  <normalized_as_string>28-JUL-16</normalized_as_string>
</dates>
```

## [](#例-date-日付-型として日付を返す)例: Date (日付) 型として日付を返す

DataWeave スクリプト:

```dataweave
%dw 2.0
output application/xml
fun normalize(date) = (date) replace "/" with "-" replace "." with "-"
---
// Outputs date values as Date types in the specified format
dates: (payload.dates mapObject {
    normalized_as_date: (normalize($) as Date {format: "d-MMM-yy"})
})
```

入力 XML ペイロード:

```xml
<dates>
  <date>26-JUL-16</date>
  <date>27/JUL/16</date>
  <date>28.JUL.16</date>
</dates>
```

出力 XML:

```xml
<?xml version='1.0' encoding='UTF-8'?>
<dates>
  <normalized_as_date>2016-07-26</normalized_as_date>
  <normalized_as_date>2016-07-27</normalized_as_date>
  <normalized_as_date>2016-07-28</normalized_as_date>
</dates>
```

## [](#関連する例)関連する例

- [日付の加算と減算](https://docs.mulesoft.com/jp/dataweave/2.5/dataweave-cookbook-add-and-subtract-time)
- [複数の入力の参照](https://docs.mulesoft.com/jp/dataweave/2.5/dataweave-cookbook-reference-multiple-inputs)

## [](#関連情報)関連情報

- [DataWeave の型](https://docs.mulesoft.com/jp/dataweave/2.5/dataweave-types)
- [DataWeave セレクター](https://docs.mulesoft.com/jp/dataweave/2.5/dataweave-selectors)
- [DataWeave の解説書](https://docs.mulesoft.com/jp/dataweave/2.5/dataweave-cookbook)
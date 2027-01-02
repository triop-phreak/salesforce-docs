---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f2e2bec6715e8b24d9f8393c53a410ba55ae4842ff9770fbc716109c328d4eb6
title: Convert String
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.1/toolbox-variable-handling-convert-string.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.1/toolbox-variable-handling-convert-string
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a8db877a056ba44e964369490c8067bebcde90aa0c58cfb37660e1e0efc606f5
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.1"
latest: false
---
# Convert String

この​_アクションステップ_​では、特定の文字列または変数をその他の変数型に変換し、新しい変数のセットとして使用できるようにします。

## [](#プロパティ)プロパティ

**Conversion Source (変換元)**​ 変換される文字列または変数。

**Regular Expression (正規表現)**​ 指定された変換元の特定の部分のみを使用するように正規表現を定義できます。たとえば、変換元が「Price: €200」で、整数変数として数値のみを使用する必要がある場合、正規表現 \[0-9\]+ を設定して変換元から数値を抽出できます。正規表現についての詳細は、​[「正規表現の使用」](https://docs.mulesoft.com/jp/rpa-builder/6.1/advanced-concepts-using-regular-expressions)​セクションを参照してください。

## [](#インバウンド変数)インバウンド変数

**Conversion Source (変換元)**​ 変換される文字列または変数。

**Regular Expression (正規表現)**​ 指定された変換元の特定の部分のみを使用するように正規表現を定義できます。たとえば、変換元が「Price: €200」で、整数変数として数値のみを使用する必要がある場合、正規表現 \[0-9\]+ を設定して変換元から数値を抽出できます。正規表現についての詳細は、​[「正規表現の使用」](https://docs.mulesoft.com/jp/rpa-builder/6.1/advanced-concepts-using-regular-expressions)​セクションを参照してください。

## [](#アウトバウンド変数)アウトバウンド変数

**AsBool**​ 論理値 (​_True_​ または ​_False_​) としての​_変換元_​。 入力変数が 0 未満 (⇐0) の数値か、文字列 true または True 以外の場合、​_False_​ が返されます。

**AsInt**​ 整数としての​_変換元_​。​_変換元_​に数値が含まれない場合、0 が返されます。それ以外の場合、​_変換元_​からの最初の連続する数字になります。浮動小数点数の場合、小数位は切り捨てられます。

**AsDouble**​ 浮動小数点数としての​_変換元_​。

**AsString**​ 文字列値としての​_変換元_​。
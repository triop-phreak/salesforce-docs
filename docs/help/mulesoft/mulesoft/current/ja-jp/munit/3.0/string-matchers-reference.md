---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6d5fc963145b965b8b534112ea916bd3dcd6cbd2ca9644d8b31ce4f231b2a7af
title: 文字列マッチャーリファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/munit/3.0/string-matchers-reference.md
canonical_url: https://docs.mulesoft.com/jp/munit/3.0/string-matchers-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2c4090146d046a950e37a3bc3eb48b32cc2582f1df726c9887eabca33a9403d8
description: MuleSoft Documentation Site
products:
  - MUnit
release: "3.0"
latest: false
---
# 文字列マッチャーリファレンス

## [](#containsstringstring)containsString(String)

指定した文字列が式に含まれていることを確認します。

例

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::containsString('example')]"/>
```

## [](#startswithstring)startsWith(String)

指定した文字列で式が開始されていることを確認します。

例

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::startsWith('exam')]"/>
```

## [](#endswithstring)endsWith(String)

指定した文字列で式が終了していることを確認します。

例

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::endsWith('ple')]"/>
```

## [](#isemptystring)isEmptyString()

式の長さがゼロであることを確認します。

例

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::isEmptyString()]"/>
```

## [](#isemptyornullstring)isEmptyOrNullString()

式が null、または式の長さがゼロであることを確認します。

例

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::isEmptyOrNullString()]"/>
```

## [](#equaltoignoringcasestring)equalToIgnoringCase(String)

式が、指定した文字列に等しい (大文字と小文字の区別なし) ことを確認します。

例

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::equalToIgnoringCase('example')]"/>
```

## [](#equaltoignoringwhitespacestring)equalToIgnoringWhiteSpace(String)

式が文字列に等しいことを確認します。ただし、先頭と末尾の空白を無視し、内側にあるすべての空白を 1 文字の空白に縮めます。

例

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::equalToIgnoringWhiteSpace('An Example')]"/>
```

## [](#stringcontainsinorderarraystring)stringContainsInOrder(Array<String>)

指定したすべてのサブ文字列がその順序に関係なく式に含まれていることを確認します。

例

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::stringContainsInOrder(['an', 'example'])]"/>
```

## [](#関連情報)関連情報

- [MUnit マッチャー](https://docs.mulesoft.com/jp/munit/3.0/munit-matchers)
- [コアマッチャーリファレンス](https://docs.mulesoft.com/jp/munit/3.0/core-matchers-reference)
- [比較可能マッチャーリファレンス](https://docs.mulesoft.com/jp/munit/3.0/comparable-matchers-reference)
- [イテラブルおよびマップマッチャーリファレンス](https://docs.mulesoft.com/jp/munit/3.0/iterable-map-matchers-reference)
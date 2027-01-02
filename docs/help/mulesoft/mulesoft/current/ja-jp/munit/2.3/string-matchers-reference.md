---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6c23ec55bceb8552374c07946f911fa1bf9125b881f32e8ec0cb2ff06fd21366
title: 文字列マッチャーリファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/munit/2.3/string-matchers-reference.md
canonical_url: https://docs.mulesoft.com/jp/munit/2.3/string-matchers-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 037a27b5f4616b6ed03da0ba27cb8537c19a2e00353188039e77a3635c31b5ca
description: MuleSoft Documentation Site
products:
  - MUnit
release: "2.3"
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

- [MUnit マッチャー](https://docs.mulesoft.com/jp/munit/2.3/munit-matchers)
- [コアマッチャーリファレンス](https://docs.mulesoft.com/jp/munit/2.3/core-matchers-reference)
- [比較可能マッチャーリファレンス](https://docs.mulesoft.com/jp/munit/2.3/comparable-matchers-reference)
- [イテラブルおよびマップマッチャーリファレンス](https://docs.mulesoft.com/jp/munit/2.3/iterable-map-matchers-reference)
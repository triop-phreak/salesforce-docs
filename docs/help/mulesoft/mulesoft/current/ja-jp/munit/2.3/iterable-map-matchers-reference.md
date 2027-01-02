---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 84f709b940caf5b75a994de4df8763999251b6bab179204fd70e03cbf1bf99b1
title: イテラブルおよびマップマッチャーリファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/munit/2.3/iterable-map-matchers-reference.md
canonical_url: https://docs.mulesoft.com/jp/munit/2.3/iterable-map-matchers-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 069a1da682aec02a2b0da0fe04de66350acdf6083ce93e0a6009c0954646110e
description: MuleSoft Documentation Site
products:
  - MUnit
release: "2.3"
latest: false
---
# イテラブルおよびマップマッチャーリファレンス

## [](#everyitemmatcher)everyItem(Matcher)

式のすべての要素が指定されたマッチャーと一致することを確認します。

例

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::everyItem(MunitTools::notNullValue())]"/>
```

例

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::everyItem(MunitTools::startsWith('a'))]"/>
```

## [](#hasitemobject)hasItem(Object)

式のいずれかの要素が指定されたマッチャーと一致することを確認します。

例

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::hasItem('example')]"/>
```

例

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::hasItem(MunitTools::startsWith('a'))]"/>
```

## [](#hassizematcherinteger)hasSize(Matcher|Integer)

式のサイズが指定されたマッチャーと一致することを確認します。

例

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::hasSize(MunitTools::greaterThan(2))]"/>
```

例

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::hasSize(5)]"/>
```

## [](#isempty)isEmpty()

式が空のコレクションであることを確認します。

例

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::isEmpty()]"/>
```

## [](#haskeymatcherstring)hasKey(Matcher|String)

式に指定されたマッチャーと一致するキーが含まれることを確認します。

例

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::hasKey(MunitTools::startsWith('a'))]"/>
```

例

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::hasKey('mykey')]"/>
```

## [](#hasvalueobject)hasValue(Object)

式に指定されたマッチャーと一致する値が含まれることを確認します。

例

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::hasValue('myvalue')]"/>
```

例

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::hasValue(MunitTools::startsWith('a'))]"/>
```

## [](#関連情報)関連情報

- [MUnit マッチャー](https://docs.mulesoft.com/jp/munit/2.3/munit-matchers)
- [コアマッチャーリファレンス](https://docs.mulesoft.com/jp/munit/2.3/core-matchers-reference)
- [文字列マッチャーリファレンス](https://docs.mulesoft.com/jp/munit/2.3/string-matchers-reference)
- [比較可能マッチャーリファレンス](https://docs.mulesoft.com/jp/munit/2.3/comparable-matchers-reference)
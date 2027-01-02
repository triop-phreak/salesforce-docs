---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b72c4c861cb414338fe37f79780a901ac339d0b1a3bbbe7415adf8e709651897
title: MUnit マッチャー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/munit/2.3/munit-matchers.md
canonical_url: https://docs.mulesoft.com/jp/munit/2.3/munit-matchers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 025cb0da8ed7044b98efde0c22cf4c462b78371fd63c321eefceea34aba4b22b
description: MuleSoft Documentation Site
products:
  - MUnit
release: "2.3"
latest: false
---
# MUnit マッチャー

MUnit マッチャーは、式の任意の値のアサーション条件を定義する一連の DataWeave 機能です。

マッチャーを定義する場合、次の例のようにプレフィックス ​`MunitTools::`​ を式に含めます。

マッチャーは、検証する条件の種別に応じてグループ化されます。

## [](#コア値の照合)コア値の照合

コアマッチャーは、式のコア値を評価します。

- 式が null か?
- 式のメディア種別またはエンコードは?
- 式で false が返されるか?
- 2 つの評価が成功しているか?

コアマッチャー:

- [nullValue()](https://docs.mulesoft.com/jp/munit/2.3/core-matchers-reference#nullvalue)​ は、式が null かどうかをチェックします。
    
    例:
    
    ```DataWeave
    #[MunitTools::nullValue()]
    ```
- [notNullValue()](https://docs.mulesoft.com/jp/munit/2.3/core-matchers-reference#notnullvalue)​ は、式が null でないかどうかをチェックします。
    
    例:
    
    ```DataWeave
    #[MunitTools::notNullValue()]
    ```
- [withMediaType(String)](https://docs.mulesoft.com/jp/munit/2.3/core-matchers-reference#withmediatype-string)​ は、式のメディア種別が指定された種別かどうかをチェックします。
    
    例:
    
    ```DataWeave
    #[MunitTools::withMediaType('text/xml')]
    ```
- [withEncoding(String)](https://docs.mulesoft.com/jp/munit/2.3/core-matchers-reference#withencoding-string)​ は、式のエンコードが指定されたエンコードかどうかをチェックします。
    
    例:
    
    ```DataWeave
    #[MunitTools::withEncoding('UTF-8')]
    ```
- [both(Matcher, Matcher)](https://docs.mulesoft.com/jp/munit/2.3/core-matchers-reference#both-matcher-matcher)​ は、指定されたマッチャーが両方とも成功しているかどうかをチェックします。
    
    例:
    
    ```DataWeave
    #[MunitTools::both(MunitTools::notNullValue(), MunitTools::equalTo('example'))]
    ```
- [either(Matcher,Matcher)](https://docs.mulesoft.com/jp/munit/2.3/core-matchers-reference#either-matcher-matcher)​ は、1 つ以上のマッチャーが成功しているかどうかをチェックします。
    
    例:
    
    ```DataWeave
    #[MunitTools::either(MunitTools::nullValue(), MunitTools::equalTo(0))]
    ```
- [not(Matcher)](https://docs.mulesoft.com/jp/munit/2.3/core-matchers-reference#not-matcher)​ は、指定されたマッチャーが成功していないかどうかをチェックします。
    
    例:
    
    ```DataWeave
    #[MunitTools::not(MunitTools::equalTo(0))]
    ```
- [anyOf(Matchers\[\]​)](core-matchers-reference#anyof-matchers) は、いずれかのマッチャーが成功しているかどうかをチェックします。
    
    例:
    
    ```DataWeave
    #[MunitTools::anyOf([MunitTools::notNullValue(),MunitTools::withMediaType('text/xml'),MunitTools::isEmptyString()])]
    ```
- [allOf(Matchers\[\]​)](core-matchers-reference#allof-matchers) は、すべてのマッチャーが成功しているかどうかをチェックします。
    
    例:
    
    ```DataWeave
    #[MunitTools::allOf([MunitTools::notNullValue(),MunitTools::withMediaType('text/xml'),MunitTools::isEmptyString()])]
    ```

## [](#文字列の照合)文字列の照合

文字列マッチャーは、文字列式のアサーションを実行します。

- 式に指定された文字列が含まれているか?
- 式が指定された文字列で開始または終了しているか?
- 式の文字列の長さが 0 になっているか?
- 式の文字列が指定された文字列と一致しているか?

文字列マッチャー:

- [containsString(String)](https://docs.mulesoft.com/jp/munit/2.3/string-matchers-reference#containsstring-string)​ は、式に指定された文字列が含まれているかどうかをチェックします。
    
    例:
    
    ```DataWeave
    #[MunitTools::containsString('example')]
    ```
- [startsWith(String)](https://docs.mulesoft.com/jp/munit/2.3/string-matchers-reference#startswith-string)​ は、式が指定された文字列で開始しているかどうかをチェックします。
    
    例:
    
    ```DataWeave
    #[MunitTools::startsWith('exam')]
    ```
- [endsWith(String)](https://docs.mulesoft.com/jp/munit/2.3/string-matchers-reference#endswith-string)​ は、式が指定された文字列で終了しているかどうかをチェックします。
    
    例:
    
    ```DataWeave
    #[MunitTools::endsWith('ple')]
    ```
- [isEmptyString()](https://docs.mulesoft.com/jp/munit/2.3/string-matchers-reference#isemptystring)​ は、式の長さが 0 かどうかをチェックします。
    
    例:
    
    ```DataWeave
    #[MunitTools::isEmptyString()]
    ```
- [isEmptyOrNullString()](https://docs.mulesoft.com/jp/munit/2.3/string-matchers-reference#isemptyornullstring)​ は、式が null または式の長さが 0 かどうかをチェックします。
    
    例:
    
    ```DataWeave
    #[MunitTools::isEmptyOrNullString()]
    ```
- [equalToIgnoringCase(String)](https://docs.mulesoft.com/jp/munit/2.3/string-matchers-reference#equaltoignoringcase-string)​ は、式が指定された文字列と一致しているかどうかをチェックします (大文字と小文字の違いは無視される)。
    
    例:
    
    ```DataWeave
    #[MunitTools::equalToIgnoringCase('example')]
    ```
- [equalToIgnoringWhiteSpace(String)](https://docs.mulesoft.com/jp/munit/2.3/string-matchers-reference#equaltoignoringwhitespace-string)​ は、式が文字列一致しているかどうかをチェックします (先頭と末尾の空白は無視され、すべての内部空白は 1 つの空白に圧縮される)。
    
    例:
    
    ```DataWeave
    #[MunitTools::equalToIgnoringWhiteSpace('An Example')]
    ```
- [stringContainsInOrder(String, String,…​)](https://docs.mulesoft.com/jp/munit/2.3/string-matchers-reference#stringcontainsinorder-array-string)​ は、表示順序に関係なく、式に指定されたすべてのサブ文字列が含まれているかどうかをチェックします。
    
    例:
    
    ```DataWeave
    is="#[MunitTools::stringContainsInOrder(['an', 'example'])]"/>
    ```

## [](#比較可能な式の照合)比較可能な式の照合

比較可能なマッチャーは、指定された値に対して式を比較します。

- 式の値が指定された値よりも大きいまたは小さいか?
- 式の値が特定の数値に近いか?

一部の比較可能なマッチャーは、​`Comparable`​ 型を取ります。 `Comparable`​ は、相互に比較できるすべての型を表す DataWeave 型です。許可されているプリミティブは、​`String`​、​`Number`​、​`Boolean`​、​`DateTime`​、​`LocalDateTime`​、​`LocalTime`​、​`Time`​、​`TimeZone`​ です。

比較可能なマッチャー:

- [greaterThan(Comparable)](https://docs.mulesoft.com/jp/munit/2.3/comparable-matchers-reference#greaterthan-comparable)​ は、式が指定された値よりも大きいかどうかをチェックします。
    
    例:
    
    ```DataWeave
    #[MunitTools::greaterThan(20)]
    ```
    
    ```DataWeave
    #[MunitTools::greaterThan(|2017-08-09|)]
    ```
- [greaterThanOrEqualTo(Comparable)](https://docs.mulesoft.com/jp/munit/2.3/comparable-matchers-reference#greaterthanorequalto-comparable)​ は、式が指定された値以上かどうかをチェックします。
    
    例:
    
    ```DataWeave
    #[MunitTools::greaterThanOrEqualTo(20)]
    ```
    
    ```DataWeave
    #[MunitTools::greaterThanOrEqualTo(|2017-08-09|)]
    ```
- [lessThan(Comparable)](https://docs.mulesoft.com/jp/munit/2.3/comparable-matchers-reference#lessthan-comparable)​ は、式が指定された値よりも小さいかどうかをチェックします。
    
    例:
    
    ```DataWeave
    #[MunitTools::lessThan(20)
    ```
    
    ```DataWeave
    #[MunitTools::lessThan(|2017-08-09|)]
    ```
- [lessThanOrEqualTo(Comparable)](https://docs.mulesoft.com/jp/munit/2.3/comparable-matchers-reference#lessthanorequalto-comparable)​ は、式が指定された値以下かどうかをチェックします。
    
    例:
    
    ```DataWeave
    #[MunitTools::lessThanOrEqualTo(20)]
    ```
    
    ```DataWeave
    #[MunitTools::lessThanOrEqualTo(|2017-08-09|)]
    ```
- [closeTo(Number, Number)](https://docs.mulesoft.com/jp/munit/2.3/comparable-matchers-reference#closeto-number-number)​ は、式が最初の数値と 2 番目の数値で定義された範囲に収まるかどうかをチェックします。
    
    例:
    
    ```DataWeave
    #[MunitTools::closeTo(1, 0.01)]
    ```
- [equalTo(Object)](https://docs.mulesoft.com/jp/munit/2.3/comparable-matchers-reference#equalto-object)​ は、式が指定された値と等しいかどうかをチェックします。このマッチャーは DataWeave オブジェクトも受け入れます。
    
    例:
    
    ```DataWeave
    #[MunitTools::equalTo('example')]
    ```
    
    ```DataWeave
    #[MunitTools::equalTo({example1: 1 , example2: 2}]
    ```

## [](#マップとイテレーションの照合)マップとイテレーションの照合

式がデータの配列やマップの場合、イテラブルマッチャーやマップマッチャーを使用します。

- 式のマップまたは配列が空か?
- 式のマップまたは配列に特定のキーが含まれているか?
- 式の配列のすべての項目が特定の数値よりも大きいまたは小さいか?
- 式の配列のいずれかの項目が指定された文字列で開始または終了しているか?

イテラブルなマッチャーとマップマッチャー:

- [everyItem(Matcher)](https://docs.mulesoft.com/jp/munit/2.3/iterable-map-matchers-reference#everyitem-matcher)​ は、式のすべての要素が指定されたマッチャーと一致しているかどうかをチェックします。このマッチャーは、配列でのみ機能します。
    
    例:
    
    ```DataWeave
    #[MunitTools::everyItem(MunitTools::notNullValue())]
    ```
    
    ```DataWeave
    #[MunitTools::everyItem(MunitTools::startsWith('a'))]
    ```
- [hasItem(Matcher)](https://docs.mulesoft.com/jp/munit/2.3/iterable-map-matchers-reference#hasitem-matcher)​ は、式のいずれかの要素が指定されたマッチャーと一致しているかどうかをチェックします。このマッチャーは、配列でのみ機能します。
    
    例:
    
    ```DataWeave
    #[MunitTools::hasItem(MunitTools::notNullValue())]
    ```
    
    ```DataWeave
    #[MunitTools::hasItem(MunitTools::startsWith('a'))]
    ```
- [hasSize(Matcher)](https://docs.mulesoft.com/jp/munit/2.3/iterable-map-matchers-reference#hassize-matcher)​ は、式のサイズが指定されたマッチャーと一致しているかどうかをチェックします。
    
    例:
    
    ```DataWeave
    #[MunitTools::hasSize(MunitTools::equalTo(5))]
    ```
    
    ```DataWeave
    #[MunitTools::hasSize(MunitTools::greaterThan(5))]
    ```
- [isEmpty()](https://docs.mulesoft.com/jp/munit/2.3/iterable-map-matchers-reference#isempty)​ は、式が空のコレクションかどうかをチェックします。
    
    例:
    
    ```DataWeave
    #[MunitTools::isEmpty()]
    ```
- [hasKey(Matcher)](https://docs.mulesoft.com/jp/munit/2.3/iterable-map-matchers-reference#haskey-matcher)​ は、指定されたマッチャーと一致するキーが式に含まれているかどうかをチェックします。このマッチャーは、マップでのみ機能します。
    
    例:
    
    ```DataWeave
    #[MunitTools::hasKey(MunitTools::equalTo('myKey'))]
    ```
    
    ```DataWeave
    #[MunitTools::hasKey(MunitTools::startsWith('a'))]
    ```
- [hasValue(Matcher)](https://docs.mulesoft.com/jp/munit/2.3/iterable-map-matchers-reference#hasvalue-matcher)​ は、指定されたマッチャーと一致する値が式に含まれているかどうかをチェックします。このマッチャーは、マップでのみ機能します。
    
    例:
    
    ```DataWeave
    #[MunitTools::hasValue(MunitTools::equalTo('myValue'))]
    ```
    
    ```DataWeave
    #[MunitTools::hasValue(MunitTools::startsWith('a'))]
    ```

## [](#関連情報)関連情報

- [コアマッチャーリファレンス](https://docs.mulesoft.com/jp/munit/2.3/core-matchers-reference)
- [文字列マッチャーリファレンス](https://docs.mulesoft.com/jp/munit/2.3/string-matchers-reference)
- [イテラブルおよびマップマッチャーリファレンス](https://docs.mulesoft.com/jp/munit/2.3/iterable-map-matchers-reference)
- [Assert That イベントプロセッサー](https://docs.mulesoft.com/jp/munit/2.3/assertion-event-processor)
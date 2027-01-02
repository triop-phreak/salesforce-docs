---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a39463df8e3ac1859ea2e6b9e4ce9c78be366136dd9e7dd7d0502c8be65ddb08
title: Snowflake Connector 1.3
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/snowflake-connector/1.3/index.md
canonical_url: https://docs.mulesoft.com/jp/snowflake-connector/1.3/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4a2c1219335b0df9badf023be5d6bdcc14f9bfbccbae38e98df44c8999ac748a
description: MuleSoft Documentation Site
products:
  - Snowflake Connector
release: "1.3"
latest: true
---
# Snowflake Connector 1.3

Snowflake 用 Anypoint Connector (Snowflake Connector) を使用すると、Snowflake インスタンスに接続して、データを読み込んだり、Snowflake テーブルでクエリを実行したり、データを外部のビジネスアプリケーションと同期したりできます。

互換性と修正された問題については、「Snowflake Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Snowflake API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、以下が必要です。

- Snowflake の対象リソースにアクセスするためのログイン情報
- Anypoint Platform
- Anypoint Studio バージョン 7.5 以降

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

次に、Snowflake Connector の一般的なユースケースを示します。

- 一括データまたは連続データを Snowflake インスタンスに読み込みます。
- Snowflake テーブルでデータを挿入、削除、更新、マージするためのクエリを実行します。
- データを同期します。
    
    - 外部データの場所が情報源の場合、外部データの場所の非構造化データ (ファイル) と Snowflake の非構造化データの同期を維持します。
    - Snowflake が情報源の場合、外部データの場所の非構造化データ (ファイル) と Snowflake の非構造化データの同期を維持します。
    - 外部データの場所が情報源の場合、外部データの場所の構造化データ (テーブル) と Snowflake (テーブル) の同期を維持します。
    - Snowflake が情報源の場合、外部データの場所の構造化データ (テーブル) と Snowflake (テーブル) の同期を維持します。

## [](#接続種別)接続種別

次のいずれかの Snowflake 接続種別を使用します。

- Key-pair Snowflake Connection (キーペア Snowflake 接続)  
    暗号化された非公開鍵または暗号化されていない非公開鍵を使用して Snowflake に接続できるようにします。
- Basic Snowflake Connection (基本 Snowflake 接続) (非推奨の予定)  
    ユーザーとパスワードで Snowflake に接続できるようにします。

認証種別の設定についての詳細は、​[「Anypoint Studio を使用した Snowflake Connector の設定」](https://docs.mulesoft.com/jp/snowflake-connector/1.3/snowflake-connector-studio)​を参照してください。

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/snowflake-connector/1.3/snowflake-connector-studio)​ でアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Snowflake Connector リファレンス](https://docs.mulesoft.com/jp/snowflake-connector/1.3/snowflake-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4d1de6a736cb8bf1508348d9b9c4bac0ac388799b9821a47019170478cd39f65
title: Snowflake Connector 1.2
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/snowflake-connector/1.2/index.md
canonical_url: https://docs.mulesoft.com/jp/snowflake-connector/1.2/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 292dae266d56191a9b0f6b73628db4c20653e9a0cb9fe9a5402a0a0daf7ca366
description: MuleSoft Documentation Site
products:
  - Snowflake Connector
release: "1.2"
latest: false
---
# Snowflake Connector 1.2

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

- Basic Snowflake Connection (基 Snowflake 本接続)  
    ユーザーとパスワードで Snowflake に接続できるようにします。
- Key-pair Snowflake Connection (キーペア Snowflake 接続)  
    暗号化された非公開鍵または暗号化されていない非公開鍵を使用して Snowflake に接続できるようにします。

認証種別の設定についての詳細は、​[「Anypoint Studio を使用した Snowflake Connector の設定」](https://docs.mulesoft.com/jp/snowflake-connector/1.2/snowflake-connector-studio)​を参照してください。

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/snowflake-connector/1.2/snowflake-connector-studio)​ でアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Snowflake Connector リファレンス](https://docs.mulesoft.com/jp/snowflake-connector/1.2/snowflake-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
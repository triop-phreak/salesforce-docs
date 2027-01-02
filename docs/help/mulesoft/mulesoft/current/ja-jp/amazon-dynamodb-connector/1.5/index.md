---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4c20f818de08f26baaba1e9abb0ea7241e388bf4498b1e179cc0f81bedbbe70e
title: Amazon DynamoDB Connector
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-dynamodb-connector/1.5/index.md
canonical_url: https://docs.mulesoft.com/jp/amazon-dynamodb-connector/1.5/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6a486ef29d4882d1bccb4a6ea762499864d91cebde00641c79d2b891d85f9988
description: MuleSoft Documentation Site
products:
  - Amazon DynamoDB Connector
release: "1.5"
latest: true
---
# Amazon DynamoDB Connector

Amazon DynamoDB Connector v1.4

Amazon DynamoDB 用 Anypoint Connector (Amazon DynamoDB Connector) を使用すると、Amazon DynamoDB API に接続できます。Amazon DynamoDB は完全に管理された NoSQL データベースサービスであり、シームレスな拡張性を備えた高速かつ予測可能なパフォーマンスを提供します。

互換性に関する情報と修正された問題については、​[「Amazon DynamoDB Connector リリースノート」](https://docs.mulesoft.com/jp/release-notes/connector/amazon-dynamodb-connector-release-notes-mule-4)​を参照してください

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

Amazon DynamoDB Connector では、Amazon DynamoDB に接続してデータベーステーブルを作成し、次の操作を実行できます。

- 任意の量のデータを保存および取得する
- あらゆるレベルの要求トラフィックに対応する
- テーブルのデータとトラフィックを十分な数のサーバーに自動的に分散して、要求容量と保存されるデータ量を管理する。
    
    Amazon Dynamo DB Connector は、一定の高速なパフォーマンスを維持しながらこれを行います。

## [](#始める前に)始める前に

この情報を使用するには、以下に精通している必要があります。

- Amazon DynamoDB API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素
- グローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、以下にアクセスできる必要があります。

- Amazon DynamoDB
- AWS Identity and Access Management (IAM) ユーザーアカウントのログイン情報
- Anypoint Studio バージョン 7.0 以降

## [](#対象者)対象者

- 初心者ユーザー
    
    Mule アプリケーションを作成するには、​[「Anypoint Studio を使用した Amazon DynamoDB Connector の設定」](https://docs.mulesoft.com/jp/amazon-dynamodb-connector/1.5/amazon-dynamodb-connector-studio)​を参照してください。​[「例」](https://docs.mulesoft.com/jp/amazon-dynamodb-connector/1.5/amazon-dynamodb-connector-examples)​トピックには、コネクタの 1 つ以上のユースケースがあります。
- パワーユーザー
    
    [「XML および Maven サポート」](https://docs.mulesoft.com/jp/amazon-dynamodb-connector/1.5/amazon-dynamodb-connector-xml-maven)​トピックと​[「例」](https://docs.mulesoft.com/jp/amazon-dynamodb-connector/1.5/amazon-dynamodb-connector-examples)​トピックを参照してください。

## [](#認証種別)認証種別

Amazon DynamoDB Connector では、基本認証種別とロール認証種別がサポートされています。これらの認証種別の設定についての詳細は、​[「Anypoint Studio を使用した Amazon DynamoDB Connector の設定」](https://docs.mulesoft.com/jp/amazon-dynamodb-connector/1.5/amazon-dynamodb-connector-studio)​を参照してください。

## [](#次のステップ)次のステップ

前提条件を満たし、テンプレートおよびサンプルを試したら、Anypoint Studio を使用して新しいアプリケーションを作成できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Anypoint Studio を使用した Amazon DynamoDB Connector の設定](https://docs.mulesoft.com/jp/amazon-dynamodb-connector/1.5/amazon-dynamodb-connector-studio)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
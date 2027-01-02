---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 883018f796948fe1348c119b07abbf02170d6ba6d3159b4c01489142ed46d3bd
title: Amazon Lambda Connector 1.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-lambda-connector/1.0/index.md
canonical_url: https://docs.mulesoft.com/jp/amazon-lambda-connector/1.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 36564949994c16d965e9845dfccb16b6709f0f53c12672b9df09d8cebc6bf9f2
description: MuleSoft Documentation Site
products:
  - Amazon Lambda Connector
release: "1.0"
latest: false
---
# Amazon Lambda Connector 1.0

Amazon Lambda 用 Anypoint Connector (Amazon Lambda Connector) を使用すると、Mule フロー内で AWS Lambda 操作を実行できます。次に、Lambda 操作の応答を使用して、必要に応じて別の Mule フローを処理できます。

互換性と解決された問題に関する情報は、「Amazon Lambda リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- AWS Lambda API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

アプリケーションを作成する前に、以下が必要です。

- AWS Identity and Access Management (IAM) アクセスキーログイン情報
- AWS Lambda の対象リソースへのアクセス権
- Anypoint Studio バージョン 7.3 以降

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

アプリケーションでさまざまなソースからの大量のストリーミングデータを管理する場合、Amazon Lambda Connector を使用すると、必須情報をすばやく取り込んで処理するように特別に設計されている AWS Lambda アプリケーションにデータストリームを送信することができます。これにより、メインアプリケーションのパフォーマンスを低下することなく、必要なリアルタイムタスクを管理できます。

## [](#認証種別)認証種別

AWS Lambda Connector では、AWS Lambda 認証がサポートされています。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
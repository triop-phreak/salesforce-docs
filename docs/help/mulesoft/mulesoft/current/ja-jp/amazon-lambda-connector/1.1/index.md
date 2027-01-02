---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 27bfce4e4942ddd65276fed54236eb6be4f575cf75475a978834abbbbecb45c0
title: Amazon Lambda Connector 1.1
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-lambda-connector/1.1/index.md
canonical_url: https://docs.mulesoft.com/jp/amazon-lambda-connector/1.1/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 22f22cbef39ec7fdc3caf5d3649b342fac3ff8a1d738e0b2d127da1226cdb52d
description: MuleSoft Documentation Site
products:
  - Amazon Lambda Connector
release: "1.1"
latest: true
---
# Amazon Lambda Connector 1.1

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
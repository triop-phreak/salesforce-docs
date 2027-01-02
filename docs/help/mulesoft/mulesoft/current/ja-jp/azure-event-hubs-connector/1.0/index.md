---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 58fd4cfeb57305780359f7944498e5dc09b1cc6ee8658e9b52998bf04a3584c5
title: Azure Event Hubs Connector 1.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/azure-event-hubs-connector/1.0/index.md
canonical_url: https://docs.mulesoft.com/jp/azure-event-hubs-connector/1.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2652d36c536cf4b3cb491a9565a5f95a36858784bfa3a8c7aa1187668ceaa1be
description: MuleSoft Documentation Site
products:
  - Azure Event Hubs Connector
release: "1.0"
latest: false
---
# Azure Event Hubs Connector 1.0

サポートカテゴリ: [Select](https://www.mulesoft.com/legal/versioning-back-support-policy#anypoint-connectors)

Azure Event Hubs 用 Anypoint Connector (Azure Event Hubs Connector) を使用すると、イベントの生成とコンシュームをサポートできます。

Azure Event Hubs は、ビッグデータストリーミングプラットフォームおよびイベント取り込みサービスです。1 秒あたり数百万件のイベントを受信して処理できます。イベントハブに送信されたデータは、リアルタイム分析プロバイダーまたは一括処理/ストレージアダプターを使用して変換および保存できます。

互換性と修正された問題については、「Azure Event Hubs Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Azure Event Hubs
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、以下が必要です。

- Azure Event Hubs の対象リソースにアクセスするためのログイン情報
- Anypoint Platform
- Anypoint Studio バージョン 7.3.5 以降

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

Azure Event Hubs Connector の一般的なユースケースのいくつかを次に挙げます。

- 1 つのイベントの送信
- 特定のパーティションへのイベントの送信
- イベントのバッチの送信
- Event Hubs でのイベントのリスン
- 特定のパーティションでのイベントのリスン

## [](#接続種別)接続種別

Azure Event Hubs Connector では SAS 認証と Active Directory 認証種別を使用します。

## [](#セキュリティ)セキュリティ

Azure Event Hubs に対するセキュア認証を行うには、以下の推奨事項を確認してください。

- [Java を使用して Azure Event Hubs との間でイベントを送受信する](https://learn.microsoft.com/en-us/azure/event-hubs/event-hubs-java-get-started-send?tabs=passwordless%2Croles-azure-portal)
- [共有アクセス署名を使用する Event Hubs リソースへのアクセスの認証](https://learn.microsoft.com/en-us/azure/event-hubs/authorize-access-shared-access-signature)
- [Azure サービスのパスワードレス接続](https://learn.microsoft.com/en-us/azure/developer/intro/passwordless-overview)

## [](#次のステップ)次のステップ

前提条件を満たしたら、Anypoint Studio でアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Azure Event Hubs Messaging Connector リファレンス](https://docs.mulesoft.com/jp/azure-event-hubs-connector/1.0/azure-event-hubs-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
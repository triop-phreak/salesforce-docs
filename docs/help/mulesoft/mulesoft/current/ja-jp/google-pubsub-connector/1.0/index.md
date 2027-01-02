---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b9fada7f763e3d6818e1082a981c8e9650ae31d56b944d6943fc69cc7bdc31b3
title: Google Pub/Sub Connector 1.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/google-pubsub-connector/1.0/index.md
canonical_url: https://docs.mulesoft.com/jp/google-pubsub-connector/1.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 814d5d068a272fbe5a7b55fa8d5a7ff37f0cbdb82524780641495738809f1370
description: MuleSoft Documentation Site
products:
  - Google Pub/Sub Connector
release: "1.0"
latest: true
---
# Google Pub/Sub Connector 1.0

Google Pub/Sub 用 Anypoint Connector (Google Pub/Sub Connector) を使用すると Google Pub/Sub メッセージングシステムにアクセスできます。 このコネクタは、Google Pub/Sub クライアントライブラリによって提供される操作を公開します。

互換性と解決された問題に関する情報は、「Google Pub/Sub Connector Release Notes (Google Pub/Sub Connector リリースノート)」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Google Pub/Sub API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

アプリケーションを作成する前に、以下が必要です。

- 対象リソースにアクセスするためのログイン情報
- Anypoint Studio バージョン 7.3.5 以降

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

Google Pub/Sub Connector の一般的なユースケースのいくつかを次に挙げます。

- メッセージのパブリッシュ
- メッセージのリスン
- スナップショットの管理
- メッセージの再生

## [](#認証種別)認証種別

Google Pub/Sub Connector では PubSub Connection (PubSub 接続) 認証方法が使用されます。この方法では、サービスアカウントを作成してログイン情報を取得します。詳細は、 [「Google Cloud サービスアカウント」](https://cloud.google.com/iam/docs/service-accounts#service_account_keys)​を参照してください。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Google Pub/Sub Connector リファレンス](https://docs.mulesoft.com/jp/google-pubsub-connector/1.0/google-pubsub-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
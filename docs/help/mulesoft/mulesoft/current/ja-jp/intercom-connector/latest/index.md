---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7be08a915282e58133633cb21a587e4ed8c439bd1461c786fb9fd7424f1c8aed
title: Intercom Connector 1.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/intercom-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/intercom-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 467574f3f040eb9060467e98a8b76611a39c2fb45bd3743198d1f6c03a329a71
description: MuleSoft Documentation Site
products:
  - Intercom Connector
release: "1.0"
latest: true
---
# Intercom Connector 1.0

Intercom 用 Anypoint Connector (Intercom Connector) では、Google スプレッドシートとオンプレミスまたはクラウドのサードパーティアプリケーション間でデータを同期し、ビジネスプロセスを自動化します。

Intercom は、会話に基づいたチャットに似たインターフェースを使用して、顧客が容易に会社の製品について理解を深め、サービスチームやサポートチームに連絡できるようにするためのエンタープライズグレードのメッセージングプラットフォームです。

互換性と解決された問題に関する情報は、「Intercom Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Intercom API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

アプリケーションを作成する前に、以下が必要です。

- 対象リソースにアクセスするためのログイン情報
- Anypoint Studio バージョン 7.3.5 以降

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

Intercom をメッセージング、CRM、ITSM などのエンタープライズシステムをはじめとするエンタープライズ内の他の IT ツールやシステムと統合して、強力なビジネスプロセスを自動化します。次のことを実現できる可能性があります。

- Intercom のチャット機能を使用して新規顧客が連絡してくるたびに営業担当がフォローアップするために Salesforce で新規リードまたは商談が作成されるフローを自動化することで、顧客リードを効率的に評価する。
- 顧客が Intercom のチャットを使用して連絡してくるたびに Slack または MS Teams を使用して直ちに関連するチーム (カスタマーサポート、製品など) に通知することで、カスタマーエクスペリエンスを向上させる。
- 双方向同期の自動化により、Intercom と他の IT システムで同期された顧客に関する最新の関連情報をすべてのチームで共有する。 これは、カスタマーサポートシステム内のケースデータ、CRM システム内の新規リードデータ、ITSM システム内の問題データなどが考えられます。

## [](#認証種別)認証種別

Intercom Connector 接続では、次の認証方法を使用します。

- OAuth 2.0
- 保護されていない接続プロバイダー

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Intercom リファレンス](https://docs.mulesoft.com/jp/intercom-connector/latest/intercom-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e61dc2f72d55e38371a3f7fdcb1d929f9eb304c848d8f613a24e5e69ebe03f7f
title: Azure Service Bus Management Connector 1.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/azure-service-bus-management-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/azure-service-bus-management-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c1571df954b704c7cf2f03b6057c22e0aed8191ef70aaf4afa753282e471752f
description: MuleSoft Documentation Site
products:
  - Azure Service Bus Management Connector
release: "1.0"
latest: true
---
# Azure Service Bus Management Connector 1.0

Microsoft Azure Service Bus Management 用 Anypoint Connector (Azure Service Bus Management Connector) を使用すると、クラウドの Azure Service Bus との管理インテグレーションが可能になります。このコネクタは Azure REST API に接続し、キュー、トピック、およびサブスクリプションの管理操作をサポートします。また、組み込みの管理 API を使用して、Azure Service Bus オブジェクトを自動的に検出しプロビジョニングできます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このコネクタは、Azure Service Bus (クラウド) とのインテグレーションをサポートします。Microsoft Windows Service Bus (オンプレミス) では機能しません。Microsoft Windows Service Bus オンプレミスに接続するには、 <a href="https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-microsoft-service-bus-connector/">Microsoft Windows Service Bus 用 Anypoint Connector</a>​ を使用してください。</td></tr></tbody></table>

クラウドでの Azure Service Bus とのメッセージインテグレーションに Azure 管理 API を使用するには、Azure Service Bus 用 Anypoint Connector を使用します。

互換性に関する情報は、「Azure Service Bus Management Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Microsoft Azure REST API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素
- グローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、以下にアクセスできる必要があります。

- Microsoft Azure 対象リソース
- Anypoint Studio バージョン 7.x 以降

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

このコネクタの一般的なユースケースを次に挙げます。

- キュー、トピック、およびサブスクリプションの作成、変更、削除
- Azure Service Bus インスタンスからすべてのキュー、トピック、およびサブスクリプションを取得

例については、​[「例」](https://docs.mulesoft.com/jp/azure-service-bus-management-connector/latest/azure-service-bus-management-connector-examples)​を参照してください。

## [](#対象者)対象者

- 新規ユーザー
    
    Mule アプリケーションを作成するには、次を参照してください。
    
    - [Anypoint Studio を使用した Microsoft Azure Connector の設定](https://docs.mulesoft.com/jp/azure-service-bus-management-connector/latest/azure-service-bus-management-connector-studio)
    - [追加の設定情報](https://docs.mulesoft.com/jp/azure-service-bus-management-connector/latest/azure-service-bus-management-connector-config-topics) は Azure Service Bus Management Connector の理解を深めるために役立ちます。
    - [「例」](https://docs.mulesoft.com/jp/azure-service-bus-management-connector/latest/azure-service-bus-management-connector-examples)​には、コネクタのユースケースが 1 つ以上用意されています。
- 高度なユーザー
    
    以下を参照してください。
    
    - [XML と Maven のサポート](https://docs.mulesoft.com/jp/azure-service-bus-management-connector/latest/azure-service-bus-management-connector-xml-maven)
    - [追加の設定情報](https://docs.mulesoft.com/jp/azure-service-bus-management-connector/latest/azure-service-bus-management-connector-config-topics)
    - [例](https://docs.mulesoft.com/jp/azure-service-bus-management-connector/latest/azure-service-bus-management-connector-examples)

## [](#次のステップ)次のステップ

前提条件を満たし、サンプルを試したら、​[Anypoint Studio](https://docs.mulesoft.com/jp/azure-service-bus-management-connector/latest/azure-service-bus-management-connector-studio)​ でアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
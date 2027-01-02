---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3a825977d416bf805eefd0cefda90c09f9c50c92487f27e0bc7b133fd43f3262
title: Azure Service Bus Connector 3.3
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/microsoft-azure-sb-connector/3.3/index.md
canonical_url: https://docs.mulesoft.com/jp/microsoft-azure-sb-connector/3.3/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a7ec14b7089ee5ee967eefdac39b4447bf5b2a42a5a223647e0d28bb4242bb6a
description: MuleSoft Documentation Site
products:
  - Azure Service Bus Connector
release: "3.3"
latest: false
---
# Azure Service Bus Connector 3.3

Azure Service Bus 用 Anypoint Connector (Azure Service Bus Connector) を使用すると、Azure Service Bus とのメッセージの送受信を行うインテグレーション (非同期メッセージングクラウドプラットフォーム) を簡単に構築できます。このコネクタでは、キューやトピックとの通信がサポートされているため、次のようなアクションを実行できます。

- キューへの送信
- トピックへの送信
- キューからの受信
- サブスクリプションからの受信

キュー、トピック、サブスクリプション、ルールの CRUD 操作に Azure 管理 API を使用するには、Azure Service Bus 管理用 Anypoint Connector (Azure Service Bus Management Connector) を使用します。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>このコネクタは、Azure Service Bus (クラウド) とのインテグレーションをサポートします。Microsoft Service Bus (オンプレミス) では機能しません。オンプレミスの Microsoft Service Bus に接続するには、Microsoft Service Bus 用 Anypoint Connector を使用します。</p>
</div>
<div class="paragraph">
<p>このコネクタは Event Hubs では機能しません。</p>
</div>
</td>
</tr>
</tbody></table>

互換性と解決された問題に関する情報は、リリースノートを参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Azure Service Bus API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、以下が必要です。

- Azure の対象リソースへのアクセス権
- OpenJDK 8
- Anypoint Studio 7.1.0 以降
- Mule Runtime 4.2.x EE 以降

## [](#対象者)対象者

- 新規ユーザー
    
    Mule アプリケーションを作成するには、次を参照してください。
- [Studio 設定](https://docs.mulesoft.com/jp/microsoft-azure-sb-connector/3.3/azure-service-bus-connector-studio)
- [「例」](https://docs.mulesoft.com/jp/microsoft-azure-sb-connector/3.3/azure-service-bus-connector-examples)​には、コネクタのユースケースが 1 つ以上用意されています。
- 高度なユーザー
- 以下を参照してください。
- [XML と Maven のサポート](https://docs.mulesoft.com/jp/microsoft-azure-sb-connector/3.3/azure-service-bus-connector-xml-maven)
- [「例」](https://docs.mulesoft.com/jp/microsoft-azure-sb-connector/3.3/azure-service-bus-connector-examples)​のトピック

## [](#認証種別)認証種別

Azure Service Bus Connector では、Azure への接続で次の接続種別がサポートされます。

- Shared Access Signature (共有アクセス署名) (SAS)
- Azure Active Directory (AAD)

これらの認証種別の設定についての詳細は、​[「Anypoint Studio を使用した Azure Service Bus Connector の設定」](https://docs.mulesoft.com/jp/microsoft-azure-sb-connector/3.3/azure-service-bus-connector-studio)​を参照してください。

## [](#次のステップ)次のステップ

前提条件を満たし、テンプレートおよびサンプルを試したら、​[Anypoint Studio](https://docs.mulesoft.com/jp/microsoft-azure-sb-connector/3.3/azure-service-bus-connector-studio)​ でアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Azure Service Bus Connector リリースノート](https://docs.mulesoft.com/jp/release-notes/connector/azure-service-bus-connector-release-notes-mule-4)
- [Azure Service Bus Management Connector](https://docs.mulesoft.com/jp/azure-service-bus-management-connector/latest/)
- [Exchange での Azure Service Bus Connector](https://anypoint.mulesoft.com/exchange/com.mulesoft.connectors/mule-azure-service-bus-connector/)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
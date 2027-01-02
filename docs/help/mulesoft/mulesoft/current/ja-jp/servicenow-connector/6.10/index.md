---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 44479be199d1693e78433357423fd4dc2f2047834c974a71cb46ccadc90343d5
title: ServiceNow Connector 6.10
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/servicenow-connector/6.10/index.md
canonical_url: https://docs.mulesoft.com/jp/servicenow-connector/6.10/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9baed6fa4535e49194981f076a0c185ae99d82e7d3d654905fcfed24772af972
description: MuleSoft Documentation Site
products:
  - ServiceNow Connector
release: "6.10"
latest: false
---
# ServiceNow Connector 6.10

ServiceNow 用 Anypoint Connector (ServiceNow Connector) は、Mule Runtime EngineMule (Mule) アプリケーションと ServiceNow アプリケーション間の接続を提供します。 カスタム ServiceNow テーブルに対しては、ServiceNow 操作に加えて、インストールされているプラグインで利用できるすべての操作を使用します。

互換性と解決された問題に関する情報は、『ServiceNow Connector リリースノート』を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、ServiceNow の対象リソースおよび Anypoint Platform へのアクセス権を持っている必要があります。

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

ServiceNow Connector を使用すると、HR、法務、調達、運用、マーケティング、および施設の各部署のビジネスプロセスを完全に統合できます。 120 を超える Anypoint Connector とのインテグレーションにより、エンタープライズ内およびエンタープライズ外の接続をすばやく容易に作成できます。

ServiceNow Connector を使用すると、ServiceNow API との API 接続をすぐに作成できるため、Anypoint Platform 内から ServiceNow にすばやく容易に連携できます。

例については、ServiceNow インシデントレコードの取得が含まれる​[ユースケース例](https://docs.mulesoft.com/jp/servicenow-connector/6.10/servicenow-connector-examples)​を参照してください。

## [](#対象者)対象者

- 新規ユーザー: 以下を参照
    
    - Mule アプリケーションを作成するための​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/jp/servicenow-connector/6.10/servicenow-connector-studio)
- 高度なユーザー: 以下を参照
    
    - [XML と Maven のサポート](https://docs.mulesoft.com/jp/servicenow-connector/6.10/servicenow-connector-xml-maven)
    - [「例」](https://docs.mulesoft.com/jp/servicenow-connector/6.10/servicenow-connector-examples)​には、コネクタのユースケースが 1 つ以上用意されています。

## [](#接続種別)接続種別

以下の認証種別がサポートされています。

- Basic (基本)
- OAuth 2.0 認証コード

### [](#制限事項)制限事項

- OAuth 2.0 認証コードによる認証は、次の Mule バージョンでのみ機能します。
    
    - 4.1.5
    - 4.2.1 以降
- OAuth 2.0 認証コードによる認証では、メタデータは機能しません。

## [](#exchange-のテンプレートと例の使用)Exchange のテンプレートと例の使用

[Anypoint Exchange](https://www.mulesoft.com/exchange/)​ は、アプリケーションのスタートポイントとして使用できるテンプレートと、完全なソリューションを具体的に示した例を提供しています。

- [Workday and ServiceNow Worker Bidirectional Sync (Workday と ServiceNow ワーカーの双方向同期)](https://anypoint.mulesoft.com/exchange/org.mule.templates/template-wday2snow-worker-bidirectional-sync)
- [Workday Worker to ServiceNow Service Request Migration (Workday ワーカーから ServiceNow サービス要求への移行)](https://anypoint.mulesoft.com/exchange/org.mule.templates/template-wday2snow-workerservicerequest-migration/)
- [Workday and ServiceNow Employee Aggregation (Workday と ServiceNow 従業員の集計)](https://anypoint.mulesoft.com/exchange/org.mule.templates/template-wday2snow-employee-aggregation/)
- [Workday to ServiceNow Service Worker Migration (Workday から ServiceNow サービスワーカーの移行)](https://anypoint.mulesoft.com/exchange/org.mule.templates/template-wday2snow-worker-migration/)
- [Workday Worker to ServiceNow Service Request Broadcast (Workday ワーカーから ServiceNow サービス要求へのブロードキャスト)](https://anypoint.mulesoft.com/exchange/org.mule.templates/template-wday2snow-worker2servicerequest-broadcast/)

## [](#次のステップ)次のステップ

前提条件を満たし、テンプレートおよびサンプルを試したら、​[Anypoint Studio](https://docs.mulesoft.com/jp/servicenow-connector/6.10/servicenow-connector-studio)​ でアプリケーションを作成できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Anypoint Exchange を使用してコネクタ、テンプレート、サンプルを検索する](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [ServiceNow Connector リリースノート](https://docs.mulesoft.com/jp/release-notes/connector/servicenow-connector-release-notes-mule-4)
- [Exchange の ServiceNow Connector](https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-servicenow-connector/)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
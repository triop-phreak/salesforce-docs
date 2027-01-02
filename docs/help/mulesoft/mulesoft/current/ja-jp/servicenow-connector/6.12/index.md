---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1e3f8b0feb9a8b5c1de6345cfa6158cd976b2cb555f406a8b0cc57eb41df1a23
title: ServiceNow Connector 6.12
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/servicenow-connector/6.12/index.md
canonical_url: https://docs.mulesoft.com/jp/servicenow-connector/6.12/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3ca64e7bc40f179718bc12fea1277b340d583eb4b3117bdef9998137b4273391
description: MuleSoft Documentation Site
products:
  - ServiceNow Connector
release: "6.12"
latest: false
---
# ServiceNow Connector 6.12

ServiceNow 用 Anypoint Connector (ServiceNow Connector) は、Mule Runtime Engine (Mule) アプリケーションと ServiceNow アプリケーション間の接続を提供します。 カスタム ServiceNow テーブルに対しては、ServiceNow 操作に加えて、インストールされているプラグインで利用できるすべての操作を使用します。

互換性と解決された問題に関する情報は、『ServiceNow Connector リリースノート』を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、ServiceNow の対象リソースおよび Anypoint Platform へのアクセス権を持っている必要があります。

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

ServiceNow Connector の一般的なユースケースを次に挙げます。

- **IT サービス管理 (ITSM)**
    
    ServiceNow データを同期して、IT サービス管理 (ITSM) 機能を SaaS やオンプレミスアプリケーション (Salesforce、SAP、Workday、Microsoft Dynamics 365 なえど) に拡張し、データの移行や複製、アプリケーションのインテグレーション、および統合を容易にします。たとえば、Workday と ServiceNow 間で作業員データを双方向で同期したり、Workday の従業員と ServiceNow のユーザーを CSV ファイルに集計したりできます。
- **統合されたビジネスプロセス**
    
    HR、法務、調達、運用、マーケティング、および施設の各部署のビジネスプロセスを完全に統合します。
- **レコードの作成と取得**
    
    IT サービスリレーションを自動化および管理して取得できる 1 つのシステムオブレコードを作成することで、エンタープライズ IT を変革します。

これらのユースケースの例については、​[「ServiceNow Connector の例」](https://docs.mulesoft.com/jp/servicenow-connector/6.12/servicenow-connector-examples)​を参照してください。

## [](#対象者)対象者

- 新規ユーザー: 以下を参照
    
    - Mule アプリケーションを作成するための​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/jp/servicenow-connector/6.12/servicenow-connector-studio)
- 高度なユーザー: 以下を参照
    
    - [XML と Maven のサポート](https://docs.mulesoft.com/jp/servicenow-connector/6.12/servicenow-connector-xml-maven)
    - [「例」](https://docs.mulesoft.com/jp/servicenow-connector/6.12/servicenow-connector-examples)​には、コネクタのユースケースが 1 つ以上用意されています。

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

前提条件を満たし、テンプレートおよびサンプルを試したら、​[Anypoint Studio](https://docs.mulesoft.com/jp/servicenow-connector/6.12/servicenow-connector-studio)​ でアプリケーションを作成できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Anypoint Exchange を使用してコネクタ、テンプレート、サンプルを検索する](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [ServiceNow Connector リリースノート](https://docs.mulesoft.com/jp/release-notes/connector/servicenow-connector-release-notes-mule-4)
- [Exchange の ServiceNow Connector](https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-servicenow-connector/)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
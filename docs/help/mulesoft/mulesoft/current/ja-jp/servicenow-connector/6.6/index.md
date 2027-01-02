---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0bc2f223270e0fa72b68854a64aa07327b144cb9456569de6d695a1e1d95fc4b
title: ServiceNow Connector 6.6
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/servicenow-connector/6.6/index.md
canonical_url: https://docs.mulesoft.com/jp/servicenow-connector/6.6/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d86756160a7e0b4daa5cbb3b06b2f3ad74210639f71ecd63a36cf88d27b49cc9
description: MuleSoft Documentation Site
products:
  - ServiceNow Connector
release: "6.6"
latest: false
---
# ServiceNow Connector 6.6

ServiceNow 用 Anypoint Connector (ServiceNow Connector) は、Mule Runtime Engine (Mule) アプリケーションと ServiceNow アプリケーション間の接続を提供します。 カスタム ServiceNow テーブルに対しては、ServiceNow 操作に加えて、インストールされているプラグインで利用できるすべての操作を使用します。

互換性と解決された問題に関する情報は、『ServiceNow Connector リリースノート』を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、ServiceNow の対象リソースおよび Anypoint Platform へのアクセス権を持っている必要があります。

## [](#対象者)対象者

- 初心者ユーザー
    
    Mule アプリケーションを作成するには、​[「Studio 設定」](https://docs.mulesoft.com/jp/servicenow-connector/6.6/servicenow-connector-studio)​を参照してください。
- パワーユーザー
    
    [「XML および Maven サポート」](https://docs.mulesoft.com/jp/servicenow-connector/6.6/servicenow-connector-xml-maven)​トピックと​[「例」](https://docs.mulesoft.com/jp/servicenow-connector/6.6/servicenow-connector-examples)​トピックを参照してください。 「例」トピックには、コネクタを使用するための 1 つ以上のユースケースがあります。

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

ServiceNow Connector を使用すると、HR、法務、調達、運用、マーケティング、および施設の各部署のビジネスプロセスを完全に統合できます。 120 を超える Anypoint Connector との接続により、エンタープライズ内およびエンタープライズ外の接続をすばやく容易に作成できます。

ServiceNow Connector を使用すると、ServiceNow API との API 接続をすぐに作成できるため、Anypoint Platform 内から ServiceNow にすばやく容易に連携できます。

[「例」](https://docs.mulesoft.com/jp/servicenow-connector/6.6/servicenow-connector-examples)​のユースケースには、ServiceNow インシデントレコードの取得が含まれます。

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

前提条件を満たし、テンプレートおよびサンプルを試したら、​[Anypoint Studio](https://docs.mulesoft.com/jp/servicenow-connector/6.6/servicenow-connector-studio)​ でアプリケーションを作成できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Anypoint Exchange を使用してコネクタ、テンプレート、サンプルを検索する](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Exchange の ServiceNow Connector](https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-servicenow-connector/)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
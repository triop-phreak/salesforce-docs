---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 78bfcab999e2cdb54327af738569764a67d67a943bc9d8c74c178818e01b5fbc
title: Workday Connector 14.1
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/workday-connector/14.1/index.md
canonical_url: https://docs.mulesoft.com/jp/workday-connector/14.1/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 885197f2ad982d5fc3913ef15c9ecf624f19ac568a405fe949e47139d1a806d3
description: MuleSoft Documentation Site
products:
  - Workday Connector
release: "14.1"
latest: false
---
# Workday Connector 14.1

Workday 用 Anypoint Connector (Workday Connector) により、標準的な Workday 操作へのアクセスが可能になります。Workday とは、Workday, Inc. が開発した Software-as-a-Service (SaaS) ソリューションです。 Workday により、人事、人材派遣、求人、業績評価など、財務および人事管理のための一連のソフトウェアアプリケーションが提供されます。

Workday Connector により、教育組織、人事、プロフェッショナルサービス、給与、手当の管理のためのタスクを実行するために使用できる操作が実現されます。

互換性と解決された問題に関する情報は、「Workday Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Workday API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

アプリケーションを作成する前に、以下にアクセスできる必要があります。

- Workday の対象リソース
- Anypoint Studio バージョン 4.1.1 以降

## [](#対象者)対象者

- 新規ユーザー: 以下を参照
    
    - [Anypoint Studio を使用した Workday Connector の設定](https://docs.mulesoft.com/jp/workday-connector/14.1/workday-connector-studio)
    - [「例」](https://docs.mulesoft.com/jp/workday-connector/14.1/workday-connector-examples)​には、コネクタのユースケースが 1 つ以上用意されています。
- 高度なユーザー: 以下を参照
    
    - [XML と Maven のサポート](https://docs.mulesoft.com/jp/workday-connector/14.1/workday-connector-xml-maven)
    - [「例」](https://docs.mulesoft.com/jp/workday-connector/14.1/workday-connector-examples)​には、コネクタのユースケースが 1 つ以上用意されています。

メジャーリリースとマイナーリリースについては、​[「Workday Connector 14.x へのアップグレードと移行」](https://docs.mulesoft.com/jp/workday-connector/14.1/workday-connector-upgrade-migrate)​を参照してください。

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

Workday Connector を使用して、Workday の標準操作 (Workday での位置要求の作成や財務管理局への資金の追加など) を行うことができます。

## [](#exchange-テンプレートおよび例)Exchange テンプレートおよび例

[Anypoint Exchange](https://www.mulesoft.com/exchange/)​ は、アプリケーションのスタートポイントとして使用できるテンプレートと、完全なソリューションを具体的に示した例を提供しています。

- [Workday and ServiceNow Worker Bidirectional Sync (Workday と ServiceNow ワーカーの双方向同期)](https://anypoint.mulesoft.com/exchange/org.mule.templates/template-wday2snow-worker-bidirectional-sync)
- [Salesforce and Workday Bidirectional Sync (Salesforce と Workday の双方向同期)](https://www.mulesoft.com/exchange/org.mule.templates/template-sfdc2wday-user-bidirectional-sync)
- [Workday Worker to ServiceNow Service Request Migration (Workday ワーカーから ServiceNow サービス要求への移行)](https://anypoint.mulesoft.com/exchange/org.mule.templates/template-wday2snow-workerservicerequest-migration)
- [Salesforce to Workday Financials Account - Customer Migration (Salesforce から Workday 財務アカウントへ - 顧客の移行)](https://www.mulesoft.com/exchange/org.mule.templates/template-wday2sfdc-worker-migration)
- [Workday and ServiceNow Employee Aggregation (Workday と ServiceNow 従業員の集計)](https://anypoint.mulesoft.com/exchange/org.mule.templates/template-wday2snow-employee-aggregation)
- [Workday and Salesforce Worker Aggregation (Workday と Salesforce ワーカーの集計)](https://www.mulesoft.com/exchange/org.mule.templates/template-wday2sfdc-worker-aggregation)
- [Workday to ServiceNow Service Worker Migration (Workday から ServiceNow サービスワーカーの移行)](https://anypoint.mulesoft.com/exchange/org.mule.templates/template-wday2snow-worker-migration)
- [Workday Worker to ServiceNow Service Request Broadcast (Workday ワーカーから ServiceNow サービス要求へのブロードキャスト)](https://anypoint.mulesoft.com/exchange/org.mule.templates/template-wday2snow-worker2servicerequest-broadcast)
- [Workday Worker to ServiceNow User Broadcast (Workday ワーカーから ServiceNow ユーザーへのブロードキャスト)](https://anypoint.mulesoft.com/exchange/org.mule.templates/template-wday2snow-worker2user-broadcast)
- [Workday to Salesforce Worker Case Broadcast (Workday から Salesforce ワーカーケースへのブロードキャスト)](https://www.mulesoft.com/exchange/org.mule.templates/template-wday2sfdc-workercase-broadcast)

## [](#次のステップ)次のステップ

前提条件を満たし、テンプレートおよびサンプルを試したら、​[Anypoint Studio](https://docs.mulesoft.com/jp/workday-connector/14.1/workday-connector-studio)​ で独自のアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
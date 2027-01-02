---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ab8a604a23dbe81233bcde95d696df1e740cc19764e33896780aa5e0fa3929ff
title: Workday Connector - はじめに - Mule 4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/workday-connector/12.0/index.md
canonical_url: https://docs.mulesoft.com/jp/workday-connector/12.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 818e013502ca786356082084372ad473ef6eb01439fa317fffc3f48f071cb969
description: MuleSoft Documentation Site
products:
  - Workday Connector
release: "12.0"
latest: false
---
# Workday Connector - はじめに - Mule 4

サポートカテゴリ: [選択](https://www.mulesoft.com/legal/versioning-back-support-policy#anypoint-connectors)

Workday Connector バージョン 12.0

Workday 用 Anypoint Connector (Workday Connector) により、標準的な Workday 操作へのアクセスが可能になります。 Workday とは、Workday, Inc. が開発した Software-as-a-Service (SaaS) ソリューションです。 Workday により、人事、人材派遣、求人、業績評価など、財務および人事管理のための一連のソフトウェアアプリケーションが提供されます。

リリースノート: ​[Workday Connector リリースノート](https://docs.mulesoft.com/jp/release-notes/connector/workday-connector-release-notes-mule-4)  
Exchange: [Workday Connector](https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-workday-connector/)​

## [](#コネクタについて)コネクタについて

Anypoint Connector とは、Salesforce、Workday、ServiceNow、Twitter などの外部システムの API やリソースに接続できる Mule Runtime Engine 拡張機能です。

## [](#前提条件)前提条件

アプリケーションを作成する前に、Workday の対象リソースおよび Anypoint Platform へのアクセス権を持っている必要があります。Design Center または Anypoint Studio を使用して Mule アプリケーションを作成する方法も理解しておく必要があります。

## [](#対象者)対象者

- 初心者ユーザー
    
    Mule アプリケーションを作成するには、[「Design Center 設定」](https://docs.mulesoft.com/jp/workday-connector/12.0/workday-connector-design-center)​または[「Studio 設定」](https://docs.mulesoft.com/jp/workday-connector/12.0/workday-connector-studio)​を参照してください。 [「追加設定情報」](https://docs.mulesoft.com/jp/workday-connector/12.0/workday-connector-config-topics)​トピックは Workday Connector の理解を深めるために役立ちます。 [「例」](https://docs.mulesoft.com/jp/workday-connector/12.0/workday-connector-examples)​トピックには、コネクタを使用するための 1 つ以上のユースケースがあります。
- パワーユーザー
    
    [「XML および Maven サポート」](https://docs.mulesoft.com/jp/workday-connector/12.0/workday-connector-xml-maven)​トピックと[「例」](https://docs.mulesoft.com/jp/workday-connector/12.0/workday-connector-examples)​トピックを参照してください。

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

Workday Connector の一般的なユースケースは、Workday の標準的な操作の開始です。[「例」](https://docs.mulesoft.com/jp/workday-connector/12.0/workday-connector-examples)​のユースケースには、Workday での位置要求の作成や財務管理局への資金の追加が含まれます。

## [](#exchange-のテンプレートと例の使用について)Exchange のテンプレートと例の使用について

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

前提条件を満たし、テンプレートおよび例を試したら、[Design Center](https://docs.mulesoft.com/jp/workday-connector/12.0/workday-connector-design-center)​ または [Anypoint Studio](https://docs.mulesoft.com/jp/workday-connector/12.0/workday-connector-studio)​ でアプリケーションを作成できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
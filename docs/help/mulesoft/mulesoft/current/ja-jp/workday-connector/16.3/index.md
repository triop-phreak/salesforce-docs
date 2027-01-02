---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3a03d5ac98d2c896883601aecd59cded4869b3f0ad729585270350ebb3002680
title: Workday Connector 16.3
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/workday-connector/16.3/index.md
canonical_url: https://docs.mulesoft.com/jp/workday-connector/16.3/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 982383519685d51768408598d8aed5c24c0158e63a26d0eb88393436ab3b1718
description: MuleSoft Documentation Site
products:
  - Workday Connector
release: "16.3"
latest: false
---
# Workday Connector 16.3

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
- Anypoint Studio バージョン 4.3.0 以降

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

Workday Connector の一般的なユースケースを次に挙げます。

- **募集の迅速化**
    
    応募者のスクリーニングや候補者のフィードバックなどを行うアプリケーションのデータを統合して、募集プロセスを迅速化します。
- **従業員のオンボーディングとオフボーディングの自動化**
    
    複数のシステムをリアルタイムに確認できるようにすることで、従業員のオンボーディングとオフボーディング (給与、福利厚生登録、および ID とアクセスを管理するディレクトリサービスなど) を簡略化して、効率的でシームレスな環境を新しい従業員に提供します。
- **人材分析**
    
    Workday と複数のエンタープライズシステムを統合し、分析を実行して従業員に関するインサイトを得ます。これにより、人材の獲得と定着、報酬、学習、労働力の計画と開発などに関する戦略的な意思決定が促進されます。
- **財務の合理化**
    
    Workday の財務モジュールを使用して Workday を SAP や NetSuite などの ERP システムと統合することで、従業員に報酬を支払ったり、経費や手数料をリアルタイムで計上したり、重要な営業プロセス (見積から入金など) を自動化したりします。

これらのユースケースの例については、​[「Workday Connector の例」](https://docs.mulesoft.com/jp/workday-connector/16.3/workday-connector-examples)​を参照してください。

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

前提条件を満たし、テンプレートおよびサンプルを試したら、​[Anypoint Studio](https://docs.mulesoft.com/jp/workday-connector/16.3/workday-connector-studio)​ で独自のアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
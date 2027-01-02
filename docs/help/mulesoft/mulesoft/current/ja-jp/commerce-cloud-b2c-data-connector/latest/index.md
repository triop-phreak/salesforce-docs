---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a5f52743b9deb6456c1596b0b59350bfbe9c1c48c19a75df0e901bedc3a8ca2f
title: Salesforce Commerce Cloud B2C Data Connector
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/commerce-cloud-b2c-data-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/commerce-cloud-b2c-data-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: abc7ff5545b8d81b8f17c673c6561a3de50540bf7216f5d0293b592631bf9b5d
description: MuleSoft Documentation Site
products:
  - Salesforce Commerce Cloud B2C Data Connector
release: "1.0"
latest: true
---
# Salesforce Commerce Cloud B2C Data Connector

Unresolved include directive in modules/ROOT/pages/index.adoc - include::connectors::partial$b2c-connectors-deprecated.adoc\[\]

Salesforce Commerce Cloud B2C データ API 用 Anypoint Connector (B2C Data Connector) では、特定の設定を使用して Commerce Cloud データ API にアクセスし、必要に応じてデータにアクセスしたり、データを更新したり、データを削除したりできます。

Unresolved include directive in modules/ROOT/pages/index.adoc - include::connectors::partial$commerce-cloud-b2c-limitation.adoc\[\]

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Commerce Cloud データ API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

アプリケーションを作成する前に、以下が必要です。

- Anypoint Studio バージョン 7 以降
- Commerce Cloud ログイン情報 (データ API にアクセスするためのクライアント ID、クライアントシークレット、スコープなど)。  
    必要なログイン情報は、Salesforce チームから取得できます。

## [](#対象者)対象者

- 新規ユーザー: 以下を参照
    
    - Mule アプリケーションを作成するための​[「Anypoint Studio を使用した B2C Data Connector の設定」](https://docs.mulesoft.com/jp/commerce-cloud-b2c-data-connector/latest/commerce-cloud-b2c-data-connector-studio)​。
    - コネクタを使用するための 1 つ以上のユースケースがある​[「例」](https://docs.mulesoft.com/jp/commerce-cloud-b2c-data-connector/latest/commerce-cloud-b2c-data-connector-examples)​トピック。
- 高度なユーザー: 以下を参照
    
    - [XML と Maven のサポート](https://docs.mulesoft.com/jp/commerce-cloud-b2c-data-connector/latest/commerce-cloud-b2c-data-connector-xml-maven)
    - コネクタを使用するための 1 つ以上のユースケースがある​[「例」](https://docs.mulesoft.com/jp/commerce-cloud-b2c-data-connector/latest/commerce-cloud-b2c-data-connector-examples)​トピック。

## [](#認証種別)認証種別

B2C Data Connector 接続では、OAuth 2 アプリケーションプロバイダー認証種別を使用します。

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/commerce-cloud-b2c-data-connector/latest/commerce-cloud-b2c-data-connector-studio)​ で独自のアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 953ad2c8dbf22c4b14cb48d9f9949681337f1614d25f9741ac0f82bdfa83ce55
title: B2C Shop Connector 1.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/commerce-cloud-shop-api-connector/1.0/index.md
canonical_url: https://docs.mulesoft.com/jp/commerce-cloud-shop-api-connector/1.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5f410cf8641dd97d36e56167a77ef2f74bceca5935dd8d5d0d4b5ddadb172f44
description: MuleSoft Documentation Site
products:
  - Salesforce Commerce Cloud B2C Shop API Connector
release: "1.0"
latest: false
---
# B2C Shop Connector 1.0

Salesforce Commerce Cloud B2C Shop API 用 Anypoint Connector (B2C Shop Connector) を使用すると、クライアントは店舗の顧客として、または顧客の代わりに買い物をするエージェントとして、Commerce Cloud B2C API システムを操作できます。

互換性と修正された問題については、「Commerce Cloud B2C Shop Connector リリースノート」を参照してください。

Unresolved include directive in modules/ROOT/pages/index.adoc - include::connectors::partial$commerce-cloud-b2c-limitation.adoc\[\]

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Salesforce Commerce Cloud Shop API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、以下にアクセスできる必要があります。

- Commerce Cloud B2C Shop Connector の対象リソース
- Anypoint Platform
- Anypoint Studio バージョン 7.1 以降
- Shop API にアクセスするために必要な Salesforce が提供する Commerce Cloud ログイン情報 (クライアント ID、クライアントシークレット、スコープなど)。

## [](#コネクタの一般的な使用方法)コネクタの一般的な使用方法

次に、B2C Shop Connector の一般的なユースケースを示します。

- バスケットの作成
- バスケットへの品目の追加
- 納入先の詳細の追加
- 注文の実行

シンプルなユースケースについては、​[「例」](https://docs.mulesoft.com/jp/commerce-cloud-shop-api-connector/1.0/shop-api-connector-examples)​を参照してください。

## [](#対象者)対象者

- 新規ユーザー
    
    Mule アプリケーションを作成するには、次を参照してください。
- [Anypoint Studio を使用した Commerce Cloud B2C Connector の設定](https://docs.mulesoft.com/jp/commerce-cloud-shop-api-connector/1.0/shop-api-connector-studio)
- [例](https://docs.mulesoft.com/jp/commerce-cloud-shop-api-connector/1.0/shop-api-connector-examples)
- 高度なユーザー
- 以下を参照してください。
- [XML と Maven のサポート](https://docs.mulesoft.com/jp/commerce-cloud-shop-api-connector/1.0/shop-api-connector-xml-maven)
- [例](https://docs.mulesoft.com/jp/commerce-cloud-shop-api-connector/1.0/shop-api-connector-examples)

## [](#接続種別)接続種別

B2C Shop Connector 接続は、次の認証種別を使用します。

- Customers Auth (顧客認証)  
    **Authorize Customer**​ 操作を使用して生成されたベアラートークンを使用します。
- OAuth 2.0  
    ユーザーアカウントをホストするサービスにユーザー認証を委任します。

認証種別の設定についての詳細は、​[「Anypoint Studio を使用した Commerce Cloud B2C Shop Connector の設定」](https://docs.mulesoft.com/jp/commerce-cloud-shop-api-connector/1.0/shop-api-connector-studio)​を参照してください。

## [](#次のステップ)次のステップ

前提条件を満たし、テンプレートおよびサンプルを試したら、​[Anypoint Studio](https://docs.mulesoft.com/jp/commerce-cloud-shop-api-connector/1.0/shop-api-connector-studio)​ でアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: eb5547cde8b9230046626fc8404ef63926231df4e6dc15557f9214524242c9f6
title: Salesforce Composite Connector 2.14
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/salesforce-composite-connector/2.14/index.md
canonical_url: https://docs.mulesoft.com/jp/salesforce-composite-connector/2.14/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 170af24d1064ca574de3ca4a0c4f28a634fb128570a365e88d4f2004368fbd42
description: MuleSoft Documentation Site
products:
  - Salesforce Composite Connector
release: "2.14"
latest: false
---
# Salesforce Composite Connector 2.14

Salesforce Composite 用 Anypoint Connector では、Salesforce Batch API および sObject Tree API を操作できます。このコネクタでは、下位要求を準備し、1 つのバッチで実行して、結果を解析するための便利なメソッドが公開されています。

また、Salesforce Composite Connector を使用すると、バッチ操作とは別の ​**Create sobject tree**​ 操作を使用して SObject ツリーを作成することもできます。

このコネクタでは、実行のためおよび以下を行うための DataSense が提供されています。

- 下位要求を準備して応答を解析する
- SObject ツリーを作成する

互換性と解決された問題に関する情報は、「Salesforce Composite Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Salesforce Composite API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

アプリケーションを作成する前に、以下が必要です。

- Salesforce Composite の対象リソースにアクセスするためのログイン情報
- Anypoint Studio バージョン 7.0 以降

## [](#認証種別)認証種別

Salesforce Composite Connector 接続では、次の認証種別を使用します。

- OAuth v2.0
- OAuth JWT
- OAuth SAML
- OAuth のユーザー名とパスワード
- トークン接続

これらの認証種別の設定についての詳細は、​[「Anypoint Studio を使用した Salesforce Composite Connector の設定」](https://docs.mulesoft.com/jp/salesforce-composite-connector/2.14/salesforce-composite-connector-studio)​を参照してください。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
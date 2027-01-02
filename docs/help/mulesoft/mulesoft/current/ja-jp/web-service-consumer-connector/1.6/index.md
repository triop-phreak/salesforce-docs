---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b2baaf8e2031bac2d746e64f942cd36c6a34938ed28e4ff28cb6daa6d0e7ccf1
title: Web Service Consumer Connector 1.6
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/web-service-consumer-connector/1.6/index.md
canonical_url: https://docs.mulesoft.com/jp/web-service-consumer-connector/1.6/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8df18dfa9fd4e8ba6c6fc70b4600d13f74d929bcb168e5f5b21af29d5a148711
description: MuleSoft Documentation Site
products:
  - Web Service Consumer Connector
release: "1.6"
latest: false
---
# Web Service Consumer Connector 1.6

Web サービスコンシューマー用 Anypoint Connector (Web Service Consumer Connector) は、SOAP Web サービスを Mule アプリケーションからコンシュームして外部ソースからデータを取得します。多くの場合、Workday 用 Anypoint Connector (Workday Connector) または ServiceNow 用 Anypoint Connector (ServiceNow Connector) を使用してサービスプロバイダーに接続できますが、特定の Web サービス用のコネクタがない場合、サービスをコンシュームする最も簡単な方法は、Web Service Consumer Connector を使用することです。

このコネクタの主な機能は次のとおりです。

- DOC リテラル Web サービスをコンシュームする機能。
- SOAP マルチパートメッセージの使用。
- SOAP ヘッダーの使用。
- SOAP ヘッダー、SOAP 本文、添付ファイルの DataSense のサポート。
- 操作内に埋め込まれた DataWeave 変換の使用。
- 添付ファイルと MTOM 処理を使用する SOAP の統一された体験のサポート。
- トランスポートとしてのカスタム HTTP 設定。
- Web サービスセキュリティ (WS-Security) のサポート。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Web Service Consumer Connector では、RPC WSDL (リモートプロシージャーコールの Web Service Descripting Language) をサポートしていません。</td></tr></tbody></table>

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- SOAP および WSDL
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素
- グローバル要素
- DataWeave
- Anypoint Studio を使用した Mule アプリケーションの作成

アプリケーションを作成するには、Anypoint Studio へのアクセスが必要です。

## [](#対象者)対象者

- 新規ユーザーは、以下をお読みください。
    
    - [Studio 設定](https://docs.mulesoft.com/jp/web-service-consumer-connector/1.6/web-service-consumer-studio)
    - [追加の設定情報](https://docs.mulesoft.com/jp/web-service-consumer-connector/1.6/web-service-consumer-config-topics) (Web Service Consumer Connector の理解を深めるために役立ちます)
    - [「例」](https://docs.mulesoft.com/jp/web-service-consumer-connector/1.6/web-service-consumer-examples)​には、コネクタのユースケースが 1 つ以上用意されています。
- 高度なユーザーは、以下をお読みください。
    
    - [XML と Maven のサポート](https://docs.mulesoft.com/jp/web-service-consumer-connector/1.6/web-service-consumer-xml-maven)
    - [追加の設定情報](https://docs.mulesoft.com/jp/web-service-consumer-connector/1.6/web-service-consumer-config-topics)
    - [「例」](https://docs.mulesoft.com/jp/web-service-consumer-connector/1.6/web-service-consumer-examples)​には、コネクタのユースケースが 1 つ以上用意されています。

## [](#次のステップ)次のステップ

前提条件を満たし、テンプレートおよびサンプルを試したら、​[Anypoint Studio](https://docs.mulesoft.com/jp/web-service-consumer-connector/1.6/web-service-consumer-studio)​ でアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Exchange の Web サービスコンシューマー](https://anypoint.mulesoft.com/exchange/org.mule.connectors/mule-wsc-connector/)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
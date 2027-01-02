---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: efebccfb65bc157b2eef56027cfdfa1fbf5ac5e491b4a7a30ad70a126fa86f46
title: Web Service Consumer Connector 1.7
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/web-service-consumer-connector/1.7/index.md
canonical_url: https://docs.mulesoft.com/jp/web-service-consumer-connector/1.7/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8092c65d3243e2bb14b6acf801745215b353282df77a5d524278d5bcfddb3dfc
description: MuleSoft Documentation Site
products:
  - Web Service Consumer Connector
release: "1.7"
latest: false
---
# Web Service Consumer Connector 1.7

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

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/web-service-consumer-connector/1.7/web-service-consumer-studio)​ でアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Exchange の Web サービスコンシューマー](https://anypoint.mulesoft.com/exchange/org.mule.connectors/mule-wsc-connector/)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
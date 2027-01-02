---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5e5d933cde70f1a2451e384ec54ca0eed175714784c18b9018142492f75d5b2d
title: NetSuite Connector 10.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/netsuite-connector/10.0/index.md
canonical_url: https://docs.mulesoft.com/jp/netsuite-connector/10.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b5c8c7cc3f14ea77bc383e034d85c6975948cf766ada93710ff7e4cadef2826b
description: MuleSoft Documentation Site
products:
  - NetSuite Connector
release: "10.0"
latest: false
---
# NetSuite Connector 10.0

NetSuite 用 Anypoint Connector (NetSuite Connector) は、NetSuite とオンプレミスまたはクラウドのサードパーティアプリケーション間でデータを同期し、ビジネスプロセスを自動化します。NetSuite はコアビジネスプロセス、ERP 財務、CRM、E コマース、在庫などの管理に役立つクラウドベースのビジネス管理ソフトウェアを提供しています。

NetSuite Connector では、以下の機能が提供されます。

- SOAP ベースのインテグレーション
- NetSuite ビジネスオブジェクトの生成
- さまざまな認証レベル
- エラー処理サポート
- SuiteScript で作成された API を公開する RESTlets への REST コールを使用した NetSuite へのアクセス

互換性と解決された問題に関する情報は、​[「NetSuite Connector リリースノート」](https://docs.mulesoft.com/jp/release-notes/connector/netsuite-connector-release-notes-mule-4)​を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- NetSuite API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素
- グローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

Web サービス機能が有効になっている NetSuite アカウントも必要です。

## [](#対象者)対象者

- 新規ユーザー
    
    Mule アプリケーションを作成するには、​[「Studio 設定」](https://docs.mulesoft.com/jp/netsuite-connector/10.0/netsuite-studio-configure)​を参照してください。
- 高度なユーザー
    
    - [NetSuite の例](https://docs.mulesoft.com/jp/netsuite-connector/10.0/netsuite-examples)​を試してください。
    - コネクタをスタンドアロンアプリケーションとして開発するには、​[「XML および Maven サポート」](https://docs.mulesoft.com/jp/netsuite-connector/10.0/netsuite-connector-xml-maven)​を参照してください。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange の NetSuite Connector](https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-netsuite-connector/)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [NetSuite リファレンス](https://docs.mulesoft.com/jp/netsuite-connector/10.0/netsuite-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
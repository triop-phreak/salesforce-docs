---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a125a15faa6f0b8bebab85f59992f4ca74123613231704d0ae7afc5c15ceca0f
title: NetSuite Restlet Connector 1.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/netsuite-restlet-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/netsuite-restlet-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1ff4e7d08f76980be33e5bca4966446b09ae06b7c5339811a57dda0e689e07fd
description: MuleSoft Documentation Site
products:
  - NetSuite Restlet Connector
release: "1.0"
latest: true
---
# NetSuite Restlet Connector 1.0

NetSuite Restlet 用 Anypoint Connector (NetSuite Restlet Connector) は、NetSuite とオンプレミスまたはクラウドのサードパーティアプリケーション間でデータを同期し、ビジネスプロセスを自動化します。NetSuite はコアビジネスプロセス、ERP 財務、CRM、E コマース、在庫などの管理に役立つクラウドベースのビジネス管理ソフトウェアを提供しています。

NetSuite Restlet Connector では、以下の機能が提供されます。

- NetSuite ビジネスオブジェクトの生成
- さまざまな認証レベル
- エラー処理サポート
- SuiteScript で作成された API を公開する RESTlets への REST コールを使用した NetSuite へのアクセス

互換性と解決された問題に関する情報は、「NetSuite Restlet Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- NetSuite API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素
- グローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

Web サービス機能が有効になっている NetSuite アカウントも必要です。

## [](#接続種別)接続種別

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">NetSuite Restlet Connector では OAuth 1.0 のみがサポートされています。</td></tr></tbody></table>

NetSuite Restlet 接続では、次の認証種別を使用します。

- Restlet Login (Restlet ログイン)
    
    ログインを呼び出して、NetSuite に対する認証を行います。
- Restlet Token (RESTlet トークン)
    
    NetSuite 環境内で確立されているコンシューマーおよびトークンのキーまたはシークレットの組み合わせのいずれかを使用して、NetSuite への認証を行います。

認証種別の設定についての詳細は、​[「コネクタのグローバル要素の設定」](https://docs.mulesoft.com/jp/netsuite-restlet-connector/latest/netsuite-restlet-studio-configure#configure-global-element)​を参照してください。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [NetSuite Restlet リファレンス](https://docs.mulesoft.com/jp/netsuite-restlet-connector/latest/netsuite-restlet-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f98e2fed547ff4741caab3c83800214587e0d4beff89a4212b35302c4bdaa126
title: Redis Connector 5.4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/redis-connector/5.4/index.md
canonical_url: https://docs.mulesoft.com/jp/redis-connector/5.4/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 32f59c838341a0342b8889aa3948f420d51cf41dfdeb9f5bc4155ddaa94b8bc4
description: MuleSoft Documentation Site
products:
  - Redis Connector
release: "5.4"
latest: true
---
# Redis Connector 5.4

Remote Dictionary Server 用 Anypoint Connector (Redis Connector) は、オープンソースのメモリ内データ構造ストアであり、ユーザープロファイルのキャッシュ、リーダーボードの作成、Web サイトでのリアルタイムアクティビティの追跡、スパムの除去に使用されます。Redis Connector はメッセージキューやカスタムオブジェクトストアなどとして使用できます。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Redis API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素
- グローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、Redis の対象リソースへのアクセス権を持っている必要があります。

## [](#対象者)対象者

- 新規ユーザー: 以下を参照
    
    - [Anypoint Studio を使用した Redis Connector の設定](https://docs.mulesoft.com/jp/redis-connector/5.4/redis-connector-studio)
    - [例](https://docs.mulesoft.com/jp/redis-connector/5.4/redis-connector-examples)​ (コネクタのユースケースが提供されています)
- 高度なユーザー: 以下を参照
    
    - [XML と Maven のサポート](https://docs.mulesoft.com/jp/redis-connector/5.4/redis-connector-xml-maven)
    - [「例」](https://docs.mulesoft.com/jp/redis-connector/5.4/redis-connector-examples)​のトピック

## [](#接続種別)接続種別

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Redis Connector はパスワードベースの認証のみをサポートしています。Redis Connector は現在、ロールベースのアクセス制御 (RBAC) をサポートしていません。</td></tr></tbody></table>

Redis Connector では次の接続種別を使用します。

- Clustered (クラスター)
- NonClustered
- Sentinel (センチネル)

## [](#次のステップ)次のステップ

前提条件を満たし、例を試したら、​[Anypoint Studio](https://docs.mulesoft.com/jp/redis-connector/5.4/redis-connector-studio)​ でアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Anypoint Exchange での Redis](https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-redis-connector/)
- [EU Anypoint Exchange での Redis](https://eu1.anypoint.mulesoft.com/exchange/com.mulesoft.connectors/mule-redis-connector/)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
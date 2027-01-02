---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 10689cd86e88239fa9feda2f4a456d1e3b6094a0323fdad18c8b4b59981fb354
title: Runtime Manager エージェント API
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/runtime-manager-agent-api.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/runtime-manager-agent-api
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 487cc7fdd35519912593f6400e0a79fede9cd54a9d1e15998cdfc7417d360c69
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# Runtime Manager エージェント API

Runtime Manager エージェント API により、REST API を使用してオンプレミスの Mule Runtime Engine を直接管理できます。

大半のユースケースでは、Runtime Manager エージェントのみをインストールして設定する必要があります。 Runtime Manager とオンプレミスの Mule インスタンス間の通信を管理する以外に Runtime Manager エージェントを使用するには、Runtime Manager エージェント API を使用します。

Runtime Manager エージェントの REST API を使用すると、次のエージェント機能にプログラムでアクセスできます。

- Mule アプリケーションのデプロイ。
- Mule ドメインのデプロイ。
- Mule サーバークラスターの作成。
- JMX beans の監視。
- システムプロパティの設定。
- ログレベルの設定。
- 次のような Mule エージェントプラグインの設定:
    
    - イベント追跡
    - Splunk の統合
    - ELK の統合

API によってサポートされるすべての操作の対話型リファレンスは、Exchange の [「Runtime Manager エージェント API」](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/mule-agent-plugin-api/minor/1.1/pages/home/)​を参照してください。

## [](#関連情報)関連情報

- [Runtime Manager エージェントのインストールまたは更新](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent)
- [JMX サービス](https://docs.mulesoft.com/jp/runtime-manager/jmx-service)
- [Runtime Manager エージェント通知](https://docs.mulesoft.com/jp/runtime-manager/runtime-manager-agent-notifications)
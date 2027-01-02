---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f58af3c715d50d77488f3488ecf03f00eea6371aff051a0864ed44a4200dbd38
title: CloudHub の WebSockets Connector
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/websockets-connector/latest/websockets-connector-cloudhub.md
canonical_url: https://docs.mulesoft.com/jp/websockets-connector/latest/websockets-connector-cloudhub
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 339c3f40a5dfe6ae8671087f0317926b35989cb5a8b2b819e80ce066c80747ae
description: MuleSoft Documentation Site
products:
  - WebSockets Connector
release: "1.0"
latest: true
---
# CloudHub の WebSockets Connector

インバウンド WebSockets エンドポイント、アウトバウンド WebSockets エンドポイント、またはその両方が含まれる Mule アプリケーションを CloudHub にデプロイできます。

アプリケーションにインバウンド WebSockets エンドポイントのみが含まれる場合、アプリケーションを CloudHub にデプロイするには、次の手順を実行する必要があります。

1. Anypoint Virtual Private Cloud (VPC) を設定します。
2. 専用ロードバランサーをセットアップして、WS および WSS トラフィックを Mule アプリケーションを介してルーティングします。

インバウンド WebSocket エンドポイントをセットアップする手順は、次のとおりです。

1. 次のいずれかのポートでリスンするように WebSockets インバウンドリスナー (​`<ws:inbound-listener>`​) を設定します。
    
    - `0.0.0.0`​。
    - WS 経由で通信するには、リスナーポートを ​`8091`​ に設定します。
    - WSS 経由で通信するには、リスナーポートを ​`8092`​ に設定します。
2. VPC にアプリケーションをデプロイします。
3. 専用ロードバランサーの URL マッピングルールをセットアップして、URI を特定のアプリケーションに関連付けます。
    
    たとえば、アプリケーション名が「my-websockets-mule-app」である場合、次のようにルールを定義できます。
    
    - Input Path (入力パス): `/my-websockets-mule-app/`
    - Target App (対象アプリケーション): `my-websockets-mule-app`
    - Output Path (出力パス): `/`
    - Protocol (プロトコル): `ws`

このルールでは、実行されたすべての要求が専用ロードバランサーの URL に、指定した入力パスが Mule アプリケーションのルートパス ​`/`​ にルーティングされます。ロードバランサーの名前によって、割り当てられる URL が決まるため、この例では、ロードバランサーに ​`mylb`​ という名前を付けた場合、​`ws://mylb.lb.anypointdns.net:80/my-websockets-mule-app/`​ を参照して、WebSockets リスナーに接続する必要があります。

専用ロードバランサーは、ポート 80 に発行されたすべての要求をアプリケーションのポート 8091 (すべての WS 接続用のポート) に転送します。ただし、WSS を使用している場合、ポート 443 に要求を発行すると、これらの要求は Mule アプリケーションのポート 8092 に転送されます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">CloudHub 2.0 デプロイメントでは、WebSockets をサポートする Mule アプリケーションが CloudHub 2.0 にデプロイされる他の Mule アプリケーションと同じ方法でデプロイされます。詳細は、<a href="https://docs.mulesoft.com/cloudhub-2/ch2-deploy" class="xref page">Deploying Apps to CloudHub 2.0</a>を参照してください。</td></tr></tbody></table>

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
- [VPC ネットワークアーキテクチャ](https://docs.mulesoft.com/cloudhub/vpc-architecture-concept)
- [専用ロードバランサーアーキテクチャ](https://docs.mulesoft.com/cloudhub/lb-architecture)
- [専用ロードバランサーのマッピングルール](https://docs.mulesoft.com/cloudhub/lb-mapping-rules)
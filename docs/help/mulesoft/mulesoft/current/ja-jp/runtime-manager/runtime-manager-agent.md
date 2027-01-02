---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4892037385c5386fe8d75b2e52b4e7d45b91b091da74feebb89161ba1a0c460e
title: Runtime Manager エージェント
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/runtime-manager-agent.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/runtime-manager-agent
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c4e084b67fa756bc124d890b7d95c0672a6e460684c9147531b265d5ed086d42
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# Runtime Manager エージェント

 [![logo server active](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition](deployment-strategies#anypoint-platform-private-cloud-edition)

Anypoint Runtime Manager エージェントは、Mule Runtime Engine との通信を可能にする Mule Runtime Engine のプラグインです。 Runtime Manager (MuleSoft が管理するクラウドコンソールと Anypoint Platform Private Cloud Edition の両方) では、このエージェントを使用して登録済みの Mule インスタンスと通信します。

Runtime Manager エージェントと Runtime Manager との通信がどのように行われるかについては、​[「デプロイメントオプション」](https://docs.mulesoft.com/jp/runtime-manager/deployment-strategies)​を参照してください。

Runtime Manager は、Mule の Enterprise バージョンのみで使用でき、Community バージョンでは使用できません。 エージェントでは、Mule バージョン 3.6.0 以降がサポートされています。

外部システムからエージェント API をコールして Runtime Manager エージェントを使用し、Mule インスタンスを監視および制御したり、Mule のデータを外部システムに公開したりできます。Runtime Manager エージェントには次のような機能があります。

- アプリケーション、ドメイン、サーバーの制御:
    
    - アプリケーションをリスト、デプロイ、アンデプロイ、状況の取得、開始または停止する
    - ドメインをリスト、デプロイ、アンデプロイ、または再デプロイする (REST トランスポートのみ)
- 外部分析システムへの Mule メトリクスの公開

## [](#前提条件)前提条件

- Mule の最新バージョンがインストールされていること。
    
    最新バージョンのエージェントをダウンロードするには、​[「Download the Agent From MuleSoft Help Center (MuleSoft ヘルプセンターからのエージェントのダウンロード)」](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent#download-the-agent-from-the-support-portal)​を参照してください。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">エージェントのダウンロードには Enterprise サポートアカウントが必要です。</td></tr></tbody></table>
- Enterprise ライセンスが最新であること。
    
    Enterprise ライセンスの入手とインストールについては、​[「Enterprise ライセンスのインストール」](https://docs.mulesoft.com/on-premises/latest/installing-an-enterprise-license)​を参照してください。

## [](#インストールの場所)インストールの場所

Runtime Manager エージェントは、​`$MULE_HOME/plugins`​ ディレクトリにインストールされ、1 つの ​`mule-agent.yml`​ ファイルから設定を読み込みます。インストール手順とダウンロードリンクについては、​[「Runtime Manager エージェントのインストールまたは更新」](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent)​を参照してください。

## [](#通信プロトコル)通信プロトコル

Runtime Manager エージェントでは、2 つの通信プロトコルがサポートされています。

- **WebSockets**
    
    エージェントから Runtime Manager (クラウドベースまたは PCE コンソール) への接続を確立します。
    
    エージェントを Runtime Manager に登録すると、エージェントは最初に Runtime Manager とのアウトバウンド HTTPS 接続を確立します。この接続は、Runtime Manager とエージェント間で、新しいセキュアな全二重 WebSocket 接続を確立します。Mule が起動すると、エージェントは Runtime Manager に安全に接続して、Runtime Manager コンソールを使用して Mule をリモートで監視してできるようにします。
    
    Mule の実行中にこのリンクがダウンすると、統計や分析のデータは WebSocket 接続が再確立されるまでバッファに格納されます。また、WebSockets 接続が切断された場合に備えた再接続戦略もあります。
    
    詳細は、​[「Runtime Manager エージェントのインストールまたは更新」](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent)​を参照してください。
- **REST**
    
    Mule と外部クライアントとの直接 REST 接続 (セキュアまたは非セキュア) を可能にします。
    
    これによって、外部クライアントは ​[Runtime Manager エージェントの REST API](https://docs.mulesoft.com/jp/runtime-manager/runtime-manager-agent-api)​ を使用して直接 Mule にアクセスし、管理できます。
    
    詳細は、​[「amc\_setup パラメーターによる REST 接続の設定」](https://docs.mulesoft.com/jp/runtime-manager/rtm-agent-REST-connections)​を参照してください。

`mule-agent.yml`​ ファイルを手動で編集して、両方の通信接続でエージェントを設定できます。​[「REST エージェントトランスポートと WebSocket トランスポートの両方の有効化」](https://docs.mulesoft.com/jp/runtime-manager/rtm-agent-config-yaml#enable-both-rest-agent-transport-and-websocket-transport)​を参照してください。

## [](#外部システムへの接続)外部システムへの接続

Mule を外部システムに接続するようにエージェントのプラグインを設定できます。インストールスクリプト (​`amc_setup`​) のパラメーターを使用して、通信方式と外部システムを選択します。

また、MuleSoft は Runtime Manager 外部からの監視を可能にするオープンソースの Runtime Manager エージェントモジュールを提供しています。これらのモジュールは無保証で提供されており、MuleSoft からサポートを受けることはできません。これらのモジュールにアクセスするには、以下の GitHub リポジトリを参照してください。

エージェントモジュール (一般)

- [Mule 4.x エージェント](https://github.com/mulesoft/mule-agent-plugin/tree/master-mule-4.x/mule-agent-modules)
- [Mule 3.x エージェント](https://github.com/mulesoft/mule-agent-plugin/tree/master-mule-3.x/mule-agent-modules)

JMX パブリッシャーモジュール

- [Mule 4.x エージェント](https://github.com/mulesoft/mule-agent-plugin/tree/master-mule-4.x/mule-agent-modules/mule-agent-monitoring-publishers)
- [Mule 3.x エージェント](https://github.com/mulesoft/mule-agent-plugin/tree/master-mule-3.x/mule-agent-modules/mule-agent-monitoring-publishers)

## [](#関連情報)関連情報

- [Runtime Manager エージェントのインストールまたは更新](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent)
- [amc\_setup パラメーター](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent#amc_setup-parameters)
- [Runtime Manager エージェントアーキテクチャ](https://docs.mulesoft.com/jp/runtime-manager/runtime-manager-agent-architecture)
- [JMX サービス](https://docs.mulesoft.com/jp/runtime-manager/jmx-service)
- [Runtime Manager エージェントの拡張](https://docs.mulesoft.com/jp/runtime-manager/extending-the-runtime-manager-agent)
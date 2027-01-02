---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3a1853a876a6b5488f8afa6355bfe561d1b8793240dc1de9f77ee4be7b20b928
title: アプリケーションとサーバーの監視
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/monitoring.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/monitoring
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6e9330105db60e701d0e561ec81856cdc7bb778f59f321739b71985ceaf733b8
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# アプリケーションとサーバーの監視

アプリケーションをデプロイしたら、Runtime Manager の監視ダッシュボードを使用して、アプリケーションのパフォーマンスを監視します。アプリケーションをオンプレミスサーバーにデプロイした場合は、サーバーも監視できます。

使用している​[デプロイメントオプション](https://docs.mulesoft.com/jp/runtime-manager/deployment-strategies)​により、アラート、ダッシュボード、通知、フローメトリクスなど、使用できるリソースが異なります。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">CloudHub 2.0 デプロイメントでは、Runtime Manager の監視機能はアプリケーションでのみ使用できます。詳細は、​<a href="https://docs.mulesoft.com/cloudhub-2/ch2-monitor-apps" class="xref page">「CloudHub 2.0 にデプロイされたアプリケーションの監視」</a>​を参照してください。</td></tr></tbody></table>

## [](#サーバーの監視)サーバーの監視

オンプレミスでデプロイしたアプリケーションでは、以下のツールを使用してサーバーの情報を取得できます。

- [アラート](https://docs.mulesoft.com/jp/runtime-manager/alerts-on-runtime-manager#conditions-on-mule-servers) [![logo cloud active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-cloud-active.png "CloudHub")](deployment-strategies#cloudhub-deployments) [![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-hybrid-active.png "ハイブリッド")](deployment-strategies#hybrid-deployments)
    
    重要なイベントが発生したらメールアラートを送信します。これらのアラートがトリガーされた日時の履歴にアクセスすることもできます。
- [ダッシュボードの監視](https://docs.mulesoft.com/jp/runtime-manager/monitoring-dashboards#the-dashboard-for-a-server) [![logo cloud active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-cloud-active.png "CloudHub")](deployment-strategies#cloudhub-deployments) [![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-hybrid-active.png "ハイブリッド")](deployment-strategies#hybrid-deployments) [![logo server active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-server-active.png "Anypoint Platform PCE")](deployment-strategies#anypoint-platform-pce-deployments) [![logo rtf active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-rtf-active.png "Runtime Fabric")](deployment-strategies#anypoint-runtime-fabric-deployments)
    
    サービス使用量と利用可能な処理能力に関するパフォーマンスの重要なメトリクスの推移を参照します。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Mule が Windows で動作している場合に Runtime Manager の監視ダッシュボードを使用するには、​<strong>パフォーマンスログユーザー</strong>​グループに属するユーザーが Mule サービスを起動する必要があります。</td></tr></tbody></table>

## [](#関連情報)関連情報

- [ダッシュボードの監視](https://docs.mulesoft.com/jp/runtime-manager/monitoring-dashboards)
- [Mule の起動と停止](https://docs.mulesoft.com/on-premises/latest/starting-and-stopping-mule-esb#starting-mule-as-a-windows-service)
- [アラートの設定](https://docs.mulesoft.com/jp/runtime-manager/alerts-on-runtime-manager)
- [Runtime Manager の通知](https://docs.mulesoft.com/cloudhub/notifications-on-runtime-manager)
- [カスタムアプリケーションアラートおよび通知](https://docs.mulesoft.com/cloudhub/custom-application-alerts)
- [フローメトリクス](https://docs.mulesoft.com/jp/runtime-manager/flow-metrics)
- [デプロイされたアプリケーションの管理](https://docs.mulesoft.com/jp/runtime-manager/managing-deployed-applications)
- [デプロイメントオプション](https://docs.mulesoft.com/jp/runtime-manager/deployment-strategies)
- [インサイト](https://docs.mulesoft.com/jp/runtime-manager/insight)
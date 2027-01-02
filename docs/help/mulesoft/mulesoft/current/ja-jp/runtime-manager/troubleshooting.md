---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9e57793f44fd4d5aeb2dc9648520a47c8f94a9154a49f12a37af139958345566
title: トラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/troubleshooting.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 54900bc4bd37608d26811a70ca9377adf0b40e44e653c18a2bbbb86ca2df4878
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# トラブルシューティング

 [![logo cloudhub 2.0 active](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/clouds.svg "CloudHub 2.0")CloudHub 2.0](deployment-strategies#cloudhub-2-0)[ ![logo cloudhub active](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/cloudhub.svg "CloudHub")CloudHub ](deployment-strategies#cloudhub)[ ![logo server active](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition ](deployment-strategies#anypoint-platform-private-cloud-edition)[ ![logo rtf active](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/cloud-gear.svg "Runtime Fabric")Runtime Fabric](deployment-strategies#anypoint-runtime-fabric-deployments)

デプロイされたアプリケーションで問題が発生した場合、Runtime Manager には、その原因を突き止めるのに役立つツールがいくつか用意されています。

使用できるトラブルシューティングリソースは、デプロイ戦略によって異なります。

## [](#アプリケーションのトラブルシューティング)アプリケーションのトラブルシューティング

アプリケーションをトラブルシューティングするための情報にアクセスするには、次のツールを使用します。

- [インサイト](https://docs.mulesoft.com/jp/runtime-manager/insight) [![logo cloud active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-cloud-active.png "CloudHub")](deployment-strategies#cloudhub-deployments) [![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-hybrid-active.png "ハイブリッド")](deployment-strategies#hybrid-deployments)
    
    重要なメトリクスを表示するダッシュボードにアクセスして、個々のトランザクションレベルでイベントの詳細を参照できます。
- [API 機能監視](https://docs.mulesoft.com/jp/api-functional-monitoring/) [![logo cloud active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-cloud-active.png "CloudHub")](deployment-strategies#cloudhub-deployments) [![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-hybrid-active.png "ハイブリッド")](deployment-strategies#hybrid-deployments) [![logo server active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-server-active.png "Anypoint Platform PCE")](deployment-strategies#anypoint-platform-pce-deployments) [![logo rtf active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-rtf-active.png "Runtime Fabric")](deployment-strategies#anypoint-runtime-fabric-deployments)
    
    API 機能監視を使用すると、テストを自動化してレポートを生成し、API 機能を検証して API が生成する結果を確認できます。ソフトウェア開発ライフサイクルの各フェーズと本番環境で API を監視できます。
- アプリケーションログデータの表示 [![logo cloud2 active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-cloud2-active.png "CloudHub 2.0")](deployment-strategies#cloudhub-2-0) [![logo cloud active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-cloud-active.png "CloudHub")](deployment-strategies#cloudhub-deployments)
    
    [CloudHub](https://docs.mulesoft.com/cloudhub/viewing-log-data)​ と ​[CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-view-logs)​ にデプロイしたアプリケーションでは、各ワーカーとレプリカのデプロイメントのメッセージとイベントを含むログデータと Mule Runtime Engine ログへのアクセスが可能になります。
    
    独自のサーバーにデプロイされたアプリケーションの場合は、サードパーティソフトウェアにログデータをエクスポートして参照できます。

## [](#サーバーのトラブルシューティング)サーバーのトラブルシューティング

[![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-hybrid-active.png "Hybrid")](deployment-strategies#hybrid-deployments) [![logo server active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-server-active.png "Anypoint Platform PCE")](deployment-strategies#anypoint-platform-pce-deployments)

独自のサーバーにデプロイされたアプリケーションでは、次のツールを使用してトラブルシューティングに役立つ情報にアクセスできます。

- [サーバーの監視](https://docs.mulesoft.com/jp/runtime-manager/monitoring#monitoring-servers)
    
    アラートとダッシュボードを使用して、サーバーに関する情報を取得します。
- [外部分析ツールへのデータのエクスポート](https://docs.mulesoft.com/jp/runtime-manager/sending-data-from-arm-to-external-analytics-software)
    
    Splunk や ELK などの外部ツールにデータを送信します。

## [](#関連情報)関連情報

- [デプロイされたアプリケーションの管理](https://docs.mulesoft.com/jp/runtime-manager/managing-deployed-applications)
- [CloudHub へのデプロイ](https://docs.mulesoft.com/cloudhub/deploying-to-cloudhub)
- [Deploying Apps to CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-deploy)
- [アラート](https://docs.mulesoft.com/jp/runtime-manager/alerts-on-runtime-manager)
- [監視](https://docs.mulesoft.com/jp/runtime-manager/monitoring)
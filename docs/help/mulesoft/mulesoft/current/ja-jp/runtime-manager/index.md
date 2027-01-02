---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fe2408c8dde69bdb92d60dfd53e733889859421154c797981e3bc7ffb0268c64
title: Anypoint Runtime Manager
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/index.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bee2e1fb616f55c61650973b59a9db9727ed9341031db99e8f628dcc18fe15ec
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# Anypoint Runtime Manager

 [![logo cloudhub 2.0 active](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/clouds.svg "CloudHub 2.0")CloudHub 2.0](deployment-strategies#cloudhub-2-0)[ ![logo cloudhub active](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/cloudhub.svg "CloudHub")CloudHub ](deployment-strategies#cloudhub)[ ![logo server active](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition ](deployment-strategies#anypoint-platform-private-cloud-edition)[ ![logo rtf active](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/cloud-gear.svg "Runtime Fabric")Runtime Fabric](deployment-strategies#anypoint-runtime-fabric-deployments)

Anypoint Runtime Manager は、アプリケーション、サーバー、API の統一されたビューを提供する [Anypoint Platform](https://anypoint.mulesoft.com)​ に対するインターフェースです。

Runtime Manager を使用すれば、Sandbox 環境、ステージング環境、本番環境で、1 か所から Mule アプリケーションをデプロイし、管理して監視できます。アプリケーションがクラウドまたはオンプレミスのどちらにデプロイされている場合でも使用できます。

Runtime Manager は次のシナリオで使用できます。

CloudHub

MuleSoft で CloudHub のアプリケーションデプロイメントがホストされ、 [Anypoint Platform](https://anypoint.mulesoft.com)​ Runtime Manager のクラウドコンソールを使用してこれを管理します。

CloudHub は完全なサービスとしてのインテグレーションプラットフォーム (iPaaS) であり、オブジェクトストアインフラストラクチャ、監視、トラブルシューティング、スケジュールを含めて、設定やカスタマイズを行うことなく、自動的にあらゆるサーバーニーズに対応します。

CloudHub にデプロイされているアプリケーションの場合、インサイトを使用して分析と監視を行うことができます。

ハイブリッド

オンプレミス Mule サーバーでアプリケーションデプロイメントがホストされ、 [Anypoint Platform](https://anypoint.mulesoft.com)​ Runtime Manager のクラウドコンソールを使用してこれを管理します。

オンプレミスでデプロイしているアプリケーションの場合、サードパーティの分析アプリケーションにデータを送信できます。

MuleSoft Government Cloud を使用している場合は、Mule Runtime Engine を非公開クラウドまたはオンプレミスの環境にデプロイして、MuleSoft Government Cloud コントロールプレーンを使用してアプリケーションデプロイメントを管理できます。MuleSoft Government Cloud の要件は、​[「Standalone Mule Support (スタンドアロン Mule のサポート)」](https://docs.mulesoft.com/jp/gov-cloud/gov-cloud-standalone)​を参照してください。

Anypoint Platform Private Cloud Edition

ローカル Mule サーバーでアプリケーションデプロイメントがホストされ、Anypoint Platform PCE が用意されているオンプレミスの Runtime Manager インスタンスを使用してこれを管理します。

オンプレミスの Runtime Manager を使用している場合は、CloudHub ​_以外の_​どこにでもデプロイできます。

プライベートクラウドサーバーにデプロイされているアプリケーションの場合、サードパーティの分析アプリケーションにデータを送信できます。

Anypoint Runtime Fabric

ローカルでホストされている Runtime Fabric インスタンスでアプリケーションデプロイメントがホストされ、 [Anypoint Platform](https://anypoint.mulesoft.com)​ Runtime Manager のクラウドコンソールを使用してこれを管理します。

![rtm overview](/mulesoft/current/ja-jp/runtime-manager/_images/rtm-overview.png)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Anypoint Studio でアプリケーションを実行すると、Studio の埋め込みテストサーバーにアプリケーションがデプロイされます。 このサーバーは本番デプロイメント用ではなく、アップタイム制限が適用されるため、Runtime Manager でサポートされているいずれかのデプロイメントオプションを使用して Mule アプリケーションをデプロイしてください。</td></tr></tbody></table>

## [](#関連情報)関連情報

- [CloudHub](https://docs.mulesoft.com/cloudhub/)
- [Anypoint Platform Private Cloud Edition](https://docs.mulesoft.com/private-cloud/latest/)
- [Anypoint Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/)
- [CloudHub へのデプロイ](https://docs.mulesoft.com/cloudhub/deploying-to-cloudhub)
- [自分のサーバーへのデプロイ](https://docs.mulesoft.com/jp/runtime-manager/deploying-to-your-own-servers)
- [デプロイメントオプション](https://docs.mulesoft.com/jp/runtime-manager/deployment-strategies)
- [インサイト](https://docs.mulesoft.com/jp/runtime-manager/insight)
- [外部分析ツールへのデータのエクスポート](https://docs.mulesoft.com/jp/runtime-manager/sending-data-from-arm-to-external-analytics-software)
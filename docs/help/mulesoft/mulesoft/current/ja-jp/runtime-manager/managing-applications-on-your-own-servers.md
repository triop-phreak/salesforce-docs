---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b6df1c0c855f7be8f8811033e9eec713e130d0018484eb65a4752864893e7a33
title: 自分のサーバーでのアプリケーションの管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/managing-applications-on-your-own-servers.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/managing-applications-on-your-own-servers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7e113ec652f9c146ce77c9905fa9dabfdae5783da1899e7ab3124eaff5bae6cc
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# 自分のサーバーでのアプリケーションの管理

 [![logo server active](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition](deployment-strategies#anypoint-platform-private-cloud-edition)

[サーバーを追加](https://docs.mulesoft.com/jp/runtime-manager/servers-create)​して、サーバーに​[アプリケーションをデプロイ](https://docs.mulesoft.com/jp/runtime-manager/deploying-to-your-own-servers)​したら、Runtime Manager を使用してアプリケーションの監視と管理を実行できます。

アプリケーションが ​[CloudHub](https://docs.mulesoft.com/cloudhub/deploying-to-cloudhub)​ または​[独自サーバー](https://docs.mulesoft.com/jp/runtime-manager/deploying-to-your-own-servers)​のどちらにデプロイされているかに応じて、デプロイ後に実行できる一連のアクションが異なります。このページでは、独自サーバーにデプロイされたアプリケーションに固有のアクションに焦点を絞ります。両方の種類のデプロイメント対象に共通する基本的な管理ツールについては、​[「デプロイ済みアプリケーションの管理」](https://docs.mulesoft.com/jp/runtime-manager/managing-deployed-applications)​を参照してください。

独自のサーバーにデプロイされたアプリケーションでは、以下を行うことができます。

- [アプリケーションの監視](https://docs.mulesoft.com/jp/runtime-manager/monitoring)​とアプリケーションが実行されるサーバーの監視
- [サーバーの管理](https://docs.mulesoft.com/jp/runtime-manager/managing-servers)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このドキュメントでは、 <a href="https://anypoint.mulesoft.com">クラウドベース</a>​の Anypoint Platform または Anypoint Platform Private Cloud Edition を使用してデプロイされたオンプレミスのデプロイメントについて説明します。このページで説明する機能の一部は、Anypoint Platform Private Cloud Edition ではまだ使用できません。明確な区別については、​<a href="https://docs.mulesoft.com/jp/runtime-manager/deployment-strategies" class="xref page">「デプロイメントオプション」</a>​を参照してください。Anypoint Platform Private Cloud Edition をリクエストすることに関心がある場合は、営業担当にお問い合わせください。</td></tr></tbody></table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">MuleSoft では、Runtime Manager を使用してオンプレミスサーバーを管理している場合、手動でのアプリケーションのデプロイはサポートされません。 オンプレミスサーバーでアプリケーションを手動でデプロイすると、アプリケーションが自動検出されないため、Runtime Manager で表示したり管理したりできません。</td></tr></tbody></table>

## [](#アプリケーションダッシュボード)アプリケーションダッシュボード

\[Applications (アプリケーション)\] タブでいずれかのアプリケーションを選択すると、右側にパネルが開きます。ここでは、アプリケーションに関する追加情報を参照し、その設定にアクセスできます。

![managing applications on your own servers 26ef4](/mulesoft/current/ja-jp/runtime-manager/_images/managing-applications-on-your-own-servers-26ef4.png)

このダッシュボードに表示される内容は、アプリケーションが ​[CloudHub](https://docs.mulesoft.com/cloudhub/managing-applications-on-cloudhub)​ と Mule のどちらにデプロイされているかによって異なります。

Mule にデプロイされているアプリケーションの場合は、状況、最終変更日時、デプロイされたアプリケーション ZIP ファイルが表示されます。ZIP ファイルは、このメニューから ​**\[Choose File (ファイルを選択)\]**​ ボタンを使用して変更できます。クラスターとサーバーグループにデプロイされているアプリケーションの場合は、さらにサーバーのリストと各サーバーの状況も表示されます。

<table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">アプリケーションが実行されているサーバーについての情報を確認するには、パネルでサーバー名をクリックするか、​<strong>[Servers (サーバー)]</strong>​ タブでサーバー名を検索します。詳細は、​<a href="https://docs.mulesoft.com/jp/runtime-manager/managing-servers#servers-dashboard" class="xref page">「サーバー、サーバーグループ、クラスターについて」</a>​を参照してください。</td></tr></tbody></table>

すべてのパネルには、次の 2 つのボタンが表示されます。

- **\[Manage Application (アプリケーションを管理)\]**​ ボタン。アプリケーションの設定ページに移動します。このページには、アプリケーションとアプリケーションが実行されるサーバーに関する詳細な情報が表示されます。また、ここからアプリケーションダッシュボードにもアクセスできます。詳細は、​[「ダッシュボードの監視」](https://docs.mulesoft.com/jp/runtime-manager/monitoring-dashboards#the-dashboard-for-apps-on-servers)​を参照してください。
    
    ![managing applications on your own servers b0e6f](/mulesoft/current/ja-jp/runtime-manager/_images/managing-applications-on-your-own-servers-b0e6f.png)
- **\[Insight (インサイト)\]**​ ボタン。トランザクションレベルのデータが表示されます。表示される内容についての詳細は、​[「インサイト」](https://docs.mulesoft.com/jp/runtime-manager/insight)​を参照してください。
    
    ![managing applications on your own servers ba927](/mulesoft/current/ja-jp/runtime-manager/_images/managing-applications-on-your-own-servers-ba927.png)
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">現在、​<strong>インサイト</strong>​機能は、Anypoint Platform Private Cloud Edition では使用できません。</td></tr></tbody></table>

## [](#アプリケーション設定にアクセスする)アプリケーション設定にアクセスする

[Anypoint Platform](https://anypoint.mulesoft.com)​ にサインインし、Runtime Manager の ​**\[Applications (アプリケーション)\]**​ タブを表示します。CloudHub で実行されているアプリケーションのいずれかを選択して、右側のパネルを開きます。パネルで、​**\[Manage Application (アプリケーションを管理)\]**​ ボタンをクリックして、アプリケーションの設定を開きます。

![managing applications on your own servers 1fd39](/mulesoft/current/ja-jp/runtime-manager/_images/managing-applications-on-your-own-servers-1fd39.png)

このメニューには、パネル上に表示されるのと同じデータがすべて表示され、さらに ​**\[Alerts History (アラート履歴)\]**​ タブに、このアプリケーションでトリガーされたアラートの記録が表示されます。詳細は、​[「Runtime Manager のアラート」](https://docs.mulesoft.com/jp/runtime-manager/alerts-on-runtime-manager)​を参照してください。

## [](#フロー管理)フロー管理

UI のこのタブを使用して、デプロイされたアプリケーション内の特定のフローを個別に開始または停止できます。​[「フロー管理」](https://docs.mulesoft.com/jp/runtime-manager/flow-management)​を参照してください。

## [](#アプリケーションの監視)アプリケーションの監視

アプリケーションが独自サーバーのいずれかにデプロイされている場合は、アプリケーションで発生するイベントやアプリケーションが実行されているサーバー、サーバーグループ、クラスターのパフォーマンスを監視するためのツール群があります。詳細は、​[「アプリケーションの監視」](https://docs.mulesoft.com/jp/runtime-manager/monitoring)​を参照してください。

## [](#アプリケーションの削除)アプリケーションの削除

デプロイされたアプリケーションをサーバーから削除するには、アプリケーションの状況の横にある矢印をクリックし、​**\[Delete (削除)\]**​ を選択します。

![managing applications on your own servers 96463](/mulesoft/current/ja-jp/runtime-manager/_images/managing-applications-on-your-own-servers-96463.png)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このオプションが使用可能になるには、サーバーが実行中である必要があります。クラスターまたはサーバーグループの場合、少なくとも 1 つのノードが実行中である必要があります。</td></tr></tbody></table>

### [](#削除済みのハイブリッドアプリケーションの再デプロイ)削除済みのハイブリッドアプリケーションの再デプロイ

オンプレミスでデプロイされるアプリケーションの場合、Runtime Manager による特定の動作をトリガーする 2 つのシナリオが考えられます。

- Mule が実行されていないときに 1 つ以上のアプリケーションフォルダーを手動で削除し、サーバーが再同期されると、Runtime Manager で欠落しているアプリケーションが検出され、欠落しているアプリケーションをもう一度サーバーにダウンロードするよう要求され、自動的に再同期されます。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">UI から、または REST を使用して削除した場合のみ、アプリケーションが完全に削除されます。</td></tr></tbody></table>
- 新しいサーバーがクラスターまたはサーバーグループに追加されると、そのグループまたはクラスターで他のサーバーが実行されていなかったとしても、Runtime Manager によってアプリケーションがそのサーバーグループまたはクラスターに自動的にデプロイされます。

## [](#アプリケーションアーカイブのダウンロード)アプリケーションアーカイブのダウンロード

Runtime Manager では、オンプレミスサーバーにデプロイメントされているアプリケーションの ​**\[Settings (設定)\]**​ ページからアプリケーションのアーカイブ (ZIP または JAR ファイル) をダウンロードすることはできません。 ARM REST サービス API コールまたは Anypoint コマンドラインインターフェースを使用すれば、アーカイブをダウンロードできます。

詳細は、 [「How to Download an Archive of an Application Deployed in Hybrid from Anypoint Platform using API and CLI (API と CLI を使用した、Anypoint Platform からハイブリッドでデプロイされているアプリケーションのアーカイブのダウンロード方法)」](https://help.mulesoft.com/s/article/How-to-Download-an-Archive-of-an-Application-Deployed-in-Hybrid-On-Premise-from-Anypoint-Platform-using-API-and-CLI)​を参照してください。

## [](#関連情報)関連情報

- [サーバー、サーバーグループ、クラスター](https://docs.mulesoft.com/jp/runtime-manager/managing-servers)
- [自分のサーバーへのアプリケーションのデプロイ](https://docs.mulesoft.com/jp/runtime-manager/deploying-to-your-own-servers)
- [デプロイされたアプリケーションの管理](https://docs.mulesoft.com/jp/runtime-manager/managing-deployed-applications)
- [アプリケーションの監視](https://docs.mulesoft.com/jp/runtime-manager/monitoring)
- [Runtime Manager REST API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/arm-rest-services)
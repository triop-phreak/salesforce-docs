---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 85718bc84bccdfe6dbed9d425c2dda668555c1dc5d50f05c980bdf63e8589523
title: サーバー、サーバーグループ、クラスター
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/managing-servers.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/managing-servers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f8b1d61fc11d3e986d8e337414692c63b10c8494ad1a30de83b4bc81eb6e0930
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# サーバー、サーバーグループ、クラスター

Runtime Manager を使用して、オンプレミスのサーバー、サーバーグループ、クラスターのプロパティを登録しセットアップします。サーバーは、セットアップ後にサーバーグループまたはクラスターに追加できます。その後、サーバー、サーバーグループ、またはクラスターをアプリケーションのデプロイメント対象として選択できます。

## [](#サーバーグループの状況の状態)サーバーグループの状況の状態

サーバーグループとクラスターでは、両方とも複数の分散ノードでアプリケーションが実行されます。サーバーグループを使用する場合、アプリケーションの各インスタンスは完全に相互分離しています。クラスター設定では、ノードは相互に認識され、共通情報を共有し、状態が同期されます。

サーバーグループまたはクラスター内のすべてのサーバーが同じ Mule Runtime Engine バージョンと Runtime Manager エージェントバージョンを実行している必要があります。

## [](#アラート)アラート

サーバーが切断されたり、クラスターから削除されるなど、サーバーにイベントが発生した場合に通知されるメールアラートをセットアップできます。アラートは、特定のサーバーまたはサーバーグループやクラスター内のすべてのサーバーにリンクできます。

## [](#関連情報)関連情報

- [サーバー](https://docs.mulesoft.com/jp/runtime-manager/servers-about)
- [サーバーグループ](https://docs.mulesoft.com/jp/runtime-manager/server-group-about)
- [クラスター](https://docs.mulesoft.com/jp/runtime-manager/cluster-about)
- [アラート](https://docs.mulesoft.com/jp/runtime-manager/alerts-on-runtime-manager)
- [自分のサーバーへのアプリケーションのデプロイ](https://docs.mulesoft.com/jp/runtime-manager/deploying-to-your-own-servers)
- [自分のサーバーでのアプリケーションの管理](https://docs.mulesoft.com/jp/runtime-manager/managing-applications-on-your-own-servers)
- [デプロイメントとサーバーの拡張](https://docs.mulesoft.com/jp/runtime-manager/runtime-dep-serv-limits)
- [Mule 高可用性クラスター](https://docs.mulesoft.com/on-premises/latest/mule-high-availability-ha-clusters)
- [Anypoint Platform の REST API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/arm-rest-services)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d26c7e76f0dd818944e4a11fea1ea2b50446bb28db584f739f6a52cf9f2c11e4
title: サーバーグループ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/server-group-about.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/server-group-about
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 49e3bbe3d5d9c944783ac59aa973c312cc5d27cf4636e0bded7e71e26dc1ff7c
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# サーバーグループ

サーバーグループとは、単一のデプロイメント対象として機能する一連のサーバーを指し、各サーバーに個別にアプリケーションをデプロイしなくて済みます。

サーバーグループのサーバーにアプリケーションをデプロイすることで冗長性が生まれ、アプリケーションをよりシームレスに、短いダウンタイムですばやく復元できるようになります。

クラスターとは異なり、サーバーグループのアプリケーションインスタンスは、グループ内の他のサーバーで動作しているアプリケーションインスタンスとは隔離されて実行されます。サーバーグループで同時実行の問題がある場合は、クラスターを使用したサーバーのグループ化を検討してください。

## [](#要件と制限事項)要件と制限事項

- サーバーグループでは、すべてのサーバーが同じ Mule Runtime Engine バージョンと Runtime Manager エージェントバージョンを実行している必要があります。
- サーバーグループは、状況が \[Running (実行中)\] または \[Disconnected (切断済み)\] のサーバーで構成することができますが、状況が \[Created (作成済み)\] のサーバーと同じグループに混在させることはできません。
- すべてのサーバーの状況が \[Created (作成済み)\] であれば、それらのサーバーでサーバーグループを構成できます。
- 既存のアプリケーションが実行中であるサーバーをサーバーグループに追加するには、先にアプリケーションを停止してサーバーから削除してください。

## [](#関連情報)関連情報

- [サーバーの状況の状態](https://docs.mulesoft.com/jp/runtime-manager/managing-deployed-applications#server_status_states)
- [Runtime Manager へのサーバーの追加](https://docs.mulesoft.com/jp/runtime-manager/servers-create)
- [サーバーグループの作成](https://docs.mulesoft.com/jp/runtime-manager/server-group-create)
- [サーバーグループへのサーバーの追加](https://docs.mulesoft.com/jp/runtime-manager/server-group-add)
- [高可用性および障害回復](https://docs.mulesoft.com/hosting-home/hadr-guide)
- [クラスタリングの利点](https://docs.mulesoft.com/on-premises/latest/mule-high-availability-ha-clusters#the-benefits-of-clustering)
- [クラスターによって解決される同時実行の問題](https://docs.mulesoft.com/on-premises/latest/mule-high-availability-ha-clusters#concurrency-issues-solved-by-clusters)
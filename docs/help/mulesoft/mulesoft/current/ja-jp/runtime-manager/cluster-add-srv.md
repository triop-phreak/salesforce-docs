---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: afa99c68e72df599485d63843c4286babeaa13f9a451069b12f7702eff9a34ee
title: クラスターへのサーバーの追加
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/cluster-add-srv.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/cluster-add-srv
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 120794ecc4954858ca88ef278824356ab513ebaddfecfeb4a5b4cd07e7111d3a
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# クラスターへのサーバーの追加

クラスター内に追加するすべてのサーバーで同じバージョンの Mule と Runtime Manager エージェントが動作している必要があります。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">ユニキャストクラスターにサーバーを追加すると、クラスター内のすべての既存のサーバーが再起動されます。</td></tr></tbody></table>

## [](#前提条件)前提条件

- 最低 1 台のサーバーが設定されていること。
- クラスターが作成されていること。

## [](#クラスターへのサーバーの追加)クラスターへのサーバーの追加

1. Anypoint Platform から ​**\[Runtime Manager\]**​ を選択します。
2. 左側のメニューで ​**\[Servers (サーバー)\]**​ を選択します。
3. **\[Type (種別)\]**​ 列で ​**\[Cluster (クラスター)\]**​ をクリックして詳細ペインを表示します。
    
    ![「Add Server (サーバーを追加)」 ボタン](/mulesoft/current/ja-jp/runtime-manager/_images/rtm-cluster-add-server-to-cluster.png)
    
    Figure 1. 詳細ペインの ​**\[Add Server (サーバーを追加)\]**​ ボタンを示す矢印。
4. **\[Add Server (サーバーを追加)\]**​ をクリックします。
    
    すでにサーバーグループやクラスターに属しているサーバーは、使用可能なサーバーのリストには表示されません。
5. リストで、クラスターに追加するサーバーを選択して、​**\[Add Servers (サーバーを追加)\]**​ をクリックします。

サーバーが ​**\[Servers (サーバー)\]**​ リストから消えます。クラスター内のサーバーのリストを表示するには、クラスター名をクリックします。

## [](#関連情報)関連情報

- [マルチキャストクラスターとユニキャストクラスターの比較](https://docs.mulesoft.com/jp/runtime-manager/cluster-about#multicast-vs-unicast-clusters)
- [Runtime Manager へのサーバーの追加](https://docs.mulesoft.com/jp/runtime-manager/servers-create)
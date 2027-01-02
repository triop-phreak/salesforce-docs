---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ec4132ea080ed7d24be48abc0b5b218cb8a42cea8d6041db2968441932a4395a
title: クラスターからのサーバーの削除
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/cluster-del-srv.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/cluster-del-srv
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3faa5bd862d9436ae0e3b8ed8fea70f30253867b50d8250e9fcb4b4d2fd76a01
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# クラスターからのサーバーの削除

サーバーやクラスターを変更せずにクラスターからサーバーを削除できます。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">ユニキャストクラスターからサーバーを削除すると、クラスター内のすべての既存のサーバーが再起動されます。</td></tr></tbody></table>

クラスターからサーバーを削除するには、次の手順を実行します。

1. Anypoint Platform から ​**\[Runtime Manager\]**​ を選択します。
2. 左側のメニューで ​**\[Servers (サーバー)\]**​ を選択します。
3. **\[Type (種別)\]**​ 列で ​**\[Cluster (クラスター)\]**​ をクリックして詳細ペインを表示します。
4. サーバーの右側にある ​**\[X\]**​ アイコンをクリックして、クラスターからサーバーを削除します。
    
    ![「X」 アイコン](/mulesoft/current/ja-jp/runtime-manager/_images/rtm-remove-server-from-cluster.png)
    
    Figure 1. 詳細ペインの ​**\[X\]**​ アイコンを示す矢印。
5. **\[Remove (削除)\]**​ 確認ウィンドウで、クラスターからのサーバーの削除を確認するためのチェックボックスをオンにして ​**\[Remove (削除)\]**​ ボタンをクリックします。

## [](#関連情報)関連情報

- [マルチキャストクラスターとユニキャストクラスターの比較](https://docs.mulesoft.com/jp/runtime-manager/cluster-about#multicast-vs-unicast-clusters)
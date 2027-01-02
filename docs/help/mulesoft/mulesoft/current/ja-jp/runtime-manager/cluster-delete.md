---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3a7f9baabaf29b7039a762cee9058d4f38b09c0f72f89e9d76fae7f7099795f7
title: クラスターの削除
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/cluster-delete.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/cluster-delete
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 23ab2df9e7d08d1c8785683533bb7f03ca1c8a28430e35f28342c97fff49c6f5
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# クラスターの削除

クラスターを削除するときには、次の点に注意してください。

- クラスターのアラートの定義と履歴が削除されます。
- クラスターに割り当てられたサーバーは削除されません。
- クラスターに割り当てられたサーバーは再起動されます。
- クラスター内のサーバーにデプロイされたアプリケーションは削除されます。

クラスターを削除する手順は、次のとおりです。

1. Anypoint Platform から ​**\[Runtime Manager\]**​ を選択します。
2. 左側のメニューで ​**\[Servers (サーバー)\]**​ を選択します。
3. **\[Type (種別)\]**​ 列で ​**\[Cluster (クラスター)\]**​ をクリックして詳細ペインを表示します。
4. クラスター状況をクリックして、メニューから ​**\[Delete (削除)\]**​ を選択します。
    
    ![「Delete (削除)」 オプション](/mulesoft/current/ja-jp/runtime-manager/_images/rtm-cluster-delete.png)
    
    Figure 1. 詳細ペインの ​**\[Delete (削除)\]**​ オプションを示す矢印。
5. 確認ウィンドウで、クラスターの削除を確認するためのチェックボックスをオンにしてから ​**\[Delete Cluster (クラスターを削除)\]**​ ボタンをクリックします。

クラスターを削除すると、そのクラスターに属していた各サーバーが再起動されます。

## [](#関連情報)関連情報

- [マルチキャストクラスターとユニキャストクラスターの比較](https://docs.mulesoft.com/jp/runtime-manager/cluster-about#multicast-vs-unicast-clusters)
- [クラスターからのサーバーの削除](https://docs.mulesoft.com/jp/runtime-manager/cluster-del-srv)
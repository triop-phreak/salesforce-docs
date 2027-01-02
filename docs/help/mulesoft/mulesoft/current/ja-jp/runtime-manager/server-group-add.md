---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5032caa42d5fba1855e7d820329524326a10eaed07f32465560f1bb416f194e1
title: サーバーグループへのサーバーの追加
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/server-group-add.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/server-group-add
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 618ffb93d3fbfc277f0893f70770fa2d6ed20e1240059af72a7d5333ce969964
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# サーバーグループへのサーバーの追加

## [](#前提条件)前提条件

- 最低 1 台のサーバーが設定されていること。
- サーバーグループが作成されていること。
- サーバーグループに追加するサーバーにはアプリケーションがデプロイされていないこと。

## [](#サーバーをグループに追加する)サーバーをグループに追加する

サーバーグループの作成後にサーバーグループにサーバーを追加するには、次の手順を実行します。

1. Anypoint Platform から ​**\[Runtime Manager\]**​ を選択します。
2. 左側のメニューで ​**\[Servers (サーバー)\]**​ を選択します。
3. **\[Type (種別)\]**​ 列で ​**\[Group (グループ)\]**​ をクリックして詳細ペインを表示します。
4. **\[Add Server (サーバーを追加)\]**​ ボタンをクリックします。
    
    ![「Add Server (サーバーを追加)」 ボタン](/mulesoft/current/ja-jp/runtime-manager/_images/rtm-group-add-server-to-group.png)
    
    Figure 1. 詳細ペインの ​**\[Add Server (サーバーを追加)\]**​ ボタンを示す矢印。
    
    使用できるサーバーのリストが表示されます。
5. グループに追加するサーバーを選択して、​**\[Add Servers (サーバーを追加)\]**​ ボタンをクリックします。

サーバーが ​**\[Servers (サーバー)\]**​ リストから消えます。グループ内のサーバーのリストを表示するには、グループ名をクリックします。

## [](#関連情報)関連情報

- [Runtime Manager へのサーバーの追加](https://docs.mulesoft.com/jp/runtime-manager/servers-create)
- [サーバーグループの作成](https://docs.mulesoft.com/jp/runtime-manager/server-group-create)
- [サーバーグループ](https://docs.mulesoft.com/jp/runtime-manager/server-group-about)
- [サーバーのシャットダウン、再起動、削除](https://docs.mulesoft.com/jp/runtime-manager/servers-actions)
- [デプロイメントとサーバーの拡張](https://docs.mulesoft.com/jp/runtime-manager/runtime-dep-serv-limits)
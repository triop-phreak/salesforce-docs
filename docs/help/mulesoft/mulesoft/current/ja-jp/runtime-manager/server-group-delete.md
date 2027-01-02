---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0f918b413794492a21250a63c26159a55d0d6cd81b0fd882bd8bef45bbae9922
title: サーバーグループの削除
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/server-group-delete.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/server-group-delete
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fb7b9dc10d651615cb7f82654179eab0c07f46925aa428f33b309765e91a7a8b
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# サーバーグループの削除

サーバーグループを削除すると、以下のアクションが実行されます。

- サーバーグループのアラート定義と履歴は削除されます。
- サーバーグループ内の各サーバーにデプロイされたアプリケーションは各サーバーでコピーされます。

削除されたサーバーグループに割り当てられているサーバーは、削除、再起動、またはシャットダウンされません。削除されたグループに属するサーバーは ​**\[Servers (サーバー)\]**​ ページに表示されます。これらのサーバーにアプリケーションを個別にデプロイしたり、他のサーバーグループやクラスターにアプリケーションをデプロイしたりできます。

## [](#サーバーグループの削除)サーバーグループの削除

1. Anypoint Platform から ​**\[Runtime Manager\]**​ を選択します。
2. 左側のメニューで ​**\[Servers (サーバー)\]**​ を選択します。
3. **\[Type (種別)\]**​ 列で ​**\[Group (グループ)\]**​ をクリックして詳細ペインを表示します。
4. サーバー状況をクリックして、メニューから ​**\[Delete (削除)\]**​ を選択します。
    
    ![「Delete (削除)」 オプション](/mulesoft/current/ja-jp/runtime-manager/_images/rtm-group-delete.png)
    
    Figure 1. 詳細ペインの ​**\[Delete (削除)\]**​ オプションを示す矢印。
5. **\[Delete (削除)\]**​ 確認ウィンドウで、サーバーグループの削除を確認するためのチェックボックスをオンにしてから ​**\[Delete Server Group (サーバーグループを削除)\]**​ ボタンをクリックします。

## [](#関連情報)関連情報

- [サーバーグループ](https://docs.mulesoft.com/jp/runtime-manager/server-group-about)
- [サーバーグループからのサーバーの削除](https://docs.mulesoft.com/jp/runtime-manager/server-group-remove)
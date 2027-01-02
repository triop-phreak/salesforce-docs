---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 74d4a6ef90518c28438b6cea348f834c7662edad2bc0f2c04e83ddbc34c6cdbd
title: サーバーのシャットダウン、再起動、削除
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/servers-actions.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/servers-actions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7151ea126cae1f66e7a8dd571b854c0be1dabf7ff543351818e0c49bbdae98da
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# サーバーのシャットダウン、再起動、削除

サーバーを作成したら、Runtime Manager から管理できます。実行できるアクションには、シャットダウン、再起動、削除があります。

サーバーをシャットダウンした後に Runtime Manager から再起動することはできません。Mule Runtime Engine がインストールされているマシンで、サーバーを手動で起動する必要があります。

サーバーのシャットダウンまたは再起動中にエラーが発生した場合は、エラーによっては、Mule がインストールされているマシンでのサーバーの手動による起動または停止が必要な場合があります。

1. Anypoint Platform から ​**\[Runtime Manager\]**​ を選択します。
2. 左側のメニューで ​**\[Servers (サーバー)\]**​ を選択します。
3. サーバー名をクリックします。
4. **\[Settings (設定)\]**​ をクリックします。
    
    ![\*\[Actions (アクション)\]\* メニュー](_images/rtm-servers-actions-menu.png)
    
    Figure 1. **\[Servers (サーバー)\]**​ ページの ​**\[Actions (アクション)\]**​ メニューを示す矢印。
5. **\[Actions (アクション)\]**​ メニューから以下を選択します。
    
    - **Delete (削除)**
    - **Restart (再起動)**
    - **Shutdown (シャットダウン)**
    - **Renew Certificate (証明書を更新)**
6. 確認ウィンドウで、選択したアクションのチェックボックスをオンにします。

## [](#関連情報)関連情報

- [Mule の開始と停止](https://docs.mulesoft.com/on-premises/latest/starting-and-stopping-mule-esb)
- [サーバー証明書の更新](https://docs.mulesoft.com/jp/runtime-manager/servers-cert-renewal)
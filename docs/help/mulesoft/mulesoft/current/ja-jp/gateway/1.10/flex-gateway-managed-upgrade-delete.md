---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: df112dfbde40a3165b074ce5002dfe1cad48fc1010c906e8ea5c5106e067bc7f
title: 管理 Flex Gateway のアップグレードまたは削除
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/flex-gateway-managed-upgrade-delete.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/flex-gateway-managed-upgrade-delete
source_site: docs.mulesoft.com
content_type: documentation
content_hash: caa809d70fe6f9525e322843d06e113fbd49fb981a79ad3ed265a9d2a58ec979
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# 管理 Flex Gateway のアップグレードまたは削除

Anypoint Runtime Manager を使用して管理 Flex Gateway をアップグレードまたは削除できます。

管理 Flex Gateways は、ゲートウェイリリースチャネル (LTS または Edge) に応じて定期的に自動アップグレードされます。 詳細は、[Flex Gateway バージョンのライフサイクル](https://docs.mulesoft.com/jp/gateway/1.10/flex-gateway-version-lifecycle)を参照してください。

新規リリース日から自動アップグレード日までの間に、管理 Flex Gateway は定期的にスケジュールされたアップグレードまたはパッチプロセスより早くアップグレードできます。 組織にとってより都合の良いタイミングを選択できます。

## [](#管理-flex-gateway-を早期アップグレードする-省略可能)管理 Flex Gateway を早期アップグレードする (省略可能)

1. Anypoint Platform から ​**\[Runtime Manager\]**​ を選択します。
2. ナビゲーションメニューで ​**\[Flex Gateways (Flex Gateway)\]**​ を選択します。
3. **\[Managed Flex Gateway (管理 Flex Gateway)\]**​ タブを選択します。
4. アップグレードするゲートウェイの名前をクリックします。
5. ナビゲーションメニューで ​**\[Settings (設定)\]**​ をクリックします。
6. 新しいバージョンが利用可能になると、​**\[Version (バージョン)\]**​ 項目に ​**\[Update available (更新が使用可能)\]**​ タグが表示されます。
7. バージョンと ​**\[Update available (更新が使用可能)\]**​ タグの横にある南京錠の記号をクリックします。
8. **\[Apply Changes (変更を適用)\]**​ ボタンをクリックします。  
    アップグレードの適用中は状況メッセージ (​**「Your gateway is being updated (ゲートウェイを更新しています)」**​) が表示されます。アップグレードが完了すると成功メッセージ (​**「Your gateway has been successfully updated (ゲートウェイが正常に更新されました)」**​) が表示されます。
9. ゲートウェイの状況を表示するにはナビゲーションメニューの ​**\[Dashboard (ダッシュボード)\]**​ をクリックします。

## [](#管理-flex-gateway-を削除する)管理 Flex Gateway を削除する

Anypoint Runtime Manager を使用して管理 Flex Gateway を削除できます。

### [](#始める前に)始める前に

削除するゲートウェイに API が関連付けられている場合は、API を別のゲートウェイに移動するか、API を削除する必要があります。関連付けられている API をすべて移動または削除したら、次の手順に従ってゲートウェイを削除して、削除を確認してください。

### [](#ゲートウェイを削除する)ゲートウェイを削除する

1. Anypoint Platform から ​**\[Runtime Manager\]**​ を選択します。
2. ナビゲーションメニューで ​**\[Flex Gateways (Flex Gateway)\]**​ を選択します。
3. **\[Managed Flex Gateway (管理 Flex Gateway)\]**​ タブを選択します。
4. 削除するゲートウェイの名前をクリックします。
5. アクションメニューボタンに​**「Delete Gateway (ゲートウェイを削除)」**​と表示されていることを確認します。​**「Stop Gateway (ゲートウェイを停止)」**​と表示されている場合は、このボタンの下矢印部分をクリックし、​**\[Delete Gateway (ゲートウェイを削除)\]**​ を選択してアクションを変更します。
6. アクションメニューボタンの ​**\[Delete Gateway (ゲートウェイを削除)\]**​ をクリックします。
7. 確認ダイアログで正しいゲートウェイを削除することを確認します。
8. **\[Yes, Delete (はい、削除します)\]**​ をクリックします。  
    アクションの適用中は状況メッセージ (​**「Your gateway is being deleted (ゲートウェイを削除しています)」**​) が表示されます。アクションが完了すると成功メッセージ (​**「Your gateway has been successfully deleted (ゲートウェイが正常に削除されました)」**​) が表示されます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ゲートウェイを削除すると、設定履歴が失われます。</td></tr></tbody></table>
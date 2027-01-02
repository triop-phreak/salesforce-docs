---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db2fa3a8338d7498af62a666f9f61aeab1a88f2e3a091cfb6f9bb6a3e750722c
title: Bridge を介したデータ更新の停止
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/to_sync_signout_unlink.md
canonical_url: https://help.tableau.com/current/online/ja-jp/to_sync_signout_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e729b9c641c4adc2a6a0cf6d5e79699a27bc09412fe8e85adf43debfc45329a
description: Stop keeping data fresh through Tableau Bridge.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Bridge を介したデータ更新の停止

Bridge スケジュールの実行中に、Tableau Bridge を介したデータの更新を停止できます。

Bridge の使用を停止すると、Bridge に依存するデータ ソースに基づいたビューにはデータが表示されなくなり、代わりに空白ページが生成されます。

Bridge レガシー スケジュールは、仮想接続の更新をサポートしていません。

## Tableau Cloud を使用するように更新の接続タイプを変更する

既定では、パブリッシュされたデータ ソースに複数のデータ接続がある場合、Tableau Cloud は Bridge を使用します。複数のデータ接続タイプとは、少なくとも 1 つのパブリック クラウド接続と 1 つのオンプレミス接続を持つデータ ソースを指します。Bridge 更新スケジュールの抽出更新の接続タイプを編集して、Bridge ではなく Tableau Cloud を使用するように設定できます。

接続タイプを変更するには、以下の手順に従います。

1. データ ソースの \[接続\] タブから \[接続の編集\] をクリックします。
    
    ![「世界指標」という名前のデータ ソースがデータ接続リストに表示されます。](/tableau/current/ja-jp/online/ja-jp/Img/bridge_network_edit.png)
2. ネットワーク接続タイプに Bridge を使用しないようにするには、**\[Tableau Cloud\]** を選択します。接続タイプに Bridge を使用するには、**\[プライベート ネットワーク\]** を選択します。
    
    **注:** データ ソースに関連するすべてのデータ接続を、同じ接続タイプに変更する必要があります。
    
    ![\[データ接続の編集\] ダイアログ ボックスでは、データ接続を編集し、Tableau Cloud またはプライベート ネットワークを選択できます。](Img/bridge_network_edit_private.png)

## このセクションの他の記事
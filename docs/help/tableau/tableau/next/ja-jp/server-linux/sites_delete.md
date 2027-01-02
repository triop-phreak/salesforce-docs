---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 559148d274da3f451d37fe829a4005fb2a7623dfa742c1f7be99b5cf876a6475
title: サイトの追加または削除
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/sites_delete.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/sites_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a126415b83f90ead6445acedf33ae829cab67ec61b92e7d95a2b6f1e43795bb
description: Add or delete sites on Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# サイトの追加または削除

Tableau Server には、既定という名前のサイトがあります。サーバー管理者は、組織の変更のニーズに応じてサイトを追加または削除できます。

## サイトを追加する

1. 次のいずれかを実行します。
    
    - サーバーに初めてサイトを追加する場合は、**\[設定\]** > **\[サイトの追加\]** を選択して、**\[サイトの追加\]** をクリックします。
        
        ![Tableau Server で複数のサイトをホストするための手順を含む \[サイトの追加\] オプション。](Img/sites_add_ss.png)
    - 既にサイトを追加している場合は、サイト メニューで、**\[すべてのサイトを管理\]**、**\[新しいサイト\]** の順にクリックします。
        
        ![新しいサイトを追加するための Tableau Cloud オプション。](/tableau/next/ja-jp/server-linux/ja-jp/Img/sites_add_multi.png)
2. [サイトの設定](https://help.tableau.com/v0.0/server-linux/ja-jp/sites_add.htm)を編集して、組織に合わせてカスタマイズします。

## サイトを削除する

サーバー管理者は、Tableau Server に追加されたサイトを削除できます。サイトを削除すると、そのサイトにパブリッシュされたワークブックやデータ ソースもユーザーも削除されます。別のサイトにも所属しているユーザーは削除されません。ユーザーを完全に削除するには、\[サーバー ユーザー\] ページへ進みます。

**注:** 既定サイトは削除できません。

1. サイト メニューで、**\[すべてのサイトを管理\]**、**\[サイト\]** の順にクリックします。
2. 削除するサイトを選択し、\[アクション\] メニューで \[削除\] をクリックします。
3. 表示された確認ダイアログ ボックスで **\[削除\]** をクリックします。
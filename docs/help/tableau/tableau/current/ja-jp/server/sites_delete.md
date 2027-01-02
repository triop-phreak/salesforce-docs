---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d740e721416f3745907e2670379203ef8b8f7ca661486b8a54d9811a573b668
title: サイトの追加または削除
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/sites_delete.md
canonical_url: https://help.tableau.com/current/server/ja-jp/sites_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ea72cb3744a295876e7e2006b77867b3b6deddc3f1ad31a6e19d94edfa51c4a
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
        
        ![新しいサイトを追加するための Tableau Cloud オプション。](/tableau/current/ja-jp/server/ja-jp/Img/sites_add_multi.png)
2. [サイトの設定](https://help.tableau.com/current/server/ja-jp/sites_add.htm)を編集して、組織に合わせてカスタマイズします。

## サイトを削除する

サーバー管理者は、Tableau Server に追加されたサイトを削除できます。サイトを削除すると、そのサイトにパブリッシュされたワークブックやデータ ソースもユーザーも削除されます。別のサイトにも所属しているユーザーは削除されません。ユーザーを完全に削除するには、\[サーバー ユーザー\] ページへ進みます。

**注:** 既定サイトは削除できません。

1. サイト メニューで、**\[すべてのサイトを管理\]**、**\[サイト\]** の順にクリックします。
2. 削除するサイトを選択し、\[アクション\] メニューで \[削除\] をクリックします。
3. 表示された確認ダイアログ ボックスで **\[削除\]** をクリックします。
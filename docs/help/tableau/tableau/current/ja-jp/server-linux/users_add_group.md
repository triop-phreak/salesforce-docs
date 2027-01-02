---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b52a8571609664433f315f98a8c68b9c654a0cffa1939788bbf4d55d70c1d9b
title: グループへのユーザーの追加
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/users_add_group.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/users_add_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ccac2654559f493dd396e39818845f8ebe145c0b3328fadbf2b2295153e4b6e
description: Add users to a group on Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# グループへのユーザーの追加

Tableau Server ユーザーをグループに整理して、複数のユーザーを管理しやすくできます。グループはサーバーでローカルに作成することも、Active Directory からインポートすることもできます。

Active Directory などの[外部のアイデンティティ ストア](https://help.tableau.com/current/server-linux/ja-jp/plan_identity_store.htm#external)を使用してユーザーを管理している場合は、外部のアイデンティティ ストア自体を介してユーザーをグループに追加します。ユーザーが外部のアイデンティティ ストアのグループに追加されると、Tableau Server は、外部のアイデンティティ ストアのユーザー グループを Tableau Server のユーザー グループと同期することにより、ユーザーを更新できます。

たとえば、Active Directory グループのメンバーシップを最新の状態に保つには、次を確認することをお勧めします。

- サイト管理者は、サイト内の選択したグループをオンデマンドで同期できます。詳細については、[「サイトでの Active Directory グループの同期」](https://help.tableau.com/current/server-linux/ja-jp/groups_create_adsync.htm)を参照してください。
- サーバー管理者は、定期的またはオンデマンドでサーバー上のすべての Active Directory グループを同期させることができます。詳細については、[「サーバー上のすべての Active Directory グループの同期」](https://help.tableau.com/current/server-linux/ja-jp/groups_globalsync.htm)を参照してください。

**注:**

- ユーザーとグループの同期のコンテキストでは、LDAP アイデンティティ ストアが構成された Tableau Server は Active Directory と同等です。Tableau Server の Active Directory 同期機能は、適切に構成された LDAP ディレクトリ ソリューションとシームレスに連動します。アイデンティティ プールが構成されている場合、グループをアイデンティティ プールに追加することはできません。
- グループを[アイデンティティ プール](https://help.tableau.com/current/server-linux/ja-jp/identity_pools.htm)に追加することはサポートされていません。アイデンティティ プールに追加できるのは、個々のユーザーのみです。

[ローカル アイデンティティ ストア](https://help.tableau.com/current/server-linux/ja-jp/plan_identity_store.htm#local)を使用しているユーザーを管理している場合は、以下に説明する手順を使用して、ユーザーをグループに追加します。

グループにユーザーを追加するには、グループが既に存在している必要があります。

## ユーザーをグループに追加 (ユーザー ページ)

1. サイトで、**\[ユーザー\]** をクリックします。
2. グループに追加するユーザーを選択し、**\[アクション\]** > \[グループ メンバーシップ\] をクリックします。
    
    ![表示名を含むユーザー リスト。そのうち 2 つがグループ アクションの一部として選択されています。](/tableau/current/ja-jp/server-linux/ja-jp/Img/users7.png)
3. \[グループ メンバーシップ\] ダイアログ ボックスで、グループを選択し、**\[保存\]** をクリックします。

## ユーザーをグループに追加 (グループ ページ)

1. サイトで、**\[グループ\]** をクリックし、グループの名前をクリックします。
    
    ![選択用のチェックボックスが付いたグループのリスト。](/tableau/current/ja-jp/server-linux/ja-jp/Img/groups_addusers_group.png)
2. グループ ページで、**\[ユーザーの追加\]** をクリックします。
    
    ![\[ユーザーの追加\] ボタンが表示されている \[グループ\] ページ。](Img/groups_addusers.png)
3. \[ユーザーの追加\] ダイアログ ボックスで、追加するユーザーを選択し、**\[ユーザーの追加\]** をクリックします。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ef3788c6717c9e23b5b51091c9d1966c21a37e3ce8fc6668faece47329b056f3
title: グループの削除
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/groups_delete.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab9ac7eacb8264d7b6f9748690edc4aedf5bfc8c2af754866cfda4cc4db13132
description: Delete groups on a Tableau site and understand the effects on users.
---
[メイン コンテンツに進む](#main-content)

# グループの削除

\[すべてのユーザー\] グループを除く任意のグループをサーバーから削除できます。グループを削除すると、ユーザーはグループから削除されますが、サーバーからは削除されません。

1. 管理者としてTableau Server サイトにサインインします。
2. 左側のナビゲーション ペインで、\[グループ\] をクリックします。
3. \[グループ\] ページで、削除する 1 つまたは複数のグループを選択します。
4. \[アクション\] > \[削除\] を選択します。
    
    ![2 つのグループが選択され、グループの削除アクションが強調表示されたグループ ページ。](/tableau/current/ja-jp/server-linux/ja-jp/Img/groups6.png)

## グループを削除する影響

### グループ セット内のグループ

Tableau Server 2024.2 以降、グループ セットにグループを追加できます。コンテンツのパーミッションがグループ セットに基づいている場合、ユーザーがグループ セット内のすべてのグループに属しているときにコンテンツの機能が評価されます。コンテンツのパーミッションがグループ セットに基づいている場合、グループ セットに属するグループが削除されると、Tableau コンテンツへのユーザーのアクセス権が変更される可能性があります。
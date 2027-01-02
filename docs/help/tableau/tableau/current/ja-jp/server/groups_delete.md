---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 163a9a32ebf60e634e83f82359b9bfe5efc137a4d99aed646488d54c74d7767d
title: グループの削除
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/groups_delete.md
canonical_url: https://help.tableau.com/current/server/ja-jp/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dfc9e06e95bc3fbb3dd7e0946ce35054085d15635887fbf82770d093f1e4ad31
description: Delete groups on a Tableau site and understand the effects on users.
---
[メイン コンテンツに進む](#main-content)

# グループの削除

\[すべてのユーザー\] グループを除く任意のグループをサーバーから削除できます。グループを削除すると、ユーザーはグループから削除されますが、サーバーからは削除されません。

1. 管理者としてTableau Server サイトにサインインします。
2. 左側のナビゲーション ペインで、\[グループ\] をクリックします。
3. \[グループ\] ページで、削除する 1 つまたは複数のグループを選択します。
4. \[アクション\] > \[削除\] を選択します。
    
    ![2 つのグループが選択され、グループの削除アクションが強調表示されたグループ ページ。](/tableau/current/ja-jp/server/ja-jp/Img/groups6.png)

## グループを削除する影響

### グループ セット内のグループ

Tableau Server 2024.2 以降、グループ セットにグループを追加できます。コンテンツのパーミッションがグループ セットに基づいている場合、ユーザーがグループ セット内のすべてのグループに属しているときにコンテンツの機能が評価されます。コンテンツのパーミッションがグループ セットに基づいている場合、グループ セットに属するグループが削除されると、Tableau コンテンツへのユーザーのアクセス権が変更される可能性があります。
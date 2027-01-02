---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6132d9535d3ff413cfa8e74b9d9d9de6e342d8acb302f909fe45a159ef688c81
title: グループの削除
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/groups_delete.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 348d783cac4976219515b5f251e24e14f092e0983a853b8aa013dbd8b54e64fb
description: Delete groups on a Tableau site and understand the effects on users.
---
[メイン コンテンツに進む](#main-content)

# グループの削除

\[すべてのユーザー\] グループを除く任意のグループをサーバーから削除できます。グループを削除すると、ユーザーはグループから削除されますが、サーバーからは削除されません。

1. 管理者としてTableau Server サイトにサインインします。
2. 左側のナビゲーション ペインで、\[グループ\] をクリックします。
3. \[グループ\] ページで、削除する 1 つまたは複数のグループを選択します。
4. \[アクション\] > \[削除\] を選択します。
    
    ![2 つのグループが選択され、グループの削除アクションが強調表示されたグループ ページ。](/tableau/next/ja-jp/server-linux/ja-jp/Img/groups6.png)

## グループを削除する影響

### グループ セット内のグループ

Tableau Server 2024.2 以降、グループ セットにグループを追加できます。コンテンツのパーミッションがグループ セットに基づいている場合、ユーザーがグループ セット内のすべてのグループに属しているときにコンテンツの機能が評価されます。コンテンツのパーミッションがグループ セットに基づいている場合、グループ セットに属するグループが削除されると、Tableau コンテンツへのユーザーのアクセス権が変更される可能性があります。
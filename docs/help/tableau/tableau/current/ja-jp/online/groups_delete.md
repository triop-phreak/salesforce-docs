---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bee246eed112a2665fa6997eb9352972c86672767b88c6b47b7a1557180dea82
title: グループの削除
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/groups_delete.md
canonical_url: https://help.tableau.com/current/online/ja-jp/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12b252b3eca3396ac3fcffcbb5c41efda6ddaaddc4a15699ff558684ed8563e5
description: Delete groups on a Tableau site and understand the effects on users.
---
[メイン コンテンツに進む](#main-content)

# グループの削除

\[すべてのユーザー\] グループを除く任意のグループを削除できます。グループを削除すると、ユーザーはグループから削除されますが、サイトからは削除されません。

1. サイト管理者としてTableau Cloud にサインインします。
2. 左側のナビゲーション ペインで、\[グループ\] をクリックします。
3. \[グループ\] ページで、削除する 1 つまたは複数のグループを選択します。
4. \[アクション\] > \[削除\] を選択します。
    
    ![2 つのグループが選択され、グループの削除アクションが強調表示されたグループ ページ。](/tableau/current/ja-jp/online/ja-jp/Img/groups6.png)

## グループを削除する影響

### オンデマンド アクセスのあるグループ

2023 年 10 月以降、一部のサイトで、グループのオンデマンド アクセス機能を有効にできるようになりました。オンデマンド アクセス機能が有効になっている 1 つ以上のグループを削除すると、サイトにプロビジョニングされていないユーザーは、Tableau の埋め込みコンテンツにアクセスできなくなります。

### グループ セット内のグループ

2024 年 6 月 (Tableau 2024.2) 以降、グループ セットにグループを追加できます。コンテンツのパーミッションがグループ セットに基づいている場合、ユーザーがグループ セット内のすべてのグループに属しているときにコンテンツの機能が評価されます。コンテンツのパーミッションがグループ セットに基づいている場合、グループ セットに属するグループが削除されると、Tableau コンテンツへのユーザーのアクセス権が変更される可能性があります。
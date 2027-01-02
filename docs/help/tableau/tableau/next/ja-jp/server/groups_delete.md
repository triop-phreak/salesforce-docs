---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0a4f3b842dc0b65699f5c57710bd5442ba47e90c0a1c45fb23bf6513638c809
title: グループの削除
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/groups_delete.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eed5079157c393e7e09509feba1d7504ae9ec545413d366158ab89dfac42d977
description: Delete groups on a Tableau site and understand the effects on users.
---
[メイン コンテンツに進む](#main-content)

# グループの削除

\[すべてのユーザー\] グループを除く任意のグループをサーバーから削除できます。グループを削除すると、ユーザーはグループから削除されますが、サーバーからは削除されません。

1. 管理者としてTableau Server サイトにサインインします。
2. 左側のナビゲーション ペインで、\[グループ\] をクリックします。
3. \[グループ\] ページで、削除する 1 つまたは複数のグループを選択します。
4. \[アクション\] > \[削除\] を選択します。
    
    ![2 つのグループが選択され、グループの削除アクションが強調表示されたグループ ページ。](/tableau/next/ja-jp/server/ja-jp/Img/groups6.png)

## グループを削除する影響

### グループ セット内のグループ

Tableau Server 2024.2 以降、グループ セットにグループを追加できます。コンテンツのパーミッションがグループ セットに基づいている場合、ユーザーがグループ セット内のすべてのグループに属しているときにコンテンツの機能が評価されます。コンテンツのパーミッションがグループ セットに基づいている場合、グループ セットに属するグループが削除されると、Tableau コンテンツへのユーザーのアクセス権が変更される可能性があります。
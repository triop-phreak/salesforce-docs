---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95aae547bbb0e2e6b0d1b7511821c8775378a64a4d0c67ec76ba6397a3fe3cc3
title: 最近のユーザーによるアクション
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/adminview_users_recent.md
canonical_url: https://help.tableau.com/current/server/ja-jp/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 259ff7521bfbc498c6e92aab00c77f0c766ef6db7981323d1ba158130144ca1b
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[メイン コンテンツに進む](#main-content)

# 最近のユーザーによるアクション

\[最近のユーザーごとのアクション\] ビューには、過去 24 時間に Tableau Server でアクティブだったサインイン済みユーザーが表示されます。メンテナンス活動を実行する必要があり、影響が及ぶユーザー数、ユーザー名、さらにはそれらのユーザーが Tableau Server 上でどのような活動をしているのかについて知るのに役立ちます。

Tableau Server に現在サインインしている、\[アクティブ\]、\[最近アクティブ\]、および \[アイドル\] のユーザーを示すビュー。このビューでは、アクティブなユーザーとは直近の 5 分間にアクションを実行したユーザー、最近アクティブなユーザーとは直近の 30 分間にアクションを実行したユーザー、アイドルなユーザーとは、最後にアクションを実行してから 30 分以上が経過したユーザーを指します。アクションは、ビューの下部に表示されます。

![2 つのセクションを持つテーブル。最初のセクションには、ユーザーのリスト、関連付けられているサイト名、および最後のアクティビティの時間が含まれます。2 番目のセクションには、時間の経過に伴うユーザー アクションの散布図が表示されます。](/tableau/current/ja-jp/server/ja-jp/Img/adminview_recentuser.png)

ユーザーを選択すると、そのユーザーが最近実行したアクションのみを表示できます。アクションの詳細を表示するには、アクションの上にマウスを置きます。

![ツールヒントには、ユーザーが最後に実行したアクションの種類と、そのアクションが発生した日時が表示されます。](/tableau/current/ja-jp/server/ja-jp/Img/adminview_user_recent01.png)
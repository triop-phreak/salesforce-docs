---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b489e98e1609321eb3669a94bab0c36d3198d7cfe78649585674c9cee14ed85f
title: 最近のユーザーによるアクション
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/adminview_users_recent.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9112f030578550fa0b5afa0e3e040a74ed2184e0a7f372e197d5214cdaf36e43
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[メイン コンテンツに進む](#main-content)

# 最近のユーザーによるアクション

\[最近のユーザーごとのアクション\] ビューには、過去 24 時間に Tableau Server でアクティブだったサインイン済みユーザーが表示されます。メンテナンス活動を実行する必要があり、影響が及ぶユーザー数、ユーザー名、さらにはそれらのユーザーが Tableau Server 上でどのような活動をしているのかについて知るのに役立ちます。

Tableau Server に現在サインインしている、\[アクティブ\]、\[最近アクティブ\]、および \[アイドル\] のユーザーを示すビュー。このビューでは、アクティブなユーザーとは直近の 5 分間にアクションを実行したユーザー、最近アクティブなユーザーとは直近の 30 分間にアクションを実行したユーザー、アイドルなユーザーとは、最後にアクションを実行してから 30 分以上が経過したユーザーを指します。アクションは、ビューの下部に表示されます。

![2 つのセクションを持つテーブル。最初のセクションには、ユーザーのリスト、関連付けられているサイト名、および最後のアクティビティの時間が含まれます。2 番目のセクションには、時間の経過に伴うユーザー アクションの散布図が表示されます。](/tableau/current/ja-jp/server-linux/ja-jp/Img/adminview_recentuser.png)

ユーザーを選択すると、そのユーザーが最近実行したアクションのみを表示できます。アクションの詳細を表示するには、アクションの上にマウスを置きます。

![ツールヒントには、ユーザーが最後に実行したアクションの種類と、そのアクションが発生した日時が表示されます。](/tableau/current/ja-jp/server-linux/ja-jp/Img/adminview_user_recent01.png)
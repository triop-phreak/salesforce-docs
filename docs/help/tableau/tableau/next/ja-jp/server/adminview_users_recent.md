---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ecdea2ddd9b94535cb8bf74fcda3b81fdf9f56c262dc1c47ab2023fd1132d7de
title: 最近のユーザーによるアクション
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/adminview_users_recent.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c485d5a70eb91aefa58dda98116f89af3f699243270e4f4c261198d93407308d
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[メイン コンテンツに進む](#main-content)

# 最近のユーザーによるアクション

\[最近のユーザーごとのアクション\] ビューには、過去 24 時間に Tableau Server でアクティブだったサインイン済みユーザーが表示されます。メンテナンス活動を実行する必要があり、影響が及ぶユーザー数、ユーザー名、さらにはそれらのユーザーが Tableau Server 上でどのような活動をしているのかについて知るのに役立ちます。

Tableau Server に現在サインインしている、\[アクティブ\]、\[最近アクティブ\]、および \[アイドル\] のユーザーを示すビュー。このビューでは、アクティブなユーザーとは直近の 5 分間にアクションを実行したユーザー、最近アクティブなユーザーとは直近の 30 分間にアクションを実行したユーザー、アイドルなユーザーとは、最後にアクションを実行してから 30 分以上が経過したユーザーを指します。アクションは、ビューの下部に表示されます。

![2 つのセクションを持つテーブル。最初のセクションには、ユーザーのリスト、関連付けられているサイト名、および最後のアクティビティの時間が含まれます。2 番目のセクションには、時間の経過に伴うユーザー アクションの散布図が表示されます。](/tableau/next/ja-jp/server/ja-jp/Img/adminview_recentuser.png)

ユーザーを選択すると、そのユーザーが最近実行したアクションのみを表示できます。アクションの詳細を表示するには、アクションの上にマウスを置きます。

![ツールヒントには、ユーザーが最後に実行したアクションの種類と、そのアクションが発生した日時が表示されます。](/tableau/next/ja-jp/server/ja-jp/Img/adminview_user_recent01.png)
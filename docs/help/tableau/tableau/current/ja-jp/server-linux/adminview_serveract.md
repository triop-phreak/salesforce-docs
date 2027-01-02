---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1fa4e988dd7c01eabd49e4a0873ab2f308eccf199f73912667121ab8174740c3
title: ビューへのアクセス量
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/adminview_serveract.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/adminview_serveract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84d5cebad3afa9fedd31eb480860b1475e1baa05d97dde45832b5a6bc2a142d9
description: Use the Traffic to Views admin view to see how much user traffic individual views receive.
---
[メイン コンテンツに進む](#main-content)

# ビューへのアクセス量

\[ビューへのアクセス量\] ビューには、どれぐらいの量のユーザー トラフィックがビューに流れるかが表示されます。

ビュー、ワークブック、および時間範囲を選択することで、表示する情報やその情報を含む時間枠をフィルターリングできます。サーバー管理者はサイトを指定できます。

![2 つの折れ線グラフには、2 人の異なるユーザーの日付と時間別の合計表示回数が表示されます。](/tableau/current/ja-jp/server-linux/ja-jp/Img/adminview_user_traffic_views.png)

ビューの最上部にある 2 つのタイム ラインには、指定した時間範囲 (デフォルトは過去7日間) にわたって使用されているビューが表示されます。

- 日ごとの合計表示回数 - これは、設定されたフィルターに基づく日ごとの合計表示回数を示しています。表示回数を表示するには、線上の点にマウスのポインターを置きます。選択に基づいてビューの他のセクションを更新するための点を選択します。
- 時間ごとの合計表示回数 - これは、時間ごとの合計表示回数を示しています。このグラフは、フィルターや選択によって影響を受けます。

ビューの下部にある 2 つの棒グラフには、ビューの上部にある \[表示回数の最小値\] フィルターによってフィルターリングされた結果が表示されます。これらは、最も頻繁にアクセスされたビューと、最も頻繁にビューにアクセスしたユーザーを示します。表示回数が最小値以上であるビューとユーザーのみが表示されます。

- 最も頻繁に表示されたビュー - これは、最も頻繁にアクセスされたビューのリストです。ビューの他のセクションと同様、フィルターや任意の選択によって情報が制限されます。
- 最もビューを使用したユーザー - これは、最もビューを使用したユーザーを示し、フィルターやユーザーによる選択によって限定されます。
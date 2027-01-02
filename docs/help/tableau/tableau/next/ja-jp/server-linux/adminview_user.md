---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ec83d1fef00b5e87ba5e146d6248ba95ef753bb2df7ccc48ea5f19f13b4baf6
title: 特定のユーザーによるアクション
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/adminview_user.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/adminview_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 55a7364e0177754adbbfbb39c74e5fec6411f27059b82a995c984091597558e5
description: Use the Actions by Specific User view to see how an individual user works in Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# 特定のユーザーによるアクション

\[特定のユーザーによるアクション\] ビューは、Tableau Serverのインストールで個々のユーザーがどのように作業をしているかに関する詳細について表示します。ビューはユーザー名、アクション、および時間範囲ごとにフィルターリングできます。マルチサイト インストール上のサーバー管理者は、サイトごとにフィルターリングできます。

![Viz は、アクセスと操作、パブリッシュとダウンロード、サブスクリプションなど、アクションの種類ごとに個別の線で、過去 1 週間のユーザーのサーバー アクションを表示しています。](/tableau/next/ja-jp/server-linux/ja-jp/Img/adminview_user_specific.png)

タイム ラインの最大 3 つの別個のグループには、指定した時間範囲 (デフォルトは過去7日間) にわたって選択したユーザーが使用している Tableau Server が表示されます。特定のグループに対してアクションが選択されていない、または何のアクションも実行されていない場合、そのグループは表示されません。可能なグループは次のとおりです。

- アクセスおよび操作 - サインイン (ログオン) アクティビティ、ビュー アクセス、およびデータ ソースの使用について表示します。つまり選択したユーザーによるデータ ソースのすべての操作で、これにはそのユーザーまたはそのデータ ソースに関連付けられているワークブックにアクセスするユーザーがスケジュールした抽出更新が含まれます。
- パブリッシュおよびダウンロード - フロー、ワークブックおよびデータ ソースのパブリッシュとダウンロードを表示します。
- サブスクリプション - ワークブックとビュー向けに送信されたサブスクリプション メールの数を表示します。また、フローの実行数も表示します。

ビューの下部にある棒グラフは、選択したユーザーが使用しているアイテムを示します。

表示されたアクションのサブセットを表示するには、下部にある凡例を使用します。1 つのアクションをクリックしてそのアクションの行をハイライトするか、複数のアクションを **Ctrl + クリックして**複数の行をハイライトします。選択を消去して、選択したすべてのアクションを表示するには、凡例内の任意のアクションをクリックします。
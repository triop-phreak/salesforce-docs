---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dbe920fc045b9858abdfc6200526a7058792620d9af2898559f906aee355568d
title: すべてのユーザーによるアクション
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/adminview_users_all.md
canonical_url: https://help.tableau.com/current/server/ja-jp/adminview_users_all.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c89b5de4e2d07182fdc633f1955d95b63593849b3a729732928e7e57a4f72cd1
description: Use the Actions by All Users view to see overall usage and active user counts on Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# すべてのユーザーによるアクション

\[すべてのユーザーによるアクション\] ビューには、Tableau Server のインストールがどのように使用されているかに関する詳細情報が表示されます。ビューは、アクションまたは時間範囲ごとにフィルターリングできます。サーバー管理者はサイトごとにフィルターリングできます。\[合計ユーザー数\] は、アクションを実行したユーザー数を表します。この値は、フィルターリングの影響を受けません。\[アクティブ ユーザー数\] には、選択したアクションのいずれかを実行したアクティブ ユーザーの数が表示されます。

![折れ線グラフには、7 日間にわたってサーバー上でユーザーが実行したアクションが表示されます。](/tableau/current/ja-jp/server/ja-jp/Img/adminview_user_access.png)

タイム ラインの最大 3 つの別個のグループには、指定した時間範囲 (デフォルトは過去7日間) にわたって使用されている Tableau Server が表示されます。特定のグループに対してアクションが選択されていない場合、そのグループは表示されません。可能なグループは次のとおりです。

- アクセスおよび操作 - サインイン (ログオン) アクティビティ、ビュー アクセス、およびデータ ソースの使用について表示します。
- パブリッシュおよびダウンロード - フロー、ワークブックおよびデータ ソースのパブリッシュとダウンロードを表示します。
- サブスクリプション - ワークブックとビュー向けに送信されたサブスクリプション メールの数を表示します。また、フローの実行数も表示します。

表示されたアクションのサブセットを表示するには、下部にある凡例を使用します。1 つのアクションをクリックしてそのアクションの行をハイライトするか、複数のアクションを **Ctrl + クリック**して複数の行をハイライトします。選択を消去して、選択したすべてのアクションを表示するには、凡例内の任意のアクションをクリックします。
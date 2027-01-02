---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb26bf1a821ad16b87099849364cfc603424a72ea62ddd0588123f0d983677a5
title: 仮想接続の抽出更新のスケジュールを設定する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/dm_vconn_extract.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/dm_vconn_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a176619855d84c5a2ddd051924db5ff8bfb145334d0ad2e0e31577c0db210ed
description: Schedule extract refreshes for the tables in a virtual connection to keep data fresh.
products:
  - Tableau Data Management
---
[メイン コンテンツに進む](#main-content)

# 仮想接続の抽出更新のスケジュールを設定する

仮想接続のメリットの 1 つは、同じ抽出を何回も再利用することにより、データの急増を減らし、冗長な抽出更新ジョブを削除できることです。仮想接続を使用するすべてのコンテンツで抽出データを新鮮な状態に保つために、接続をパブリッシュした後に、接続のテーブルの抽出更新スケジュールを作成することができます

また、仮想接続を使用するデータ ソースとワークブックの抽出更新のスケジュールを設定することもできます。「[Tableau Cloud での更新のスケジュール](https://help.tableau.com/current/online/ja-jp/schedule_add.htm)」と「[定期的なデータ更新](https://help.tableau.com/current/server/ja-jp/schedule_add.htm)」(Tableau Server) を参照してください。

## テーブルを抽出する

「[テーブル データの抽出](https://help.tableau.com/current/online/ja-jp/dm_vconn_create_conn.htm#vconn_extract_table_data)」を参照してください。

## Tableau Server での抽出更新のスケジュール

1. 仮想接続のページに移動します(\[ホーム\] または \[探索\] ページで、ドロップダウン メニューから \[仮想接続\] をクリックし、仮想接続を選択します。)
2. ページの上部に「データが抽出されます」という見出しが表示されます。「データはライブです」と表示される場合は、ブラウザーをリフレッシュしてください。
3. \[スケジュールされたタスク\] タブを選択し、\[+新しいタスク\] をクリックします。
4. \[スケジュールされたタスクの作成\] ダイアログ ボックスが開きます。\[スケジュールされたタスクの作成\] ダイアログ ボックスは、Tableau Server と Tableau Cloud では外観が異なります。Tableau Cloud を使用している場合は、Tableau Cloud 製品ヘルプの[「仮想接続の抽出更新のスケジュール」](https://help.tableau.com/current/online/ja-jp/dm_vconn_extract.htm#schedule-extract-refreshes-on-tableau-cloud)を参照してください。
5. ドロップダウン メニューからスケジュールを選択します。
6. 複数のテーブルで抽出を使用する場合は、\[依存\] または \[独立\] を選択します (Tableau Server 2023.3 以前では、これらのオプションは \[テーブルの同期を維持する\] と \[テーブルを個別に更新する\] でしたが、基本的な意味は同じです)。
    - \[依存\] は、1 つまたは複数のテーブルの抽出更新ジョブが失敗した場合、どの抽出も更新されないことを意味します。
    - \[独立\] は、あるテーブルの抽出ジョブの成功または失敗が、他のテーブルの抽出が更新されるかどうかに影響しないことを意味します。
7. \[更新タイプ\] を選択します。仮想接続エディターで抽出の種類を設定できます。詳細については、[「仮想接続の作成」ページ](https://help.tableau.com/current/server-linux/ja-jp/dm_vconn_create_conn.htm#incremental-extract)の「増分抽出」セクションを参照してください (Tableau Server 2023.3 以前では、仮想接続は増分抽出をサポートしていないため、これらのオプションは表示されません)。
    - \[完全\] は、仮想接続内のすべての抽出に対して、完全抽出更新または増分抽出更新のどちらに設定されているかに関係なく、完全抽出更新ジョブが実行されることを意味します。
    - \[増分\] は、仮想接続内のすべての増分抽出に対して、増分抽出更新ジョブが実行されることを意味します。仮想接続内の他のすべての抽出については、完全抽出更新ジョブが実行されます。
8. \[テーブルの追加または編集\] を選択して、更新するテーブルを選択します。
9. \[OK\] を選択します。
10. \[適用\] を選択します。
![](/tableau/current/ja-jp/server-linux/ja-jp/Img/dm_vconn_server_extract_sched.png)

## 更新の抽出の時間制限

実行時間の長い更新タスクがすべてのシステム リソースを消費して、サイト上の他の抽出の更新を妨げてしまうことがないようにするため、仮想接続の抽出更新には 2 時間の時間制限が設けられています。更新タスクのタイムアウト制限に関する詳細とこれらのエラーを解決するための推奨事項については、「[抽出更新の時間制限](https://help.tableau.com/current/online/ja-jp/schedule_add.htm#timeout)」を参照してください。注: 2024 年 6 月の Tableau Cloud および Tableau Server 2024.2 以降、仮想接続はテーブル抽出の増分更新をサポートします。このリリースより前は、仮想接続は完全更新のみをサポートしていました。

## 実行可能なユーザー

仮想接続をパブリッシュしたり、パーミッションを設定したりするには、次の認証資格情報とロールを持っている必要があります。

- 仮想接続が接続する先のデータベースへの認証資格情報を持っている。
- サーバー管理者、サイト管理者、または Creator である。

## 次のステップ

仮想接続用の抽出更新をスケジュールした後、[仮想接続を使用する](https://help.tableau.com/current/server-linux/ja-jp/dm_vconn_use.htm)。[仮想接続を使用する](https://help.tableau.com/current/server-linux/ja-jp/dm_vconn_use.htm)
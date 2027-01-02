---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 896a89bc48f6f1e873cea0301bee1f8117f12be32a2859fbd6dd496a2d0416cd
title: スケジュールの作成または変更
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/schedule_manage_create.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/schedule_manage_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 097598b3030f4e5a5322b669aea95c4ac83567bd7f9740c1d23e1eb7a0797775
description: Create or modify schedules for extract refreshes and subscriptions on Tableau Server.
products:
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# スケジュールの作成または変更

\[スケジュール\] ページには、Tableau Server 管理者のみがアクセスできます。スケジュールの名前、タイプ、目的 (範囲)、タスク数、動作 (並列処理や順次処理)、スケジュールされた実行時刻など、スケジュールのリストが表示されます。

**注**: サブスクリプションのカスタム スケジュールを 1 つ以上のサイトで有効化すると、ユーザーがそれらのサイトで自身のサブスクリプションのスケジュールを管理できるようになります。詳細については、[サブスクリプションのカスタム スケジュールを可能にする](https://help.tableau.com/current/server-linux/ja-jp/schedule_enable_custom.htm)を参照してください。

## 新しいスケジュールを作成するには

1. サイトで、\[スケジュール\] をクリックします。
2. **\[新しいスケジュール\]** をクリックします。

![サイトのステータス、分析、設定を含むスケジュール作成ダイアログ ボックス。サイト ステータス オプションのリストには、バックグラウンダー ダッシュボード、未使用コンテンツの統計、ログインベースのライセンス使用状況が含まれます。](/tableau/current/ja-jp/server-linux/ja-jp/Img/new-schedule-create.png)

4. スケジュールに説明的な名前を指定します。
5. スケジュールが処理する **\[タスクのタイプ\]** で、抽出の更新、フローの実行、またはサブスクリプションの配信を選択します。
6. 優先度を 1 から 100 で定義できます。ここで、1 が最も高い優先度です。これは、既定でタスクに割り当てられる優先度です。キュー内で 2 つのタスクが保留中の場合、バックグラウンダーは抽出の更新とフローのタスクの優先度、サブスクリプションのスケジュール優先順位を評価して、どちらが最初に実行されるかを決定します。詳細については、「 [スケジュールされたサーバー ジョブの優先順位付け方法](https://help.tableau.com/current/server-linux/ja-jp/task_prioritization.htm)」を参照してください。
7. \[実行\]: スケジュールを並列的に実行するか、順に実行するかを選択します。並列的なスケジュールを選択すると、利用可能なすべてのバックグラウンダー プロセスで実行されるため、完了がより迅速になります。
    
    **注:** このオプションを並列に設定した場合でも、同じワークブックのスケジュールは常に順番に実行されます。
8. スケジュールの定義を終了します。毎時、毎日、毎週、または毎月行うようにスケジュールを定義できます。選択内容に基づいて、**\[頻度\]** が自動的に設定されます。
    
    ![サイトのステータス、分析、設定を含むナビゲーション メニュー。サイト ステータス オプションのリストには、バックグラウンダー ダッシュボード、未使用コンテンツの統計、ログインベースのライセンス使用状況が含まれます。](/tableau/current/ja-jp/server-linux/ja-jp/Img/new-schedule-monthly.png)
9. \[作成\] をクリックします。

## 既存のスケジュールを変更するには

1. \[スケジュール\] ページへ移動します。
2. 既存のスケジュールを選択し、\[アクション\] ドロップダウン矢印をクリックしてから、**\[設定の編集\]** を選択します。
    
    ![設定の編集、今すぐ実行、名前の変更、または削除のオプションを含む、スケジュールされた抽出更新のリスト。](/tableau/current/ja-jp/server-linux/ja-jp/Img/sched8.png)
3. スケジュールの編集を完了したら、\[保存\] をクリックします。

## スケジュールの作成または変更のルール

新しいスケジュールを作成する場合や既存のスケジュールを変更する際に従う必要があるルールを次に示します。

**注:**これらのルールに従わない既存のスケジュールがある場合は、それに応じて変更する必要があります。これを行わない場合、予期しない動作が発生し、スケジュールされた時刻にタスクが実行されない可能性があります。

- 15 分または 30 分ごとに実行されるスケジュールには、時間の開始時刻と終了時刻が必要です。時間の例: 午前 5 時から午後 6 時まで。

- 定期的なアイテムの毎日のスケジュールは、開始と終了の分を同じにする必要があります。たとえば、午前 10 時 35 分から午後 4 時 35 分までです。時間は異なる場合があります。ただし、1 日のスケジュールが 1 日 1 回のみ実行されるように設定されている場合は、開始時刻のみが必要で終了時刻は必要ありません。

## 関連項目

[タスクの管理](https://help.tableau.com/current/server-linux/ja-jp/task.htm)

[抽出更新スケジュール](https://help.tableau.com/current/server-linux/ja-jp/publish.htm)

[フロー タスクのスケジュール](https://help.tableau.com/current/server-linux/ja-jp/prep_conductor_schedule_flow_task.htm)
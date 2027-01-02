---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c80fe0e5f303721efde000c41073aecace69c4aacf6c99336a4189216d774a51
title: タスクの管理
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/task.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 681165255ee582b487dd0463c0aa5739a9b3b84a971a9c0e1a3e038094ba9146
description: Manage scheduled extract refreshes and flow tasks on a site.
---
[メイン コンテンツに進む](#main-content)

# タスクの管理

管理者は、他のサーバー タスクに対するスケジュールされた抽出更新の優先度の変更、手動での抽出の更新、またはスケジュールの削除を実行できます。また、フロー スケジュールの優先度を変更することもできます。

## 更新タスクの管理

1. 管理対象のスケジュールがあるサイトにサインインし、\[タスク\] をクリックします。
2. スケジュールされた抽出の更新を 1 つ以上選択します。
3. \[アクション\] メニューから以下のいずれかを実行します。
    
    - \[スケジュールの変更\] を選択し、リストから新しいスケジュールを選択します。
    - \[今すぐ実行\] を選択して手動で更新を実行します。
        
        **注:** スケジュールされたタスクが抽出にない場合、\[データ接続\] ページからオンデマンドで更新できます。
    - \[優先順位の変更\] を選択し、1 から 100 の数字を入力して、抽出を優先順位リスト内で上下に移動させます。
        
        ![選択した抽出更新の優先度を変更するためのダイアログ ボックス。](/tableau/next/ja-jp/server-linux/ja-jp/Img/sched5.png)
    - \[削除\] をクリックし、選択されたデータ ソースのスケジュールを完全に削除します。

## フロー タスクの管理

管理者は、フローのスケジュール頻度や優先度を変更できるほか、フローのスケジュールを記述したり、フローを手動で実行したりするなど、\[タスク\] ページからすべてを行うことができます。

1. 管理対象のスケジュールがあるサイトにサインインし、\[タスク\] をクリックします。
2. \[フロー\] タブで、管理する 1 つまたは複数のフローを選択します。
3. \[アクション\] メニューから以下のいずれかを実行します。
    
    - \[今すぐ実行\] を選択して、フローを手動で実行します。
    - \[タスクの編集\] を選択して、フロー タスクを編集します。
    - \[スケジュールの変更\] を選択し、リストから新しいスケジュールを選択して、\[頻度の変更\] を選択します。
    - \[優先順位の変更\] を選択し、1 から 100 の数値を入力して、フローの実行を優先順位リスト内で上下に移動させます。
        
        ![\[優先度の変更\] ダイアログ。](Img/prep_schedule_tasks_change_priority.png)
    - \[削除\] を選択して、選択したフローのスケジュールを完全に削除します。

## 関連項目

[抽出更新スケジュールと失敗通知を有効にする](https://help.tableau.com/v0.0/server-linux/ja-jp/schedule_enable.htm)
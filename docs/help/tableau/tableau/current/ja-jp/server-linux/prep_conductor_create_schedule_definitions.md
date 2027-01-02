---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d705a67d0eeb1fff7497c6a9cd24cd0a783a483833af7ebc7db451b6f6c52df3
title: 手順 3 - フロー タスクのスケジュールの作成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/prep_conductor_create_schedule_definitions.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/prep_conductor_create_schedule_definitions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 095ce098c86fe72b8780e9f38bc360db958b3b7e804deeea098fb6b43d4a9079
description: Create schedules for flow tasks on Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[メイン コンテンツに進む](#main-content)

# 手順 3 - フロー タスクのスケジュールの作成

## 新しいスケジュールの作成:

1. **\[スケジュール\]** タブで、**\[新しいスケジュール\]** をクリックします。
    
    ![Tableau Server または Tableau Cloud の \[スケジュール\] タブに \[新しいスケジュール\] ボタンが表示されています。](Img/prep_conductor_schedules.png)
2. **\[新しいスケジュール\]** ダイアログ ボックスに次の情報を入力し、**\[作成\]** をクリックします。
    
    - **\[名前\]:** スケジュールのわかりやすい名前を入力します。スケジュール頻度について説明するのが一般的です。
    - **タイプ:** タスクの種類としてフローを選択します。
    - **優先度:** デフォルトの優先度を 1 ～ 100 で定義できます。1 が最も高い優先度を表します。既定でこの値がタスクに割り当てられます。キュー内で 2 つのタスクが保留中の場合、優先度が高いタスクが最初に実行されます。タスクの優先度が割り当てられていない場合、規定は 0 に設定され、これが最も高い優先順位になります。タスクの優先度を変更できるのは、管理者のみです。詳細については、「[スケジュールされたサーバー ジョブの優先順位付け方法](https://help.tableau.com/current/server/en-us/task_prioritization.htm)」を参照してください。
    - **\[実行\]:** スケジュールを並列的に実行するか、または順に実行するかを選択します。並列的なスケジュールを選択すると、利用可能なすべてのバックグラウンダー プロセスで実行されるため、完了がより迅速になります。
    - リンクされたタスク (バージョン 2021.3 以降): スケジュールを使用してフローを次々に実行するように設定する場合は、チェックボックスをオンにします。リンクされたタスクは、並列処理方式で実行できる必要があります。
        
        バージョン 2022.1 以降では、このオプションは既定で有効になっています。以前のバージョンでは、リンクされたタスクに対応するようにスケジュールを設定するには、サーバー管理者が最初に、リンクされたタスクをサーバーで有効にする必要があります。詳細については、[手順 2 - Tableau Server のフロー設定の構成](https://help.tableau.com/current/server-linux/ja-jp/prep_conductor_configure_server_site_settings.htm)を参照してください。
    - **\[頻度\]:** スケジュールを時間単位、日単位、週単位、または月単位のいずれかに定義できます。
        
        ![Tableau Server の \[スケジュールの作成\] ダイアログ。](Img/prep_conductor_new_schedule.png)

## 次の手順

[手順 4 - 入力場所と出力場所を許可リストに登録する](https://help.tableau.com/current/server-linux/ja-jp/prep_conductor_configure_network_shares.htm)

### 実行可能なユーザー

Tableau Server 管理者は、スケジュールを作成して変更できます。スケジュールはサーバー レベルで作成され、サーバー上のすべてのサイトに適用されます。
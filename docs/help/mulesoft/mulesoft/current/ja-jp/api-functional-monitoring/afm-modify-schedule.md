---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9c633fbcfe5a4860c52e02c4cf33f54f2affc33fee7bae80dd6e513280ce7bbc
title: スケジュールの変更
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-functional-monitoring/afm-modify-schedule.md
canonical_url: https://docs.mulesoft.com/jp/api-functional-monitoring/afm-modify-schedule
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5489caa02390b0fe7173a025a36d5bf530100b9e3e58b65fbd51e1a500b04a19
description: MuleSoft Documentation Site
products:
  - API 機能監視
latest: true
---
# スケジュールの変更

スケジュールの次の情報を変更できます。

- テストを実行する場所
- テストを実行する頻度

## [](#始める前に)始める前に

- 公開された場所でスケジュールを実行するには、Anypoint Platform 組織がスケジュールの最大数に達していないことを確認します。使用可能な公開スケジュールがない場合に新しい監視を作成しようとすると、メッセージが表示されます。
- \[Access Management (アクセス管理)\] で、自分のユーザー ID に次の権限セットがあることを確認します。
    
    - **\[Exchange\] > \[Exchange Administrator (Exchange 管理者)\]**​ または ​**\[Exchange\] > \[Exchange Contributor (Exchange コントリビューター)\]**

組織の Anypoint Platform 管理者が権限を付与します。​[「権限を管理する」](https://docs.mulesoft.com/jp/access-management/managing-permissions)​を参照してください。

## [](#スケジュールの変更)スケジュールの変更

監視の ​**\[Schedules (スケジュール)\]**​ セクション、またはスケジュールリストから、スケジュールを変更します。

監視の ​**\[Schedules (スケジュール)\]**​ セクションからスケジュールを変更する手順は、次のとおりです。

1. スケジュールを変更する監視を選択します。
2. リスト内で該当するスケジュールを探し、​**\[More (その他)\]**​ (​![afm ui more button](/mulesoft/current/ja-jp/api-functional-monitoring/_images/afm-ui-more-button.png)​) をクリックして ​**\[Modify Schedule (スケジュールを変更)\]**​ を選択します。
3. **\[Modify Schedule (スケジュールを変更)\]**​ ダイアログで、次の 1 つ以上を変更します。
    
    - テストを実行する場所
    - テストを実行する頻度
4. **\[Save (保存)\]**​ をクリックします。

スケジュールリストからスケジュールを変更する手順は、次のとおりです。

1. ホームページで ​**\[Locations Manager (ロケーションマネージャー)\]**​ ダイアログを開き、場所のリストを表示します。
2. スケジュールが実行されている場所を選択します。
3. リスト内で該当するスケジュールを探し、​**\[More (その他)\]**​ (​![afm ui more button](/mulesoft/current/ja-jp/api-functional-monitoring/_images/afm-ui-more-button.png)​) をクリックして ​**\[Modify Schedule (スケジュールを変更)\]**​ を選択します。
4. \[Modify Schedule (スケジュールを変更)\] ダイアログで、次のいずれかの項目を選択します。
    
    - テストを実行する頻度
    - テストを実行する設定
5. **\[Save (保存)\]**​ をクリックします。
    
    現在の間隔が経過した後に変更が行われます。たとえば、スケジュールの間隔を 15 分ごとから 1 時間ごとに変更し、現在の間隔の残り時間が 5 分であることが監視のタイマーに表示されている場合、新しい間隔は 5 分経過してからテストが実行されると有効になります。

## [](#関連情報)関連情報

- [テストおよび監視のスケジュール](https://docs.mulesoft.com/jp/api-functional-monitoring/bat-schedule-test-task)
- [権限の管理](https://docs.mulesoft.com/jp/access-management/managing-permissions)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76a091869fcdde8fa8425b25112d7b8f3a6c9681583e8e6488f6a5cdd6a695d7
title: Tableau Cloud での更新のスケジュール
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/schedule_add.md
canonical_url: https://help.tableau.com/current/online/ja-jp/schedule_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e603eaa34d8e38ade2d5fd7972669fcd55d6286347fea9306f993277a79689d
description: Schedule extract refresh tasks for cloud-hosted data on Tableau Cloud.
---
[メイン コンテンツに進む](#main-content)

# Tableau Cloud での更新のスケジュール

クラウドでホストされているデータの抽出については、Tableau Cloud で更新タスクのスケジュールを直接設定できます。これには、次のタイプのデータの抽出が含まれます。

- Salesforce.com または Google Analytics。
- ライブ接続を使用しない場合は Google BigQuery または Amazon Redshift。オンプレミスの Redshift の場合は、Tableau Bridge を使用する必要があります。
- ライブ接続を使用しない場合や、ライブ接続がそのデータ ソースをサポートしていない場合は、クラウド プラットフォームでホストされる SQL ベースのデータまたはその他のデータ (Amazon RDS、Microsoft Azure、Google Cloud Platform など)。
    
    サポートされるデータ ソースのリストについては、「[クラウド プラットフォームにホスティングされたデータへのライブ接続の許可](https://help.tableau.com/current/online/ja-jp/to_connect_live_sql.htm)」を参照してください。

スケジュールは、Tableau Bridge で抽出更新を作成する場合にも使用できます。詳細については、「[プライベート ネットワークの更新スケジュールの設定](https://help.tableau.com/current/online/ja-jp/to_sync_schedule.htm)」を参照してください。

**注:**

- Microsoft Excel や SQL Server の抽出、または Tableau Cloud が直接アクセスできないその他のデータの抽出を更新する方法の詳細については、「[Bridge を使用した接続](https://help.tableau.com/current/online/ja-jp/to_sync_local_data.htm)」を参照してください。
- Tableau Cloud サイトは、すべてのユーザーの分析ニーズに対応するための容量を備えています。サイトの容量には、ストレージ容量のほかに、抽出などサイトで実行する必要があるタスクの容量が含まれます。詳細については、[Tableau Cloud の容量](https://help.tableau.com/current/online/ja-jp/to_site_capacity.htm)を参照してください。

## 更新スケジュールの作成

重要!

- **\[今すぐ実行\]** オプションは、**\[抽出更新の作成\]** ダイアログ ボックス使用できなくなりました。現在、**\[今すぐ実行\]** オプションは **\[アクション\]** ドロップダウン メニューに表示されます。
- タスクが順次 (連続して) 実行されるように構成することはできません。代わりに、タスクが順次実行されるように抽出更新の開始時刻を調整する必要があります。
- 既存のタスクをカスタム スケジュールに移行した場合、これらのタスクの開始時刻を変更しない限り、タスクは並列実行されるため、想定外の結果になる可能性があることに注意してください。
- 同じワークブックまたはパブリッシュされたデータ ソースに対して複数の抽出更新のスケジュールを設定した場合、ジョブが連続的に実行されます。その際、前のジョブが終了してから次のジョブが実行されます。

1. Tableau Cloud にサインインしたら、左側のナビゲーション ペインから \[検索\] を選択し、更新するコンテンツのタイプに応じてドロップダウン メニューから \[すべてのワークブック\] または \[すべてのデータ ソース\] を選択します。
2. 更新するワークブックまたはデータ ソースのチェック ボックスを選択し、**\[アクション\] > \[抽出の更新\]** を選択します。
3. \[抽出の更新\] ダイアログで \[更新のスケジュール\] を選択し、次の手順を実行します。
    
    ![頻度、時間、日付を設定するオプションを備えた、データ更新を設定するためのフォーム。](/tableau/current/ja-jp/online/ja-jp/Img/online-custom-extract-refresh-dialog.png)
    
    - **更新のタイプ:** 必要な更新のタイプを選択します。既定では、完全更新が実行されます。増分更新を使用できるのは、抽出をパブリッシュする前に Tableau Desktop または Tableau Cloud の Web 作成で増分更新を設定している場合のみです。完全更新を実行するように設定されている 1 つまたは複数のワークブックまたはデータ ソースを選択した場合、増分更新を選択するオプションは無効になります。詳細については、Tableau ヘルプの「[抽出の更新](https://help.tableau.com/current/pro/desktop/ja-jp/extracting_refresh.htm)」を参照してください。
    - **更新の頻度:** 抽出更新を実行する頻度を設定します。実行する頻度を毎時、毎日、毎週、または毎月に設定できます。時間と曜日の間隔は、次に示すように、選択する繰り返し頻度によって異なります。
        
        - **毎時:** 利用可能な頻度は、特定の時間から特定の時間までの 1 時間ごとです。つまり、指定した時間範囲でタスクが 1 時間ごとに実行されます。
        - **毎日:** 利用可能な頻度は、2 時間、4 時間、6 時間、8 時間、12 時間ごと、または 1 日 1 回です。開始時刻と終了時刻に加えて、曜日を 1 つまたは複数選択することもできます。つまり、毎日 1 日 1 回、または特定の曜日に指定した時間間隔でタスクを実行できます。
        - **毎週:** 利用可能な頻度は、ある曜日の指定した時刻ごとです。つまり、週に 1 回、特定の曜日の特定の時刻にタスクを実行することができます。
        - **毎月:** これは 2 つの異なる方法で設定できます。
            
            1. 頻度間隔として **\[日\]** を選択すると、月の特定の日付を選択できます。たとえば、毎月 2 日、15 日、28 日の午後 2 時 45 分にタスクを実行するように選択できます。
            2. また、第 1～6 週目の特定の曜日の特定時刻を選択することもできます。たとえば、毎月第 2 水曜日の午後 2 時 45 分にタスクを実行するように設定できます。

## 既存のスケジュールの更新

既存のスケジュールに変更を加える場合、既存のスケジュールのリストから選択するのではなく、スケジュール内の定期的なタスクを直接変更できます。

## 更新の抽出の時間制限

長時間実行中の更新タスクがすべてのシステム リソースを使用して、サイトの他の抽出の更新を妨げることがないようにするため, Tableau Cloud 更新タスクに対しては 7200 秒 (120 分または 2 時間) のタイムアウト制限とも呼ばれる、時間制限があります。タイムアウト制限は、単一の抽出がキャンセルされるまでに更新を完了するべき最長許容時間です。タイムアウト制限は設定可能ではありません。

### タイムアウト制限を守る

タイムアウト制限に達することは一般的ではありませんが、抽出負荷の高い環境で作業している場合にタイムアウト制限に達しないように、抽出にいくつかの修正を行うことができます。

- [Tableau Cloud での更新のスケジュール](#hyper)
- [増分更新をセットアップする](#incremental)
- [抽出のサイズを小さくする](#size)
- [抽出の更新の代替方法を使用する](#altmethod)
- [別の時間に更新をスケジュールする](#difftime)

#### 増分更新をセットアップする

更新タスクを実行する都度の完全更新ではなく、抽出を増分更新することを考慮します。

既定では、抽出は完全に更新されるよう構成されています。完全更新はデータの完全なコピーを提供しますが、完了するのに長時間かかります。抽出の更新時間を短縮するには、抽出の増分更新のセットアップを検討してください。詳細については、Tableau ヘルプの「[抽出の増分更新を構成する](https://help.tableau.com/current/pro/desktop/ja-jp/extracting_refresh.htm#incremental)」を参照してください。

**注:** 増分更新をセットアップしてから抽出を Tableau Cloud にパブリッシュする必要があります。パブリッシュした後、\[抽出更新の作成\] ダイアログで \[増分更新\] オプションを選択できるようになります。

#### 抽出のサイズを小さくする

抽出のサイズを小さくすることで更新タスクを早期に完了することができます。

抽出のサイズを小さくするには 2 つの一般的な方法があります。使用していないフィールドをすべて非表示にする方法と、データ ソース フィルターを使用する方法です。

- **使用していないフィールドをすべて非表示:** データソースで非表示にしているフィールドは、抽出作成時に除外されます。抽出の作成時にフィールドを非表示にする方法については、Tableau ヘルプの「[抽出の作成](https://help.tableau.com/current/pro/desktop/ja-jp/extracting_data.htm#extract)」を参照してください。
- **データ ソース フィルターの追加:** データ ソース フィルターを追加すると、抽出の行数を減らすことができます。詳細については、Tableau ヘルプの[「データ ソースからデータをフィルターする」](https://help.tableau.com/current/pro/desktop/ja-jp/filtering_datasource.htm)を参照してください。

**注:** 使用していないフィールドをすべて非表示にするか、データ ソース フィルターを追加してから、抽出を Tableau Cloud にパブリッシュする必要があります。

#### 抽出の更新の代替方法を使用する

できれば、抽出を Tableau Cloud 以外で更新することを検討してください。

- **Tableau Desktop:** Tableau Desktop のパブリッシュされた抽出を手動で更新できます。詳細については、「[Tableau Desktop からパブリッシュされた抽出の更新](https://help.tableau.com/current/online/ja-jp/to_refresh_desktop.htm)」を参照してください。
- **Tableau Bridge:** データ ソースに応じて、Tableau Bridge を使用して抽出のパブリッシュをスケジュールにセットアップし更新できます。詳細については、「[Bridge を使用してデータを最新に保つ](https://help.tableau.com/current/online/ja-jp/qs_refresh_local_data.htm)」を参照してください。
- **Tableau データ抽出のコマンド ライン ユーティリティ (非推奨):** データ ソースによっては、Tableau Desktop に付属するコマンド ライン ユーティリティを使用して、プログラム的にパブリッシュされた抽出を更新することができます。詳細については、「[コマンド ラインからの抽出更新タスクの自動化](https://help.tableau.com/current/online/ja-jp/to_refresh_extract_commandline.htm)」を参照してください。
    
    **2022 年 10 月に非推奨:** このユーティリティは、それ以降のリリースでは使用できません。Tableau Cloud から直接アクセスできないデータ ソースまたは仮想接続データを更新するには、代わりに [Tableau Bridge](https://help.tableau.com/current/online/ja-jp/to_sync_schedule.htm) を使用します。スクリプトを使用して更新ジョブを開始するには、tabcmd [refreshextracts](https://help.tableau.com/current/server/ja-jp/tabcmd_cmd.htm#refreshextracts-workbookname-or-datasourcename) または REST API [抽出更新タスクの実行](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#run_extract_refresh_task)を使用します。

#### 別の時間に更新をスケジュールする

更新タスクの実行時間の変更を考慮します。詳細については、「[タスクの管理](https://help.tableau.com/current/online/ja-jp/task.htm)」を参照してください。

### 更新タスクがタイムアウト制限に達する時のエラー

更新タスクがタイムアウト制限に達すると、次のいずれかのエラーが表示される場合があります。ユーザーが抽出をパブリッシュした場合、または抽出の所有者である場合は、次のいずれかのエラーがメールで通知される場合があります。ユーザーがサイト管理者の場合、「[抽出でのバックグラウンド タスク](https://help.tableau.com/current/online/ja-jp/adminview_backgrnd.htm)」についての管理ビューに次のいずれかのエラーが表示される場合があります。

- _The query time resource limit (7200 seconds) was exceeded. (クエリ時間リソース制限 (7200 秒) を超えました。)_
- _com.tableau.nativeapi.dll.TableauCancelException: Operation cancelled. (com.tableau.nativeapi.dll.TableauCancelException: 操作がキャンセルされました。)_
- _The query time resource limit (8100 seconds) was exceeded. (クエリ時間リソース制限 (8100 秒) を超えました。)_

エラーを解決し、将来的なエラーを防ぐには、上記の「[タイムアウト制限を守る](#timeout_avoid)」を参照してください。
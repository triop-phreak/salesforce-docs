---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f1ed6959268326d428ace0d67e0bf867f5e3e198f2e5952fad1bdb0fe898f1b
title: tsm schedules
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/cli_schedules_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/cli_schedules_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 25d4a30e27c9b0a20e9ebe88eb8d64ab5c825fdde7a97d808b1a4de0128e917f
description: Reference for tsm schedules commands to manage scheduled tsm maintenance backup jobs.
---
[メイン コンテンツに進む](#main-content)

# tsm schedules

**注:**  これらのコマンドは、tsm maintenance backup コマンドを使用してスケジュールされたバックアップ ジョブにのみ適用されます。バックグラウンダーによって実行されるジョブ (抽出更新、フロー、サブスクリプションなど) には適用されません。

`tsm schedules` コマンドを使用して、スケジュールされたバックアップ ジョブを管理できます。スケジュールされたバックアップ ジョブを作成するには、`tsm maintenance backup` コマンドを使用します。詳細については、[tsm maintenance backup](https://help.tableau.com/current/server-linux/ja-jp/cli_maintenance_tsm.htm#tsm)を参照してください。スケジュールされたバックアップの管理の詳細については、[バックアップのスケジュール設定と管理](https://help.tableau.com/current/server-linux/ja-jp/db_backup.htm#ScheduleBackups)を参照してください。

- [tsm schedules delete](#sched_delete)
- [tsm schedules list](#sched_list)
- [tsm schedules resume](#sched_resume)
- [tsm schedules suspend](#sched_suspend)
- [tsm schedules update](#sched_update)

## tsm schedules delete

指定したスケジュールを削除します。

### シノプシス

`tsm schedules delete [-si <scheduleID> | -sn <scheduleName>] [global options]`

### オプション

\-si,--schedule-id <scheduleID>

\--schedule-name が使用されていない場合は必須。

削除するスケジュールの ID。

\-sn,--schedule-name <scheduleName>

\--schedule-id が使用されていない場合は必須。

削除するスケジュールの名前。

## tsm schedules list

サーバー上のスケジュールをリストします。

### シノプシス

`tsm schedules list [--next-run | --schedule-id <scheduleID> | --schedule-name <scheduleName>] [global options]`

### オプション

\-nr,--next-run

オプション。

スケジュールを "next run" の時間で昇順に並べ替えます。

\-si,--schedule-id <scheduleID>

オプション。

詳細をリストするスケジュールの ID。

\-sn,--schedule-name <scheduleName>

オプション。

スケジュールを名前でアルファベット順に並べ替えます。

## tsm schedules resume

指定した中断スケジュールを再開します。

### シノプシス

`tsm schedules resume [-si <scheduleID> | -sn <scheduleName>] [global options]`

### オプション

\-si,--schedule-id <scheduleID>

\--schedule-name が使用されていない場合は必須。

再開するスケジュールの ID。

\-sn,--schedule-name <scheduleName>

\--schedule-id が使用されていない場合は必須。

再開するスケジュールの名前。

## tsm schedules suspend

指定したスケジュールを中断します。

### シノプシス

`tsm schedules suspend [-si <scheduleID> | -sn <scheduleName>] [global options]`

### オプション

\-si,--schedule-id <scheduleID>

\--schedule-name が使用されていない場合は必須。

中断するスケジュールの ID。

\-sn,--schedule-name <scheduleName>

\--schedule-id が使用されていない場合は必須。

中断するスケジュールの名前。

## tsm schedules update

指定したスケジュールを更新します。

### シノプシス

`tsm schedules update[-si <scheduleID> -st <time_to_run> -sr <recurrence_frequency> -sd <day-or-days>] [global options]`

### オプション

\-si,--schedule-id <scheduleID>

必須。

更新するスケジュールの ID。

\-sr,--schedule-recurrence <frequency>

必須。

スケジュールの繰り返し頻度。有効なオプションは、"daily"、"weekly"、または "monthly" です。

\-st,--schedule-time <HH:MM>

必須。

スケジュールを実行する必要がある時刻 (24 時間形式: HH:MM)。

\-sd,--schedule-days <day\[,day\]>

オプション。

スケジュールを実行する日数週次スケジュールの場合は、1 ～ 7 (1 が月曜日、7 が日曜日) を使用します。月次スケジュールの場合は、1 ～ 31 を使用します。特定の月に日 (たとえば、2 月の 30 日) が存在しない場合は、その月の最後の有効な日が使用されます。複数の値はコンマで区切ります。

## グローバル オプション

\-h, --help

オプション。

コマンドのヘルプを表示します。

\-p, --password <password>

アクティブなセッションがない場合は、必要に応じて `-u` または `--username` と一緒に使用します。

`-u` または `--username` で指定されたユーザーのパスワードを指定します。

パスワードにスペースや特殊文字が含まれる場合、パスワードを引用符で囲みます。

`--password 'my password'`

\-s, --server https://<hostname>:8850

オプション。

Tableau Services Manager で指定したアドレスを使用します。URL は `https` で始まる必要があります。また、ポート 8850 を含めるとともに、IP アドレスではなくサーバー名を使用します。例: `https://<tsm_hostname>:8850`。サーバーが指定されていない場合は、仮に `https://<localhost | dnsname>:8850` とします。

\--trust-admin-controller-cert

オプション。

このフラグは、TSM コントローラーで自己署名証明書を信頼するために使用します。証明書の信頼および CLI 接続の詳細については、[TSM クライアントの接続](https://help.tableau.com/current/server-linux/ja-jp/tsm_overview.htm#Connecti)を参照してください。

\-u, --username <user>

アクティブなセッションがない場合は、必要に応じて `-p` または `--password` と一緒に使用します。

ユーザー アカウントを指定します。このオプションが含まれていない場合は、コマンドがサインインに使用した認証資格情報を使用して実行されています。
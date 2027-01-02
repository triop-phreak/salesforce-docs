---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2704296e383c540fbbde510af25bf4729a88b5daaa252d11b4a53f0476a2f84c
title: tsm 排程
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/cli_schedules_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/cli_schedules_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e7f9d477d6ddb22cd13204bc5d638011f2cb9d5ceb50ab6b76096ad64709705f
description: Reference for tsm schedules commands to manage scheduled tsm maintenance backup jobs.
---
[跳至主要內容](#main-content)

# tsm 排程

**附註：** 這些命令僅適用於使用 TSM 維護備份命令排程的備份作業。它們不適用於背景程式執行的作業（例如：資料擷取重新整理、流程、訂閱）。

可以使用 `tsm schedules` 命令來管理已排程的備份作業。若要建立已排程的備份作業，請使用 `tsm maintenance backup` 命令。有關詳細資訊，請參閱 [tsm maintenance backup](https://help.tableau.com/current/server-linux/zh-tw/cli_maintenance_tsm.htm#tsm)。有關管理已排程備份的詳情，請參閱[排程和管理備份](https://help.tableau.com/current/server-linux/zh-tw/db_backup.htm#ScheduleBackups)。

- [tsm schedules delete](#sched_delete)
- [tsm 排程清單](#sched_list)
- [tsm 排程恢復](#sched_resume)
- [tsm 排程暫停](#sched_suspend)
- [tsm 排程更新](#sched_update)

## tsm schedules delete

刪除指定的排程。

### 概要

`tsm schedules delete [-si <scheduleID> | -sn <scheduleName>] [global options]`

### 選項

\-si,--schedule-id <scheduleID>

若未使用 --schedule-name，則為必需。

要刪除的排程 ID。

\-sn,--schedule-name <scheduleName>

若未使用 --schedule-id，則為必需。

要刪除的排程名稱。

## tsm 排程清單

列出伺服器上的排程。

### 概要

`tsm schedules list [--next-run | --schedule-id <scheduleID> | --schedule-name <scheduleName>] [global options]`

### 選項

\-nr,--next-run

可選。

按「下次執行」時間（從最早到最晚）對排程進行排序。

\-si,--schedule-id <scheduleID>

可選。

要列出詳細資訊的排程 ID 。

\-sn,--schedule-name <scheduleName>

可選。

按名稱字母順序對排程進行排序。

## tsm 排程恢復

恢復指定的暫停排程。

### 概要

`tsm schedules resume [-si <scheduleID> | -sn <scheduleName>] [global options]`

### 選項

\-si,--schedule-id <scheduleID>

若未使用 --schedule-name，則為必需。

要恢復的排程 ID。

\-sn,--schedule-name <scheduleName>

若未使用 --schedule-id，則為必需。

要恢復的排程名稱。

## tsm 排程暫停

暫停指定的排程。

### 概要

`tsm schedules suspend [-si <scheduleID> | -sn <scheduleName>] [global options]`

### 選項

\-si,--schedule-id <scheduleID>

若未使用 --schedule-name，則為必需。

要暫停的排程 ID。

\-sn,--schedule-name <scheduleName>

若未使用 --schedule-id，則為必需。

要暫停的排程名稱。

## tsm 排程更新

更新指定的排程。

### 概要

`tsm schedules update[-si <scheduleID> -st <time_to_run> -sr <recurrence_frequency> -sd <day-or-days>] [global options]`

### 選項

\-si,--schedule-id <scheduleID>

必要。

要更新的排程 ID。

\-sr,--schedule-recurrence <frequency>

必要。

排程的重複頻率。有效選項為「每日」、「每週」或「每月」。

\-st,--schedule-time <HH:MM>

必要。

排程時間格式應為 24 小時制：HH:MM。

\-sd,--schedule-days <day\[,day\]>

可選。

執行排程的日期。對於每週排程，請使用 1-7，其中 1 表示週一，7 表示週日。對於每月排程，請使用 1-31。若特定月份沒有某日（例如，2 月份沒有 30 號），請使用該月的最後一個有效日期。請用逗號分隔多個數值。

## 全域選項

\-h, --help

可選。

顯示命令說明。

\-p, --password <password>

在會話不是活動狀態的情況下為必需，`-u` 或 `--username` 也為必需。

為在 `-u` 或 `--username` 中指定的使用者指定密碼。

如果密碼包括窗格或特殊字元，請將其括在引號中：

`--password 'my password'`

\-s, --server https://<hostname>:8850

可選。

對 Tableau 服務管理器使用指定的位址。URL 必須以 `https` 開頭（包括連接埠 8850），並使用伺服器名稱而不是 IP 位址。例如 `https://<tsm_hostname>:8850`。如果沒有指定伺服器，則假定為 `https://<localhost | dnsname>:8850`。

\--trust-admin-controller-cert

可選。

使用此旗標來信任 TSM 控制器上的自我簽署憑證。如需有關憑證信任和 CLI 連線的詳細資訊，請參閱[連接 TSM 用戶端](https://help.tableau.com/current/server-linux/zh-tw/tsm_overview.htm#Connecti)。

\-u, --username <user>

在會話不是活動狀態的情況下為必需，`-p` 或 `--password` 也為必需。

請指定使用者名稱。如果未包括此選項，則使用您登入所使用的認證執行該命令。
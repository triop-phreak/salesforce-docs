---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5db07baf10ed0c0a83d7e008b0d81c8eb7113635604427c0ed12fb4b2f9d1af
title: tsm schedules
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/cli_schedules_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/cli_schedules_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b13b1757d9b880afdb1aba31e8eefdbb881ad869e317a1b8a5b66affa3f73f8
description: Reference for tsm schedules commands to manage scheduled tsm maintenance backup jobs.
---
[跳转到主要内容](#main-content)

# tsm schedules

**注意：**这些命令仅适用于使用tsm maintenance backup 命令计划的备份作业。它们不适用于后台程序运行的作业（例如：数据提取刷新、流程、订阅）。

您可以使用 `tsm schedules` 命令管理计划的备份作业。若要创建计划的备份作业，请使用 `tsm maintenance backup` 命令。有关详细信息，请参见[tsm maintenance backup](https://help.tableau.com/current/server-linux/zh-cn/cli_maintenance_tsm.htm#tsm)。有关管理计划备份的更多详细信息，请参见[计划和管理备份](https://help.tableau.com/current/server-linux/zh-cn/db_backup.htm#ScheduleBackups)。

- [tsm schedules delete](#sched_delete)
- [tsm schedules list](#sched_list)
- [tsm schedules resume](#sched_resume)
- [tsm schedules suspend](#sched_suspend)
- [tsm schedules update](#sched_update)

## tsm schedules delete

删除指定的计划。

### 概要

`tsm schedules delete [-si <scheduleID> | -sn <scheduleName>] [global options]`

### 选项

\-si,--schedule-id <scheduleID>

如果未使用 --schedule-name，则为必需。

要删除的计划的 ID。

\-sn,--schedule-name <scheduleName>

如果未使用 --schedule-id，则为必需。

要删除的计划的名称。

## tsm schedules list

列出服务器上的计划。

### 概要

`tsm schedules list [--next-run | --schedule-id <scheduleID> | --schedule-name <scheduleName>] [global options]`

### 选项

\-nr,--next-run

可选。

按“下次运行”时间（最早到最晚）对计划进行排序。

\-si,--schedule-id <scheduleID>

可选。

要列出其详细信息的计划的 ID。

\-sn,--schedule-name <scheduleName>

可选。

依据计划名称按字母顺序对计划进行排序。

## tsm schedules resume

恢复挂起的指定计划。

### 概要

`tsm schedules resume [-si <scheduleID> | -sn <scheduleName>] [global options]`

### 选项

\-si,--schedule-id <scheduleID>

如果未使用 --schedule-name，则为必需。

要恢复的计划的 ID。

\-sn,--schedule-name <scheduleName>

如果未使用 --schedule-id，则为必需。

要恢复的计划的名称。

## tsm schedules suspend

挂起指定的计划。

### 概要

`tsm schedules suspend [-si <scheduleID> | -sn <scheduleName>] [global options]`

### 选项

\-si,--schedule-id <scheduleID>

如果未使用 --schedule-name，则为必需。

要挂起的计划的 ID。

\-sn,--schedule-name <scheduleName>

如果未使用 --schedule-id，则为必需。

要挂起的计划的名称。

## tsm schedules update

更新指定的计划。

### 概要

`tsm schedules update[-si <scheduleID> -st <time_to_run> -sr <recurrence_frequency> -sd <day-or-days>] [global options]`

### 选项

\-si,--schedule-id <scheduleID>

必需。

要更新的计划的 ID。

\-sr,--schedule-recurrence <frequency>

必需。

计划的重复频率。有效选项为“daily”、“weekly”或“monthly”。

\-st,--schedule-time <HH:MM>

必需。

计划应运行的时间，采用 24 小时格式：HH:MM。

\-sd,--schedule-days <day\[,day\]>

可选。

运行计划的天数。对于每周计划，使用 1-7，其中 1 为星期一，7 为星期日。对于每月计划，请使用 1-31。如果某一天对于特定月份不存在（例如 2 月的 30 日），则使用该月的最后一个有效日。用逗号分隔多个值。

## 全局选项

\-h, --help

可选。

显示命令帮助。

\-p, --password <password>

在会话不是活动状态的情况下为必需，`-u` 或 `--username` 也为必需。

为在 `-u` 或 `--username` 中指定的用户指定密码。

如果密码包括空格或特殊字符，请将其括在引号中：

`--password 'my password'`

\-s, --server https://<hostname>:8850

可选。

对 Tableau 服务管理器使用指定的地址。URL 必须以 `https` 开头，包括端口 8850，并使用服务器名称（而不是 IP 地址）。例如，`https://<tsm_hostname>:8850`。如果没有指定服务器，则假定为 `https://<localhost | dnsname>:8850`。

\--trust-admin-controller-cert

可选。

使用此标志来信任 TSM 控制器上的自签名证书。有关证书信任和 CLI 连接的详细信息，请参见 [连接 TSM 客户端](https://help.tableau.com/current/server-linux/zh-cn/tsm_overview.htm#Connecti)。

\-u, --username <user>

在会话不是活动状态的情况下为必需，`-p` 或 `--password` 也为必需。

指定用户帐户。如果未包括此选项，则使用您登录所使用的凭据运行该命令。
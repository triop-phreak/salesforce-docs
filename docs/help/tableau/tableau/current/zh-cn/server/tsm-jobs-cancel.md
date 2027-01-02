---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7fad7ae2543e512f5d20850e3a99521ae9bdd08783a207c5fcef92672c9b3ff9
title: 取消 TSM 作业
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/tsm-jobs-cancel.md
canonical_url: https://help.tableau.com/current/server/zh-cn/tsm-jobs-cancel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c1d55537771f16f764237c3b9fda07865b82b07acde07cf13404e334a12f2d1
description: Cancel TSM jobs using the web interface or CLI.
---
[跳转到主要内容](#main-content)

# 取消 TSM 作业

TSM 作业可通过 TSM Web 界面或 TSM CLI 取消。有许多 TSM 作业，但只有某些作业可以在进行过程中取消。可以使用 TSM CLI 取消尚未启动的任何作业。

**TSM Web 界面**：对于可在运行时取消的作业，“作业”对话框中提供了“取消”选项，如下所示：

![取消正在运行的作业确认窗口。](/tableau/current/zh-cn/server/zh-cn/Img/tsm-job--confirm-cancel.png)

**TSM CLI：**若要使用 TSM CLI 取消作业，请参见[tsm jobs](https://help.tableau.com/current/server/zh-cn/cli_jobs_tsm.htm)。

若要查看有关 TSM 作业的总体详细信息，请参见[Tableau 服务管理器作业](https://help.tableau.com/current/server/zh-cn/tsm-jobs.htm)。

## 取消正在进行进行的作业

只有某些作业可在已经运行时取消：清理、停用文件存储、生成备份、重启服务器、启动服务器。取消行为可能因作业和取消作业时的作业的状态而异。下面将对此进行详细解释：

- **清理：**如果取消清理作业，它将停止为执行清理而启动的任何服务。根据取消时间，某些文件可能会被删除，而有些文件可能未被删除而导致部分清理的情况。
- **停用文件存储：**如果取消此作业，它会将 Tableau Server 文件存储拓扑恢复为启动停用过程之前的状态。
- **生成备份：**如果取消此作业，则会停止用于备份的任何服务，Tableau Server 将尝试删除它在备份过程中创建的任何文件。
- **重新启动服务器：**
    - 在 Tableau Server 进程正在停止时取消作业：将取消作业，但服务将尝试进入停止状态。
    - 在 Tableau Server 进程重新启动时取消作业：将取消作业，但服务将尝试重新启动。
- **启动服务器**：将取消作业，但进程仍将尝试启动。
- **停止服务器**：将取消作业，但服务将尝试停止。

以下是您可能想要取消作业的一些主要原因：

1. 由于 tsm 作业一次只能运行一个，因此，如果需要改为运行另一个作业，则可能需要取消当前作业。
2. 如果正在运行的作业包含您不打算对 Tableau 服务器所做的更改。
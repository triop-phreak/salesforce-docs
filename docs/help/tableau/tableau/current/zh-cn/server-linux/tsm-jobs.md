---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cafd94ee92a6c7be658e11fd821778e35c13f142aff24c160bbabcfbe5f75376
title: Tableau 服务管理器作业
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/tsm-jobs.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/tsm-jobs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f15413c5f1206249659940e0b22cf02ae0e5e0368c361710130be6776e239c87
description: Understand TSM jobs that configure and maintain Tableau Server.
---
[跳转到主要内容](#main-content)

# Tableau 服务管理器作业

TSM 作业是可帮助配置和维护 Tableau Server 的管理任务。这些作业由 Tableau 服务管理器运行。

以下是一些关键的 TSM 作业：

- **清理**：此作业是在向 Tableau Server 发出清理命令时创建的。清理命令将删除旧日志文件和临时文件。有关 TSM CLI 清理命令的详细信息，请参见[tsm maintenance](https://help.tableau.com/current/server-linux/zh-cn/cli_maintenance_tsm.htm#tsm-maintenance-cleanup)。
- **部署**：创建此作业是为了应用您对 Tableau Server 进行的任何配置更新。可通过 TSM Web 界面或 TSM CLI 启动此作业。有关该 TSM CLI 命令的详细信息，请参见[tsm pending-changes](https://help.tableau.com/current/server-linux/zh-cn/cli_pending-changes.htm)。下面是配置更新的几个示例：启用 SSL、启用用户运行身份，以及服务器拓扑更改。
    
    根据进行拓扑更改的多少以及复杂性，此作业可能需要比上次成功运行的时间更长的时间。举例来说，如果以前的更改是热拓扑更改，而当前更改不是，则当前作业可能需要比上一个作业更长的时间才能完成。
- **生成备份**：此作业是向 Tableau Server 发出备份命令时创建的。备份命令创建 Tableau 数据的备份文件（文件存储和存储库中的数据）。有关 TSM CLI 备份命令的详细信息，请参见[tsm maintenance backup](https://help.tableau.com/current/server-linux/zh-cn/cli_maintenance_tsm.htm#tsm)。
    
    备份作业完成的时间取决于需要备份的数据量。如果要备份的数据量比上次运行此作业时有所增加，则作业完成的时间将比上一次长。
- **初始化 Tableau Server**：在安装过程中，此作业将启动以初始化 Tableau Server。有关该 TSM CLI 命令的详细信息，请参见[tsm initialize](https://help.tableau.com/current/server-linux/zh-cn/cli_initialize_tsm.htm)。
- **还原**：此作业是在向 bleau Server 发出还原命令时创建的。还原命令用于还原 Tableau Server 数据备份文件。有关 TSM CLI 还原命令的详细信息，请参见[tsm maintenance](https://help.tableau.com/current/server-linux/zh-cn/cli_maintenance_tsm.htm#tsm-maintenance-restore)。还原作业完成的时间取决于备份文件的大小。如果备份文件比以前的备份文件大，则还原作业将需要更多时间才能完成。
- **启动服务器**：创建此作业是为了启动所有已停止的 Tableau Server 进程。可通过 TSM Web 界面或 TSM CLI 启动此作业。有关该 TSM CLI 命令的详细信息，请参见[tsm start](https://help.tableau.com/current/server-linux/zh-cn/cli_start_tsm.htm)。
- **停止服务器**：创建此作业是为了停止所有正在运行的 Tableau Server 进程。可通过 TSM Web 界面或 TSM CLI 启动此作业。有关该 TSM CLI 命令的详细信息，请参见[tsm stop](https://help.tableau.com/current/server-linux/zh-cn/cli_stop_tsm.htm)。

## 取消 tsm 作业

您可以通过 TSM Web 界面或使用 TSM CLI 来取消作业。有关详细信息，请参见[取消 TSM 作业](https://help.tableau.com/current/server-linux/zh-cn/tsm-jobs-cancel.htm)。

## 此部分中的其他文章
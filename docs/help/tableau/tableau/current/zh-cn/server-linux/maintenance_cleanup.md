---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 87c50d7456eb50ea951e59a4fbc84263070e6b0963dc61b0172e99b1d2285785
title: 移除不需要的文件
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/maintenance_cleanup.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/maintenance_cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e17d8f6f81209966e9bf3ff497aa83a32e3441af0d6cd0b9e16322a486437cc
description: Monitor disk space and remove unneeded files on Tableau Server.
---
[跳转到主要内容](#main-content)

# 移除不需要的文件

作为最佳做法，您应该定期监视您服务器上的磁盘空间使用情况。如果 Tableau Server 计算机磁盘空间不足，其影响可能很大，包括最终导致故障。如果您确定空间在变少，则可以将要保存任何内容存档，并清除不需要的文件，从而为 Tableau 释放空间。

## 监视磁盘空间使用情况

您可以执行以下几项操作来监视磁盘空间使用情况：

- 通知：您可以将 Tableau Server 配置为在磁盘空间达到预定级别时发送通知。有关详细信息，请参见[配置服务器事件通知](https://help.tableau.com/current/server-linux/zh-cn/email.htm)。
- 管理视图：您可以使用预先构建的管理视图来帮助监视磁盘空间使用情况。有关详细信息，请参见[服务器磁盘空间](https://help.tableau.com/current/server-linux/zh-cn/adminview_space_all_nodes.htm)。

## 降低磁盘空间使用率

为了腾出更多可用磁盘空间，您可以采取以下步骤：

- 对日志文件进行存档：Tableau Server 在运行时会生成日志文件。这些日志文件在排查问题时以及与 Tableau 支持人员配合工作时非常有用，但您无需无限期地保留这些文件。为了在不丢失日志的情况下节省磁盘空间，可以使用 `tsm maintenance ziplogs` 命令将其存档，然后将 ziplogs 存档复制到不属于 Tableau 安装的计算机，以便安全保存。有关详细信息，请参见[日志文件快照（将日志存档）](https://help.tableau.com/current/server-linux/zh-cn/logs_archive.htm)。
- 清理不需要的文件：将要保存的任何日志存档后，使用 `tsm maintenance cleanup` 命令从 Tableau Server 存储库中内的 `http_requests` 表中删除早于 7 天的日志文件、临时文件，并根据需要移除行。您应定期运行清理命令。有关会移除哪些文件的详细信息，请参见[tsm maintenance cleanup](https://help.tableau.com/current/server-linux/zh-cn/cli_maintenance_tsm.htm#cleanup)。
- 移除其他文件：随着时间的推移，Tableau Server 可能会生成不需要保留的文件。除了上述文件外，请注意像以前版本中的旧备份这样的文件。Tableau Server 备份文件的扩展名为 `.tsbak`。我们强烈建议定期备份 Tableau，并将备份文件保存到不属于 Tableau Server 安装一部分的计算机以进行安全保存，但一旦将文件保存在其他位置，就可以将其从 Tableau 计算机中删除。有关备份文件的详细信息（包括如何创建这些文件以及保存位置），请参见[备份 Tableau Server 数据](https://help.tableau.com/current/server-linux/zh-cn/db_backup.htm)。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4a3617cac5eab14368739fd80187c92e42233d2af37454850141ddc2bc79d067
title: Tableau 服务管理器 (TSM) 备份疑难解答
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/trouble_backup_timeout.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/trouble_backup_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf7a885ce8749b5ad28c81e935bf3b6ddcf59dbd840b5f0e241508d67b2b6400
description: Troubleshoot TSM backup failures on Tableau Server.
---
[跳转到主要内容](#main-content)

# Tableau 服务管理器 (TSM) 备份疑难解答

## 备份由于服务未启动而未能启动

当您备份 Tableau Server 时，首先执行的步骤之一是确认关键服务正在运行，并且这些服务未运行的情况下将其启动。如果无法启动这些服务：

- 活动存储库
- 文件存储
- 群集控制器

备份 Tableau Server 的任何尝试都将失败，并出现以下错误之一：

An error occurred starting one or more of the following services: Active Repository, File Store, Cluster Controller.

One or more of the following services did not start in a timely fashion: Active Repository, File Store, Cluster Controller.

若要成功备份 Tableau Server，请确保这些进程可以启动。
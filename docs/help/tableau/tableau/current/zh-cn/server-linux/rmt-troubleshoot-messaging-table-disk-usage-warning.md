---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b61434b29bf72ea924ff8f8ca71f80f5264388721a65ea2cb93ab150373b891e
title: 排查消息传递表磁盘使用情况警告问题
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/rmt-troubleshoot-messaging-table-disk-usage-warning.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/rmt-troubleshoot-messaging-table-disk-usage-warning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c58da9996f3926d68e6b9bae87ea218c451e696fb667fdeac4015046b6597d7a
description: Resolve RMT messaging table disk usage warnings.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 排查消息传递表磁盘使用情况警告问题

在极少数情况下，运行 `rmtadmin status` 命令后，您可能会在命令行中看到磁盘空间使用情况警告：

Internal RMT messaging tables total disk usage is now: <nn.nn> KB.

当磁盘空间达到或超过 4 GB 的警告阈值时，会显示一条消息。

数据库通常会自动清理不必要的表，但如果显示此警告，请按照以下步骤手动清理表：

1. 停止 RMT Server：
    
    rmtadmin stop
2. 启动数据库服务：
    
    rmtadmin start --db
3. 清理不必要的表：
    
    rmtadmin query "DROP SCHEMA hangfire CASCADE;" --outfile=drop\_hangfire\_schema\_output.zip --commit
4. 启动 RMT Server：
    
    rmtadmin start

## 谁可以执行此操作

您需要是 Resource Monitoring Tool 管理员才能运行必要的命令。
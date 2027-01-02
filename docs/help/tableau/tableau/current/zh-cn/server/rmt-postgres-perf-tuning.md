---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e3159432ee4fca3944500219bb127e6944e60ef82ad1ce87557c02d336c38d74
title: 对 RMT Server 的硬件更改 - 调整 PostgreSQL 数据库
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/current/server/zh-cn/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a7259062e5dc636dbbf49498d851937983d4bca2a2f549e35efc4496a62e92a7
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 对 RMT Server 的硬件更改 - 调整 PostgreSQL 数据库

有时，您可能需要升级或更改安装了 RMT Server 的计算机上的硬件。每当对硬件进行任何更改，特别是对内存和 CPU 进行更改时，最好调整随 RMT Server 一起安装的基础 PostgreSQL 数据库。

安装 RMT Server 时，安装程序将配置 PostgreSQL 数据库以优化计算机上可用硬件的使用。示例优化包括管理缓冲区和缓存大小。更改计算机上的硬件时，可能会影响性能。

使用以下步骤确保更新配置以反映硬件更改：

1. 打开 PowerShell 命令提示符。以管理员身份运行。
2. 导航到 Tableau Resource Monitoring Tool 下的 prerequisites 目录。默认情况下，该目录位于：_C:\\Program Files\\Tableau Resource Monitoring Tool\\prerequisites_。
    
    `cd C:\Program Files\Tableau Resource Monitoring Tool\master\`
3. 运行以下命令：
    
    `.\tunePostgres.psl`
    
    您应该会看到一条消息，指明配置文件已更新。它还会指出，需要重新启动 PostgreSQL 服务才能使更改生效。配置文件的更新不需要服务器停机。
4. 重新启动 PostgreSQL 数据库。可以在下班时间不使用 Resource Monitoring Tool 时执行此操作。
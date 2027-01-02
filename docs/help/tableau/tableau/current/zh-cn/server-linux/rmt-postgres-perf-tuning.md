---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2abd985211a0db83a1dae7119abd8545bbcf446cdd67ce35037d4215cc53ca0
title: 对 RMT Server 的硬件更改 - 调整 PostgreSQL 数据库
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f7c9cb2e0ac1ccc6766281e4a0f560447008389835fd02bbd4a71ebb498711e3
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 对 RMT Server 的硬件更改 - 调整 PostgreSQL 数据库

有时，您可能需要升级或更改安装了 RMT Server 的计算机上的硬件。每当对硬件进行任何更改，特别是对内存和 CPU 进行更改时，最好调整随 RMT Server 一起安装的基础 PostgreSQL 数据库。

安装 RMT Server 时，安装程序将配置 PostgreSQL 数据库以优化计算机上可用硬件的使用。示例优化包括管理缓冲区和缓存大小。更改计算机上的硬件时，可能会影响性能。

使用以下步骤确保更新配置以反映硬件更改：

1. 以具有完全 sudo 访问权限的用户身份连接到 RMT Server。
2. 导航到“主”目录并运行以下命令：
    
    `sudo /opt/tableau/tabrmt/master/tabrmt-master optimize`
    
    您应该会看到一条消息，指明配置文件已更新。它还会指出，需要重新启动 PostgreSQL 服务才能使更改生效。配置文件的更新不需要服务器停机。
3. 重新启动 PostgreSQL 数据库。可以在下班时间不使用 Resource Monitoring Tool 时执行此操作。
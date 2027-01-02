---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ad94efee0c079517766f2ce9ed4f2080c971d1c57fc8de81f5d37dd8a3d9384
title: 数据库维护
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/blueprint/bp_database_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/zh-cn/bp_database_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 75797102bdcceb42690c7f11d60b26256fd7ffacc5a3ef6580deae313ddb93c9
description: Blueprint guidance on Tableau Server database maintenance to free disk space by clearing old files.
---
[跳转到主要内容](#main-content)

# 数据库维护

> [!TIP]
> 
> 此内容是T ableau Blueprint 的一部分，这是一个成熟度框架，允许您放大并改进组织使用数据来推动影响的方式。若要开始您的旅程，请参加我们的[评估](https://www.tableau.com/zh-cn/learn/webinars/tableaus-blueprint-self-assessment)。

注：此主题仅适用于 Tableau Server。

数据库维护过程会从 http\_requests 表中删除旧文件（包括日志文件、临时文件和行），从而释放 Tableau Server 部署实例占用的一部分空间，使这些空间重新变为可用。如果您是在分布式部署环境中运行 Tableau Server，请在运行 TSM 控制器进程的节点上运行 [tsm maintenance cleanup 命令](https://help.tableau.com/current/server/zh-cn/cli_maintenance_tsm.htm#tsm-maintenance-cleanup)。默认情况下，控制器位于群集中的初始节点上 ([Windows](https://help.tableau.com/current/server/zh-cn/cli_maintenance_tsm.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-cn/cli_maintenance_tsm.htm))。

注：如果需要 http\_requests 中的历史数据来进行审计分析，请在执行清理命令之前将数据从 http\_requests 表 ETL（提取、转换、载入）到另一个数据库。如果清理命令包含在备份脚本中，http\_requests 表中的数据将被截断。
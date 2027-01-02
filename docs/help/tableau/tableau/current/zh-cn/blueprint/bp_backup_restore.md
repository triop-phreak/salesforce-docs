---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04594181a343b70735eafc17e21d819d8cca76bf0b2cd0d720e2f18044ec143f
title: 备份和还原
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/blueprint/bp_backup_restore.md
canonical_url: https://help.tableau.com/current/blueprint/zh-cn/bp_backup_restore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 00e7115e075bc4699d0e495468e10e4b579927d859c9f889a8c41491e36193e1
description: Blueprint guidance on performing daily Tableau Server backups to ensure reliable recovery.
---
[跳转到主要内容](#main-content)

# 备份和还原

> [!TIP]
> 
> 此内容是T ableau Blueprint 的一部分，这是一个成熟度框架，允许您放大并改进组织使用数据来推动影响的方式。若要开始您的旅程，请参加我们的[评估](https://www.tableau.com/zh-cn/learn/webinars/tableaus-blueprint-self-assessment)。

注：此主题仅适用于 Tableau Server。

Tableau Server 管理员应该为 Tableau Server 及其数据进行每日备份。这些步骤有助于将 Tableau Server 在运行过程中丢失的数据降至最低。您将使用 Tableau 服务管理器 (TSM) 命令行工具备份和还原 Tableau 数据，包括 Tableau Server 自己的 PostgreSQL 数据库，该数据库存储工作簿和用户元数据、数据提取文件、Server 配置数据和日志文件 ([Windows](https://help.tableau.com/current/server/zh-cn/db.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-cn/db.htm))。自 2018.2 版本起，Windows 和 Linux 版本的 Tableau Server 都使用 TSM。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1479e2c5dd2bb20c0b15ad3af5a1dfa3f552e2578b356dc37d2675a5703f98dc
title: 模拟的工作原理
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/impers_how.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/impers_how.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9bc2c9acb5a39151c89924a4425bdf83f7f92d5576c8062e422bf6376b0aaf06
description: Understand how SQL Server database user impersonation works in Tableau Server.
---
[跳转到主要内容](#main-content)

# 模拟的工作原理

下图说明了数据库用户模拟的工作原理：

![说明 Tableau Server 和 SQL Server 如何交互以模拟工作簿查看者的图表。](/tableau/current/zh-cn/server-linux/zh-cn/Img/impersonate.png)

在上图中，Jane Smith (MyCo\\jsmith) 是一名西海岸地区销售代表，Henry Wilson (MyCo\\hwilson) 是东部地区销售代表。在 SQL Server 数据库中，Jane 的帐户 MyCo\\jsmith 的帐户权限仅允许她访问西海岸地区的数据。Henry 的帐户 MyCo\\hwilson 只能访问东海岸地区的数据。

已创建了一个显示全国数据的视图。该视图具有 SQL Server 数据库实时连接。这两个用户都登录到 Tableau Server 中并单击该视图。Tableau Server 使用一个对于每个用户的数据库帐户都具有 IMPERSONATE 权限的数据库帐户连接到 SQL Server。此帐户代表每个用户的数据库帐户进行操作。

当该视图显示时，它受每个用户的各数据库权限的限制：Jane 只能查看西海岸地区的销售数据，Henry 只能查看东海岸地区的销售数据。

**注意：**Tableau Bridge 不支持使用初始 SQL 进行 SQL 模拟。
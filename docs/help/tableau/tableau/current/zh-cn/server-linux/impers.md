---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 378bf8ce6d76c4ed95bfbb2975257189f58dafd5d3eda690cd04f93fb1b433fd
title: SQL Server 模拟
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/impers.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/impers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a57496dbc0fe1a29108c7c91ca70ebc05cc5b846d9bef36ea7b6b6d474fd8a75
description: Understand SQL Server impersonation, letting Tableau query on behalf of database users.
---
[跳转到主要内容](#main-content)

# SQL Server 模拟

Tableau Server 的上下文中的模拟意味着允许一个用户帐户代表另一个用户帐户进行操作。您可以对 Tableau 和 Microsoft SQL Server 进行配置以执行数据库用户模拟，这样 Tableau Server 所用的 SQL Server 数据库帐户代表同时也是 Tableau 用户的 SQL Server 数据库用户进行查询。

此功能的主要优点是，它允许管理员在一个位置，即在管理员数据库中实现和控制其数据安全策略。当 Tableau 用户通过 SQL Server 数据库实时连接访问某一视图时，该视图仅显示该用户的数据库权限允许其查看的内容。另外一个优点是，在打开视图时，用户不必响应数据库登录提示。另外，工作簿发布者也不必依赖于用户特定筛选器来限制视图中显示的内容。

## 此部分中的其他文章
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7fd1e11a0b08a4e89d639ead39bfad637ff3428ef9227a4ddf7253d5a99647fe
title: 在阿里云上安装 Tableau Server
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/ts_alibaba_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/ts_alibaba_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bdd4d67fbdf7b256f5280e36a89d3d75741641b35a07dac05899d449db970a97
description: 继续支持公有云部署，但不再更新第三方公有云部署的内容。
---
[跳转到主要内容](#main-content)

# 在阿里云上安装 Tableau Server

## 这是存档内容

继续支持公有云部署，但不再更新第三方公有云部署的内容。

有关最新的 Tableau Server 部署内容，请参见 Tableau Server 帮助的[](https://help.tableau.com/current/server-linux/zh-cn/install.htm)部分。

对于那些有权访问的客户，我们建议使用 Tableau Cloud。有关更多详细信息，请参见：

- [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)
- [适用于管理员的 Tableau Cloud 试用版](https://help.tableau.com/current/server-linux/zh-cn/install.htm)
- [Tableau Cloud：管理员入门](https://www.tableau.com/zh-cn/learn/get-started/online-admin)

## 简介

在阿里云弹性计算服务 (ECS) 实例上安装 Tableau Server 时，您仍然拥有本地环境中 Tableau Server 的高级功能。如果您想要灵活地纵向和横向扩展，而不必购买和维护昂贵的服务器集群，则在 ECS 实例上运行 Tableau Server 是绝佳之选。例如，您可以将 Tableau Server 配置为具备高可用性，并与许多组织所依赖的全部常用企业应用程序（例如，Active Directory）集成。

期望使用 Windows 版 Tableau Server？请参见[在阿里云上安装 Tableau Server](https://help.tableau.com/current/server/zh-cn/ts_alibaba_welcome.htm "在新浏览器选项卡中打开主题")。

您可以使用在以下阿里数据库中存储用于 Tableau Server 的数据。

- [Apsara DB RDS for Microsoft SQL Server](https://www.alibabacloud.com/product/apsaradb-for-rds-sql-server)：一个承载 Microsoft SQL Server 服务的按需数据库。
- [Apsara DB RDS for MySQL](https://www.alibabacloud.com/product/apsaradb-for-rds-mysql)：一个承载 MySQL 服务的按需数据库。
- [Apsara DB RDS for PostgreSQL](https://www.alibabacloud.com/product/apsaradb-for-rds-postgresql)：一个承载 PostgreSQL 服务的按需数据库。

可以使用以下本机数据[连接器](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#exampleconnections_overview.htm)连接到阿里云中的数据：

- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/zh-cn/examples_sqlserver.htm)：连接到 Microsoft SQL Server 数据库。
- [MySQL](https://help.tableau.com/current/pro/desktop/zh-cn/examples_mysql.htm)：连接到 MySQL 数据库。
- [PostgreSQL](https://help.tableau.com/current/pro/desktop/zh-cn/examples_postgresql.htm)：连接到 PostgreSQL 数据库。
- [其他数据库 (JDBC)](https://help.tableau.com/current/pro/desktop/zh-cn/examples_otherdatabases_jdbc.htm)：使用 Java 数据库连接 (JDBC) 标准连接到数据库。
- [其他数据库 (ODJDBC)](https://help.tableau.com/current/pro/desktop/zh-cn/examples_otherdatabases.htm)：使用开放数据库连接 (ODBC) 标准连接到数据库。

## 此部分中的其他文章
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6757027531c95bfa09fee056fbcc80f09c82f2de0a3a0d7837cdf71c26004a56
title: 使用 Tableau 数据源文件浏览监视数据
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/rmt-tds-files.md
canonical_url: https://help.tableau.com/current/server/zh-cn/rmt-tds-files.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be698b278eb771a6d4692bbc9d7bdd1658d14a36c5f1e4ba0dc2e0c2a57e3f51
description: Explore Resource Monitoring Tool monitoring data using Tableau data source files.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 使用 Tableau 数据源文件浏览监视数据

Tableau Resource Monitoring Tool 包括内置的图表，您可以使用这些图表来监视和分析 Tableau Server 运行状况和性能。可以采用 Tableau 数据源 (.tds) 文件形式下载 Tableau Resource Monitoring Tool 利用的数据，以便在 Tableau Desktop 中进行探索。可以使用 Resource Monitoring Tool Web 界面，通过“**Admin**”菜单下载 .tds 文件。这种方法适用于本地和外部存储库配置。

![Tableau Server 上的管理下拉菜单。](/tableau/current/zh-cn/server/zh-cn/Img/rmt-tds-menu.png)

下面列出了您可以下载的 Tableau 数据源 (.tds) 文件：

- **后台任务**：包括有关计划的后台程序任务（比如数据提取刷新、订阅和流程）的信息。
- **数据查询**：有关 Tableau Server 执行的所有查询的信息。
- **网关请求**：由 Tableau Server 处理的 HTTP 请求，包括 VizQL Server 会话详细信息。
- **事件：**由 Resource Monitoring Tool 记录的事件。
- **服务器性能**：由 Resource Monitoring Tool 收集的 Tableau Server 硬件和进程信息。
- **Tableau 实体**：由 Resource Monitoring Tool 收集的 Tableau Server 站点、项目、工作簿和视图相关信息。

## 要求

- 使用的加密为 SCRAM-SHA-256，Tableau Desktop 2020.4 及更高版本支持该加密。

## 启用对 Resource Monitoring Tool PostgreSQL 数据库的访问

Tableau 数据源 (.tds) 文件包含与 Resource Monitoring ToolPostgreSQL 数据库的连接。您需要为 `readonly` 用户启用 Resource Monitoring Tool PostgreSQL 数据库访问权限，然后才能连接到下载的 .tds 文件。一旦 `readonly` 用户具有访问权限，您就可以使用 `readonly` 用户名和密码，在 Tableau Desktop 中通过 .tds 文件连接到 Resource Monitoring Tool PostgresSQL 数据库。

### Resource Monitoring Tool 版本 2022.3 及更高版本：

#### 带有本地存储库的 Resource Monitoring Tool：

1. 在 RMT Server 计算机上，为 `readonly` 用户启用对 Resource Monitoring Tool PosgreSQL 数据库的访问权限：
    
    `rmtadmin data-access ReadOnly`
2. 重新启动 Resource Monitoring Tool PostgreSQL 数据库以使配置更改生效：
    
    `rmtadmin restart --db`
3. 检索 `readonly` 用户的密码：
    
    `rmtadmin get db.readOnlyPassword`

#### 带有外部存储库的 Resource Monitoring Tool：

您必须配置 RDS 实例以允许通过 Tableau Desktop 访问。检索 Resource Monitoring Tool PostgreSQL 数据库的用户名和密码，并使用它来下载 .tds 文件。有关详细信息，请参见 [AWS 站点上的文档](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ConnectToPostgreSQLInstance.html)。

### Resource Monitoring Tool 版本 2022.2 及更低版本：

1. 在文本编辑器中打开 `postgresql.conf` 文件。默认情况下，该文件位于：`C:\Program Files\Tableau\Tableau Resource Monitoring Tool\data\postgresql<version>`
2. 将 `Listen_addresses = 'localhost'` 更新为 `Listen_addresses = '*'`。
    
    **注意：**您必须从这一行中移除“`#`”。
3. 在文本编辑器中打开 `pg_hba.conf` 文件。此文件也位于 `postresql.conf` 文件所在的相同目录中。默认情况下该文件位于：`C:\Program Files\Tableau\Tableau Resource Monitoring Tool\data\postgresql<version>`
4. 将以下内容添加到 `pg_hba.conf` 文件的末尾，然后保存文件：
    
    `host all all 0.0.0.0/0 scram-sha-256`
    
    `host all all ::/0 scram-sha-256`
5. 重新启动 Resource Monitoring Tool PostgreSQL 数据库以使配置更改生效：
    
    `rmtadmin restart --db`
6. 检索 `readonly` 用户的密码：
    
    `rmtadmin get db.readOnlyPassword`

## 从 Tableau Desktop 连接到 RMT .tds 文件

为 `readonly` 用户启用对 Resource Monitoring Tool PostgreSQL 数据库的访问权限后，您就可以从 Tableau Desktop 连接到下载的 .tds 文件。

1. 在 Tableau Desktop 中，转到**“文件”>“打开”**，并从 Resource Monitoring Tool Web 界面中选择下载的 .tds 文件。
    
    **注意**：您可能需要安装 PostgreSQL 数据库驱动程序。可从 [www.tableau.com/zh-cn/support/drivers](http://www.tableau.com/zh-cn/support/drivers) 下载驱动程序。
    
    如果打开 .tds 文件后 Tableau Desktop 没有自动连接到 Resource Monitoring Tool Postgres 数据库，您可能需要将 `readonly` 用户名和密码手动输入 Tableau Desktop 的编辑连接窗口。

## 谁可以执行此操作

具有**下载 TDS 文件**服务器角色的Resource Monitoring Tool管理员或Resource Monitoring Tool用户。
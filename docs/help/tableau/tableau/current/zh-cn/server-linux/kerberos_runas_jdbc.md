---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 279e84d9e7dd6beb83e95be170ab2908f64bb5e565103bebab60de7f133595d8
title: 为 JDBC 连接器启用 Kerberos 运行身份验证
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/kerberos_runas_jdbc.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/kerberos_runas_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c58be884359ec8a0d1ab99d862c05130bbd1053fbd7524be11f53fcadb339dae
description: Enable Kerberos Run As authentication for JDBC connectors in Tableau Server.
---
[跳转到主要内容](#main-content)

# 为 JDBC 连接器启用 Kerberos 运行身份验证

自版本 2020.2 起，Tableau Server 支持为 JDBC 连接器使用使用 Kerberos 身份验证。

您可以将 Tableau Server 配置为使用 Kerberos 服务帐户来访问数据库。在这种情况下，Tableau Server 会使用服务帐户（也称为“运行身份服务帐户”）连接到数据库。此方案称为“运行身份验证”

若要在 Tableau Server 上使用运行身份验证，必须首先在 Tableau Desktop 中创建使用集成身份验证的工作簿或数据源。当您发布到 Tableau Server 时，将获得用于使用“运行身份验证”的选项。使用 Web 制作创建数据源时，如果选择集成身份验证，则“运行身份验证”是默认操作。

## 支持的数据源

Tableau 支持使用以下数据源的 JDBC Kerberos 委派：

- Oracle
- PostgreSQL

本机连接器和基于 JDBC 的连接器在 Linux 版 Tableau Server 上使用相同的配置。若要配置“运行身份验证”，请参见[启用 Kerberos 服务帐户访问](https://help.tableau.com/current/server-linux/zh-cn/kerberos_runas_linux.htm)。
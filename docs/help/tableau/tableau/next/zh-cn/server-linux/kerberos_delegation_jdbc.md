---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ec5f5903e5dfa19c2a1493e18e7a3c41ff2b7110b50e0553e928b89f211525a6
title: 为 JDBC 连接器启用 Kerberos 委派
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server-linux/kerberos_delegation_jdbc.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-cn/kerberos_delegation_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d11b147a33c5da57625cf0953ffb0c167f565642e52262b57f085f2c41313e45
description: Enable Kerberos delegation for JDBC connectors in Tableau Server.
---
[跳转到主要内容](#main-content)

# 为 JDBC 连接器启用 Kerberos 委派

自版本 2020.2 起，Tableau Server 支持为 JDBC 连接器使用使用 Kerberos 委派。

利用 Kerberos 委派，Tableau Server 能够使用工作簿或视图 Viewer（查看者）的 Kerberos 凭据代表该 Viewer（查看者）执行查询。在以下情况下，这种方法很有用：

- 您需要知道谁正在访问数据（Viewer（查看者）的名称将出现在数据源的访问日志中）。
- 数据源具有行级别安全性，即不同的用户可以访问不同的行。

## 支持的数据源

Tableau 支持使用以下数据源的 JDBC Kerberos RunAs 身份验证：

- Oracle
- PostgreSQL

本机连接器和基于 JDBC 的连接器在 Linux 版 Tableau Server 上使用相同的配置。请参见[启用 Kerberos 委派](https://help.tableau.com/v0.0/server-linux/zh-cn/kerberos_delegation.htm)。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7572f2cfc0ce1f309d91b65de3e0c10f68bf367bc88592bf353a66a76baa4d3d
title: 升级 RDS 实例
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server_external_repo_upgrade_RDS_instance_type.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server_external_repo_upgrade_RDS_instance_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6918dd6e834a5c6cd54c24ce1090e9fabb5f0df9dab2fcad9479e9881a95e85f
description: Upgrade your AWS RDS instance hosting the Tableau Server repository.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 升级 RDS 实例

如果发现用于承载 Tableau 存储库的当前 RDS 实例是性能瓶颈，则可以将 RDS 实例升级到较大的规模。本主题介绍可用于升级 RDS 实例的步骤。

1. [备份 Tableau Server 数据](https://help.tableau.com/current/server-linux/zh-cn/db_backup.htm)。
2. 停止 Tableau Server：
    
    `tsm stop`
3. 确认服务器已关闭后，登录 AWS 管理控制台并打开 Amazon RDS 控制台，网址为
    
    https://console.aws.amazon.com/rds/.
4. 在导航窗格中，选择**“Databases”（数据库）**，然后选择要修改的数据库实例。
5. 选择**“Modify”（修改）**。将出现“Modify DB Instance”（修改数据库实例）页面。
6. 通过将数据库实例分类设置为所需的分类来修改 RDS 实例。
7. 选择**“Apply immediately”（立即应用）**,确保更改得到立即应用。有关更详细的信息，请参见 AWS 文档站点上的 [Modifying a DB Instance Running the PostgreSQL Database Engine（修改运行 PostgreSQL 数据库引擎的数据库实例）](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ModifyPostgreSQLInstance.html)。
8. 在 AWS 控制台中监视 RDS 实例的状态。此操作可能需要一段时间，但在状态显示为“Available”（可用）时，您可以启动 Tableau Server 并恢复正常操作：
    
    `tsm start`

## 谁可以执行此操作

有权访问 Amazon RDS 帐户的 Tableau Server 管理员可以执行升级 Amazon RDS 实例所需的所有步骤。
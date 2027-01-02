---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2cd08cbe9f005e162791364a2fc79f949132dbe7dadff8fa5bf50a978aa0e0b9
title: Tableau Resource Monitoring Tool 的外部存储库
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/rmt-external-repo.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/rmt-external-repo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ac670a0fe79df9c90dca403c23e2ef5d29d3d1a136a7fd9ff4819771a800b67
description: Configure an external PostgreSQL repository for the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# Tableau Resource Monitoring Tool 的外部存储库

Tableau Resource Monitoring Tool 使用 PostgreSQL 数据库作为其存储库来收集和存储 Tableau Server 监视数据，这些数据用于提供性能和使用情况信息。该数据库与 Tableau Server 数据库是分开的。

在 2022.3 版之前，这个 PostgreSQL 存储库自动与 RMT Server 安装在同一台计算机上，并且这是唯一可用的选项。从版本 2022.3 开始，您可以重新配置 RMT Server 以使用外部托管的 PostgreSQL 数据库，而不是本地安装的数据库。当 RMT Server 配置为使用外部托管的 PostgreSQL 数据库时，我们称之为外部存储库。

托管外部存储库的支持平台是 AWS RDS 实例。在外部托管存储库数据库允许您管理 RMT Server 的存储库组件的可用性、备份和灾难恢复。

通过添加这个选项来配置外部存储库，RMT Server 可以通过以下方式进行配置：

- **继续使用本地安装的存储库：**这意味着与 RMT Server 一起自动安装在同一台计算机上的 PostgreSQL 数据库将被用作 RMT Server 的存储库，并且不对此配置进行进一步的更改。
- **配置 RMT Server 使用外部存储库：**这意味着 RMT 使用的 PostgreSQL 数据库是托管在 RMT Server 外部的。这需要在安装后进行一些配置更改。目前只有 AWS RDS 实例支持作为 PostgreSQL 数据库的托管平台。

为了设置和管理外部存储库，您应该对 AWS RDS 平台和 PostgreSQL 数据库有很好的了解。我们建议您使用 [AWS 网站上的文档](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html)来获取与平台相关的说明。

您还需要知道如何为 Resource Monitoring Tool 配置和管理外部存储库配置。本主题将在以下部分为您提供相关信息。

## Resource Monitoring Tool 的新安装

本部分中详细介绍的说明适用于 Resource Monitoring Tool 的新安装。如果您已有 RMT 的现有部署，并希望移动到外部存储库配置，请参见本主题的[现有 Resource Monitoring Tool 安装](#Migratin)部分。

当您安装 RMT Server 时，它会自动将存储库数据库安装在与 RMT Server 相同的计算机上。配置外部存储库的过程是一个安装后配置，您将重新配置 RMT Server 以使用外部托管的 PostgreSQL 数据库。

使用以下步骤安装 Resource Monitoring Tool 并重新配置 RMT Server 以使用外部存储库：

1. **创建外部存储库：**使用以下建议创建一个 RDS 实例来托管外部存储库。
    
    - **推荐的最低 PostgreSQL 实例规格：**
        
        - db.m6g.2xlarge（8 vcpu，32 GiB RAM）
        - 具有 500 GB 磁盘空间的 SSD 存储器
    - **实例配置值：**
        - 最大工作服务器进程数：逻辑处理器总数
        - 每次收集的最大工作服务器进程数：最小值（逻辑处理器总数/ 2，4）
        - 最大并行工作服务器数：逻辑处理器总数
        - 最大并行维护工作服务器数：最小值（逻辑处理器总数/ 2，4）
        - 共享缓冲区：总内存/ 4
        - 有效缓存大小：总内存的 75%
        - 维护工作内存：总内存/16 (Linux)，最大 2GB - 1MB (Windows)
        - Wal 缓冲区：源自共享缓冲区，可能大约 16 MB
        - 工作内存：源自共享缓冲区和每次收集的最大工作服务器数
    
    若要了解如何在 AWS 上创建和连接 PostgreSQL DB 实例，请参见 [AWS 文档站点上的此页面](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.PostgreSQL.html)。
2. **安装 RMT：**按照说明[使用命令行安装 RMT Server](https://help.tableau.com/current/server-linux/zh-cn/rmt-admin-master-install-cli.htm)来安装 RMT Server，但是**跳过创建环境的步骤**。**在配置 RMT Server 以使用外部存储库之后，您将会这样做**。**请注意，这将首先安装一个本地 PostgreSQL 数据库。**
3. **测试到外部存储库的连接：**使用 psql 测试到新数据库的连接，psql 是一个随 RMT Server 一起安装的 PostgreSQL 管理工具；
    
    - 导航到本地安装的 PostgreSQL 安装目录的“bin”文件夹。
        
        `/var/opt/tableau/tabrmt/prerequisites/postgresql<version number>/bin`
    - 运行以下命令以测试连接。在下面用您自己的值替换 **aws\_rds\_servername**，并在出现提示时提供您在 AWS 中创建的 PostgreSQL 密码。
        
        `psql -h <aws_rds_servername> -p 5432 -d postgres -U postgres`
        
        如果此时收到错误消息并且无法成功连接，请对照 AWS RDS 控制台中的值查看命令中的参数值。
    - 成功建立连接后，您可以使用以下命令关闭 psql 会话：
        
        `\q`
4. 运行 `rmtadmin master-setup` 可**将 RMT Server 配置为使用外部存储库**。使用以下命令示例，并编辑该命令以反映您的 Resource Monitoring Tool 安装路径、AWS RDS 实例名称、端口号和 RDS PostgreSQL管理员用户密码：
    
    - 导航到 Resource Monitoring Tool RMT Server 的安装目录：
        
        `sudo /var/opt/tableau/tabrmt/master`
    - 运行命令来配置外部存储库：
        
        `rmtadmin master-setup --db-config=external --db-server=<aws_rds_servername> --db-database=<aws_rds_database_name> --db-port=5432 --db-admin-username=postgres --db-admin-password=<postgres_user_password>`
5. 现在**创建一个环境**并下载引导程序文件。
    
    - 运行以下命令以创建环境：
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
    - 下载引导程序文件以注册代理：
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`
        
        此处详细描述了这些步骤：[使用命令行安装 RMT Server](https://help.tableau.com/current/server-linux/zh-cn/rmt-admin-master-install-cli.htm)。
6. 按照[使用命令行安装代理](https://help.tableau.com/current/server-linux/zh-cn/rmt-admin-agent-install-cli.htm)的说明，在 Tableau Server 节点上安装和注册代理。

## 现有 Resource Monitoring Tool 安装

在此版本中，若要配置外部存储库，您必须使用[上一部分](#New)中描述的步骤从 Tableau Resource Monitoring Tool 全新安装开始。

## 升级最佳做法

如果您希望升级 Tableau Resource Monitoring Tool 并同时迁移到外部存储库，需要遵循以下一般步骤：

**迁移并重建环境：**

1. 将 [RMT Server 和所有代理升级](https://help.tableau.com/current/server-linux/zh-cn/rmt-admin-upgrade.htm)到 2022.3 或更高版本。
2. 步骤 2-4 与您进行新安装的步骤非常相似 - 请参见上面的[Resource Monitoring Tool 的新安装](#New)。这主要涉及：
    - 创建一个 AWS PostgreSQL DB 实例。
    - 将 RMT Server 配置为使用外部存储库。
    - 重新创建环境并重新注册所有代理。
3. 重新配置任何自定义配置。

**注意：**您将丢失历史数据，并且还需要重新配置任何自定义配置。

### 当 RMT 的新版本需要主版本 PostgreSQL 升级时进行升级

当 Resource Monitoring Tool 的 PostgreSQL 主版本要求发生变化时，最佳做法是在升级 Resource Monitoring Tool 之前先升级外部存储库 PostgreSQL 版本。下文提供了更多细节。若要了解是否应该升级外部存储库 PostgreSQL 版本，请参见[产品兼容性表](#product-compat)。

当需要 PostgreSQL 主版本升级时，使用以下步骤升级 RMT 和 RDS 实例

1. 备份您的 RDS 实例。如果需要回滚升级，您将需要此备份。有关详细信息，请参见 AWS 网站上的[备份和还原 Amazon RDS DB 实例](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_CommonTasks.BackupRestore.htm)主题。
2. 在 Resource Monitoring Tool 目录中创建配置文件的副本。配置文件位于：
    
    `/var/opt/tableau/tabrmt/master/config.json`
3. 将 RDS 实例升级到 PostgreSQL 的新版本。有关详细信息，请参见 AWS 网站上的[升级适用于 Amazon RDS 的 PostgreSQL 数据库引擎](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.PostgreSQL.html)主题。
4. 升级 RMT Server。如果升级（包括数据库迁移）成功完成，请继续执行下一步。如果升级失败，请参见本部分中有关如何恢复和回滚升级的说明。
5. 将 Tableau Server 节点上的所有代理升级到新的 RMT 版本。有关详细信息，请参见[升级 Resource Monitoring Tool](https://help.tableau.com/current/server-linux/zh-cn/rmt-admin-upgrade.htm)。

#### 从失败的升级中恢复

1. 卸载升级的 RMT Server。
2. 将 AWS RDS 实例还原到升级之前的版本。有关详细信息，请参见 AWS 网站上的[备份和还原 Amazon RDS DB 实例](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_CommonTasks.BackupRestore.htm)主题。
3. 在以下位置替换升级前备份的配置文件。您可能必须创建此文件夹，因为它可能已在卸载过程中被删除:
    
    `/var/opt/tableau/tabrmt/master/config.json`
4. 安装 RMT Server，它会安装一个本地存储库。
5. 将 RMT Server 配置为使用外部存储库：
    
    `rmtadmin master-setup --db-config=external --db-server=<aws_rds_servername> --db-database=<aws_rds_database_name> --db-port=5432 --db-admin-username=postgres --db-admin-password=<postgres_user_password>`

### RMT 和 PostgreSQL 版本兼容性

此表仅列出 RMT 版本 2022.3 及更高版本，因为外部存储库仅在版本 2022.3 及更高版本中可用。

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td>RMT 版本</td><td>RMT 附带的 PostgreSQL 版本</td><td>外部存储库支持的 PostgreSQL 版本</td></tr><tr><td>2022.3 - 2024.2</td><td>13.7</td><td>13.7</td></tr><tr><td>2025.0 - 2025.3.2</td><td>15.6</td><td>15.6</td></tr><tr><td>2025.3.3 - 2026.x</td><td>15.14</td><td>15.14</td></tr></tbody></table>

## 谁可以执行此操作

为了安装 Resource Monitoring Tool，您必须具有以下所有各项：

- 具有完全 sudo 访问权限的用户帐户。
- Tableau Server 管理员站点角色。
- Resource Monitoring Tool 管理员帐户。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 357621330cc76a579181aea043658552099ec8ec5a3694df6c219360b892c798
title: 创建和配置 Tableau Cloud 站点
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/guides/migration/cloud_migration_part2.md
canonical_url: https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a1af104ef71a30547a5cd765374a04b623e21dc72a669da3bfac0cd418e591a0
description: 您正在阅读 Tableau Cloud 手动迁移指南。本指南介绍如何将用户少于 100 人的 Tableau Server 部署手动迁移到 Tableau Cloud。
---
[跳转到主要内容](#main-content)

# 创建和配置 Tableau Cloud 站点

您正在阅读 [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)。本指南介绍如何将用户少于 100 人的 Tableau Server 部署手动迁移到 Tableau Cloud。

本指南中描述的迁移过程首先与您的客户经理合作，将您的 Tableau 许可证从 Server 转移到 Cloud。如果您想在迁移之前测试 Tableau Cloud，也欢迎您随时[试用 Tableau Cloud](https://www.tableau.com/zh-cn/products/trial)。

## 步骤 1：与 Tableau 客户经理合作转移许可

迁移的第一步是与您的客户经理合作，将您的许可从 Server 转移到 Cloud。完成后，您可以在 60 天内访问这两种产品。大多数拥有 100 个或更少用户的客户会在一周内完成此迁移过程，因此在您过渡时应该有足够的时间来访问这两种产品。如果需要更多时间，您可以与您的客户经理合作。

## 步骤 2：创建其他 Tableau Cloud 站点

如果您已在 Tableau Server 上创建了多个站点，则可能需要使用 [Tableau Cloud Manager](https://help.tableau.com/current/online/zh-cn/cloud_manager_intro.htm) 在 Tableau Cloud 上创建等效站点。作为云管理员，您可以[将站点添加](https://help.tableau.com/current/online/zh-cn/cloud_manager_sites.htm)到单独的内容环境中，管理用户和许可证，以及控制权限。您可以创建的 Tableau Cloud 站点数量取决于您购买的 Tableau 版本。

创建其他站点后，对每个站点继续执行本主题中的其余步骤。

## 步骤 3：指定身份验证方法

默认身份验证方法将是用户名和密码 (TableauID)。TableauID 用户需要进行多重身份验证，以确保安全访问 Tableau Cloud。我们还支持许多行业标准单点登录选项。有关详细信息，请参见[身份验证](https://help.tableau.com/current/online/zh-cn/security_auth.htm)以确定哪种身份验证方法对您的组织最有意义。

## 步骤 4：熟悉站点

浏览[站点设置](https://help.tableau.com/current/online/zh-cn/sites_add.htm)并确保它们已根据您组织的需要进行适当配置。

## 步骤 5：配置数据连接

Tableau Cloud 连接到数据的方式因数据的存储位置而异。每种方法可能需要不同的准备工作，如下所示。如果您不确定哪个选项适合您，请联系您的客户经理。

### 公开可用的云数据

例如，公开可用的云数据包括 Google Drive、Dropbox、OneDrive 和 Snowflake。

如果连接是数据库，您可能需要启用 Tableau Cloud 才能对其进行查询。若要启用连接，请参见[授权访问发布到 Tableau Cloud 的云数据](https://help.tableau.com/current/pro/desktop/zh-cn/publish_tableau_online_ip_authorization.htm)。

对于 Excel 和 .csv 文件等平面文件：我们建议将这些文件保存在 Google Drive、Dropbox 或 OneDrive 等云存储中。然后，您可以启用与 Tableau Cloud 中的数据的直接连接。如果不能这样做，您将需要配置 Tableau Bridge 以保持与本地保存的平面文件的连接。

### 本地部署数据、本地文件或私有云数据

例如，本地文件、私有云数据和本地部署数据可能是 SQL Server、Oracle 或本地 Excel 文件。

如果您有私有数据要求，则需要安装和配置 [Tableau Bridge](https://help.tableau.com/current/online/zh-cn/to_bridge_install.htm)。Tableau Bridge 在 Tableau Cloud 和受防火墙保护的数据之间提供安全通信。在可以访问您的数据的单独计算机上的防火墙后面安装 Bridge。请参见[关于 Bridge 客户端](https://help.tableau.com/current/online/zh-cn/to_bridge_client.htm)。

可选：对于本地文件（Excel、CSV 等），您可以将它们保存在 Google Drive、Dropbox、Onebox 等云存储中，而不是使用 Tableau Bridge。

## 迁移工作流程

本指南根据迁移到 Tableau Cloud 的分步过程进行组织：

1. [规划您的迁移](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part1.htm)
2. **您在此处：**创建和配置 Tableau Cloud 站点 00
3. [迁移虚拟连接](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part2-5.htm)
4. [将数据源、工作簿和 Prep 流程迁移到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part3.htm)
5. [为 Tableau Cloud 重新创建刷新计划](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part4.htm)
6. [为迁移的用户配置权限和内容访问](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part5.htm)
7. [将剩余用户添加到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part6.htm)
8. [最终用户迁移检查清单](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part7.htm)
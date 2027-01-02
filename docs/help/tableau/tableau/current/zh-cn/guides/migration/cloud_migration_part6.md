---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 253bf562760afff42384409946860647b36ad5fb836f7e28ff0b5dd1e8a7eda1
title: 将剩余用户添加到 Tableau Cloud
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/guides/migration/cloud_migration_part6.md
canonical_url: https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part6.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da3a74a4cac1a59e4c288adacbad2d4abdb1fc5021cdcff75184a8edf3901660
description: 您正在阅读 Tableau Cloud 手动迁移指南。本指南介绍如何将用户少于 100 人的 Tableau Server 部署手动迁移到 Tableau Cloud。
---
[跳转到主要内容](#main-content)

# 将剩余用户添加到 Tableau Cloud

您正在阅读 [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)。本指南介绍如何将用户少于 100 人的 Tableau Server 部署手动迁移到 Tableau Cloud。

现在您已经迁移了所有内容并设置了项目、组和权限，您可以添加其余（或所有）用户。

本主题描述如何在站点中添加用户。若要在多个站点中添加或移除用户并修改他们的站点角色，云管理员可以使用 Tableau Cloud Manager。有关详细信息，请参见[“使用 Tableau Cloud Manager 管理用户”](https://help.tableau.com/current/online/zh-cn/cloud_manager_users.htm)。

## 添加用户

添加用户之后，他们就可以访问内容。在添加用户之前，请确保遵循[为迁移的用户配置权限和内容访问](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part5.htm)中的过程。

我们还建议在迁移到 Tableau Cloud 之前了解用户站点角色。请参见[设置用户的站点角色](https://help.tableau.com/current/online/zh-cn/users_site_roles.htm)。

您可以手动添加用户，如下所示。如果您有很多用户并且想要使用 CSV 文件将其批量导入，请参见[导入用户](https://help.tableau.com/current/online/zh-cn/users_import.htm)。

### 手动添加用户

1. 在登录 Tableau Server 站点时，选择**“用户”**。
2. 在“用户”页面上，单击“添加用户”，然后单击“按用户名添加用户”。
    
    ![](/tableau/current/zh-cn/guides/migration/zh-cn/Img/users_add_online.png)
3. 选择您希望导入的用户登录 Tableau Cloud 时使用的身份验证方法。如果站点上未配置身份验证，则将为导入的用户分配带有 MFA 的 Tableau 身份验证方法。
    
    **注意：**在添加用户后，您随时可以转到“用户”页面以更改用户的身份验证类型。
4. 在**“输入用户名”**文本框中，输入用户的用户名（电子邮件地址格式）。如果添加多个用户，请用分号分隔每个用户名。
    
    例如，_tdavis@example.com; jjohnson@example.com; hwilson@example.com_
5. 从下拉列表中选择一个站点角色，以便将该站点角色分配给您添加的所有用户。
    
    有关站点角色定义，请参见[“设置用户的站点角色”](https://help.tableau.com/current/online/zh-cn/users_site_roles.htm)。
6. 单击“添加用户”。

如果新用户的用户名已经与 tableau.com 上的帐户关联，则此用户需要使用此帐户的现有电子邮件地址和密码登录。

如果新用户的用户名尚未与 tableau.com 上的帐户关联，则此用户需要提供姓名和密码。

在用户提供这些值之前，其在 Tableau Server 用户列表中的条目将显示电子邮件地址，前面有一个句点。例如：

`.snguyen@example.com`

用户登录后，条目将更新为显示全名。例如：

`Susan Nguyen`

## 迁移工作流程

本指南根据迁移到 Tableau Cloud 的分步过程进行组织：

1. [规划您的迁移](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part1.htm)
2. [创建和配置 Tableau Cloud 站点](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part2.htm)
3. [迁移虚拟连接](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part2-5.htm)
4. [将数据源、工作簿和 Prep 流程迁移到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part3.htm)
5. [为 Tableau Cloud 重新创建刷新计划](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part4.htm)
6. [为迁移的用户配置权限和内容访问](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part5.htm)
7. **您在此处**：将用户添加到 Tableau Cloud
8. [最终用户迁移检查清单](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part7.htm)
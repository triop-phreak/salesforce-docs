---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da976ee1da04f36403907169d5b4ab6dfc5024db3aafd120d279e6fc2552056e
title: 步骤 1：激活您的 Salesforce 组织
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/tableau-next/tableau_next_setup_guide_activate_salesforce.md
canonical_url: https://help.tableau.com/current/tableau-next/zh-cn/tableau_next_setup_guide_activate_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b59e1c0844808d3e66efbc815491f946895cfb8e858c2f8b3105e436abcbe52
description: "Step 1 of Tableau Next setup: activate your Salesforce org."
products:
  - Tableau Next
---
[跳转到主要内容](#main-content)

# 步骤 1：激活您的 Salesforce 组织

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名为 Data 360。在此过渡期间，您可能会在我们的应用程序和文档中看到对 Data Cloud 的引用。虽然名称是新的，但功能和内容保持不变。

**谁来执行此步骤？**Salesforce 管理员

**关于此步骤：**Tableau Next 和 Data Cloud 需要 Salesforce 组织作为其基础。组织是 Salesforce 的一种部署，它拥有一组已定义的许可用户。您的组织包括您的所有数据和应用程序。所有预期的 Tableau Next 用户都必须存在于此 Salesforce 组织中。

## 激活您的 Salesforce 组织

**为什么：**Salesforce 组织是公司在 Salesforce 云平台上的独特虚拟空间，其中包含其所有 Salesforce 数据、应用程序和自定义项。它是公司在 Salesforce 上业务运营的集中式安全中心，包括 Tableau Next、Data Cloud 和 Agentforce。

怎么做

购买完成后，Salesforce 将通过电子邮件发送邀请，以激活您的新 Salesforce 组织（如果还没有该组织）。您的激活预置您的 Salesforce 组织并完成您的 Salesforce 组织用户的创建。

通过登录信息电子邮件中提供的链接登录您的组织。

**了解详细信息**：[激活您的 Salesforce 组织](https://help.tableau.com/current/online/zh-cn/setup_tabAI_site_setting.htm#set-up-einstein-generative-ai-in-salesforce)。

## 验证 Data Cloud 是否已预置

**为什么：**Data Cloud 是 Tableau Next 的先决条件。一旦将 Data Cloud 许可证添加到您的 Salesforce 组织，Data Cloud 就会自动预置，开发人员组织除外。Tableau Semantics 可供 Data Cloud 客户使用，其功能在 Data Cloud 和 Tableau Next 中均可用。

怎么做

1. 在任何 Salesforce 页面的顶部，选择齿轮图标 ![齿轮图标](/tableau/current/zh-cn/tableau-next/zh-cn/Img/sf_setup_gear.png) 并选择“Setup”（设置）。
2. 在“Quick Find”（快速查找）框中输入 Data Cloud 并查找“Data Cloud Setup”（Data Cloud 设置）。
3. 如果出现该选项，则您拥有 Data Cloud 和 Tableau Semantics。

**注意：**开发人员组织需要通过在“Data Cloud Setup”（Data Cloud 设置）中选择“Get Started”（开始）来手动启用 Data Cloud。有关详细信息，请参见[启用 Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5)。

## 在 Salesforce 组织中添加用户

**为什么：**如果您需要将除您自己之外的更多用户添加到 Tableau Next，您需要将他们添加到您的 Salesforce 组织。用户必须已存在于 Salesforce 中，然后您才能授予他们访问 Data Cloud 和 Tableau Next 的权限。此步骤只会将用户添加到您的组织；步骤 3 中介绍了 Tableau Next 和 Data Cloud 的权限集。

怎么做

将用户添加到您的 Salesforce 组织：

1. 在“Setup”（设置）中的“Quick Find”（快速查找）框中，键入并选择“用户”。
2. 选择“New User”（新建用户）以添加单个用户，或选择“Add Multiple Users”（添加多个用户）。
3. 选择用户许可证和配置文件以与您创建的用户关联。Tableau Next 用户至少需要身份用户许可证，但如果适用，可以使用另一个许可证。
    
    ![用于在 Salesforce 中创建新用户的“Setup”（设置）页面。它具有许多字段，并突出显示了“User License”（用户许可证）字段。](/tableau/current/zh-cn/tableau-next/zh-cn/Img/tabnext_setup_lic.png)
4. 选择“Generate passwords and notify users via email”（生成密码并通过电子邮件通知用户）以将登录名和临时密码发送给每个用户。
5. 保存您的工作。

有关添加 Salesforce 用户的详细信息，请参见 [添加用户](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5)、[添加单个用户](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5)和[添加多个用户的准则](https://help.salesforce.com/s/articleView?id=platform.users_adding_guidelines.htm&type=5)。

## 为用户分配 Data Cloud 架构师和 Tableau Next 管理员权限

**为什么：**Data Cloud 架构师可以启用和配置 Data Cloud。架构师可以和 Salesforce 管理员是同一用户，也可以是不同的用户。如果您是 Salesforce 管理员（具有系统管理员配置文件），则无需设置 Data Cloud 标准权限即可访问 Data Cloud 设置。Tableau Next 管理员可以启用和配置 Tableau Next。Tableau Next 管理员可以和 Data Cloud 架构师是同一用户（推荐）、Salesforce 管理员或其他用户。

怎么做

1. 向将设置 Data Cloud 和 Tableau Next 并分配用户权限的一个或多个用户分配 Data Cloud 架构师和 Tableau Next 管理员权限。
2. 从“Setup”（设置）中的“Quick Find”（快速查找）框中，键入并选择“用户”。

![突出显示了“Users”（用户）选项的“Setup”（设置）窗格。](/tableau/current/zh-cn/tableau-next/zh-cn/Img/tabnext_setup_users.png)

4. 添加新用户或编辑现有用户。
5. 选择一个用户，然后单击“Permission Set Assignments”（权限集分配）。
6. 单击“Edit Assignments”（编辑分配）。  
    ![“Permission Set Assignments”（权限集分配）选项卡，其中突出显示了“Edit Assignments”（编辑分配）按钮。](/tableau/current/zh-cn/tableau-next/zh-cn/Img/tabnext_setup_editassign.png)
7. 选择“Data Cloud 架构师”权限集，然后单击“添加”。
8. 选择“Tableau Next 管理员”权限集，然后单击“Add”（添加）。  
    ![带有两个列表的窗口：左侧有可用的权限集，右侧有启用的权限集。右侧突出显示，其中包含“Data Cloud 架构师”和“Tableau Next 管理员”的权限集。](/tableau/current/zh-cn/tableau-next/zh-cn/Img/tabnext_setup_permset.png)
9. 保存所做的更改。

有关 Tableau Next 的可用权限集的详细信息，请参见 [Tableau Next 权限集和许可证](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm)以及[为用户分配 Tableau Next 权限集](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5)。有关 Data Cloud 架构师权限的详细信息，请参见 [Data Cloud 标准权限集](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)。

## 您已经完成了！

恭喜！您现在拥有一个包含 Data Cloud 和 Tableau Semantics 的正常工作的 Salesforce 组织，以及一名 Tableau Next 管理员！继续执行下一步以配置 Data Cloud 并启用 Tableau Next。

_继续执行_[步骤 2：配置 Data Cloud 并启用 Tableau Next](https://help.tableau.com/current/tableau-next/zh-cn/tableau_next_setup_guide_configure_data_cloud.htm)

## 资源

- [在您购买 Salesforce 时将会发生什么？](https://help.salesforce.com/s/articleView?id=xcloud.overview_when_you_buy.htm&type=5)
- [许可概述](https://help.salesforce.com/s/articleView?id=platform.users_licenses_overview.htm&type=5)
- [查看和管理用户](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm)
- [Data Cloud 标准权限集](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [添加用户](https://help.salesforce.com/s/articleView?id=platform.users_adding_guidelines.htm&type=5)、[添加单个用户](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5)和[添加多个用户的准则](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5)
- [启用 Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5)
- [激活您的 Salesforce 组织](https://help.tableau.com/current/online/zh-cn/setup_tabAI_site_setting.htm#set-up-einstein-generative-ai-in-salesforce)
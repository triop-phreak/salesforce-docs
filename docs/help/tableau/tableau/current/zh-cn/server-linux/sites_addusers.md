---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6808d342370f0e0c03a9b787046226cb4c6178f284442a23fab591a2ee14f07c
title: 向站点添加用户
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/sites_addusers.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/sites_addusers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: edae47653eaf8371163af3e54e7224dac0fb44ccaffaf5dd67a900dd3a3cee42
description: Add users to a Tableau Cloud site individually or via CSV import.
---
[跳转到主要内容](#main-content)

# 向站点添加用户

需要访问 Tableau Server 的任何人（无论是浏览、发布、编辑内容还是管理站点）都必须作为用户添加。管理员可以通过以下选项添加用户：

- 添加本地用户帐户或 Active Directory 中的用户帐户，如本文后面所述。
    
    也可通过导入 Active Directory 组来添加用户。请参见[通过 Active Directory 创建组](https://help.tableau.com/current/server-linux/zh-cn/groups_create_ad.htm)。
    
    对于 Linux 版 Tableau Server，所有外部目录通信都使用 LDAP 身份存储进行配置和管理。在用户和组同步的情况下，使用 LDAP 标识存储配置的 Tableau Server 与 Active Directory 等效。Tableau Server 中的 Active Directory 同步功能可以无缝地与正确配置的 LDAP 目录解决方案配合使用。
- 通过您使用[CSV 导入文件准则](https://help.tableau.com/current/server-linux/zh-cn/csvguidelines.htm)创建的 CSV 文件[导入用户](https://help.tableau.com/current/server-linux/zh-cn/users_import.htm)。

## 站点管理员的用户管理访问权限

默认情况下，站点管理员能够在站点上添加和移除用户。在站点的“设置”页面上，服务器管理员可以撤消该能力，以便只有服务器管理员才能管理站点的用户。

> [!TIP]
> 
> **提示**：“管理员配置文件”为非管理员用户授予与用户和组管理相关的特定功能，而不会增加他们的内容访问权限。

站点管理员仅在对用户所属的所有站点具有访问权限的情况下才能编辑现有本地用户帐户。举例来说，如果用户 1 是站点 A 和 B 的成员，则仅站点 B 的管理员无法编辑用户 1 的全名或重置密码。

**注意：**使用本地身份验证时，如果站点管理员能够添加和移除用户，他们将能够判断用户名是否配置为 Tableau Server 任何站点上的用户

## 将本地用户添加到站点

1. 以管理员身份登录到 Tableau Server，并在适用的情况下选择站点。
2. 选择“用户”。在“用户”页面上，单击“添加用户”，然后单击“创建新用户”。
    
    ![一个对话框，其中包含添加新用户或从 CSV 文件导入用户的选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/users1_local.png)
3. 输入用户名。对于本地身份验证，为用户名使用电子邮件地址是避免用户名冲突的最佳方法（例如，使用 _lrodriguez@example.com_ 而不是 _lrodriguez_）。
    
    ![新用户帐户创建表单。](/tableau/current/zh-cn/server-linux/zh-cn/Img/users2_local.png)
    
    用户名不区分大小写。用户名中不允许使用的字符包括分号 (;) 和冒号 (:)。
    
    同时在以下字段中输入信息：
    
    - 显示名称 — 键入用户的显示名称（例如，_Laura Rodriguez_）。
    - 密码 — 为用户键入密码。
    - 确认密码 — 重新键入密码。
    - 电子邮件 — 此字段为可选，可稍后在用户配置文件设置中添加。
4. 选择一个站点角色。
    
    有关站点角色定义，请参见[设置用户的站点角色](https://help.tableau.com/current/server-linux/zh-cn/users_site_roles.htm)。
5. 单击“创建用户”。

## 将 Active Directory 用户添加到站点

在向站点中添加用户之后，一定要查看 [使用外部身份存储的部署中的用户管理](https://help.tableau.com/current/server-linux/zh-cn/users_manage_ad.htm)，了解多个域、域命名、NetBIOS 和 Active Directory 用户名格式会对 Tableau 用户管理产生怎样的影响。

1. 在站点中，单击“用户”，接着单击“添加用户”，然后单击“Active Directory 用户”。
    
    ![用于选择如何将用户添加到站点的对话框。](/tableau/current/zh-cn/server-linux/zh-cn/Img/users_site_add_AD.png)
2. 输入一个或多个用户名（由分号分隔）。
    
    例如，_tdavis; jjohnson; hwilson_
    
    如果要添加的用户所属的 Active Directory 域与运行服务器的域相同，则可以键入不带域的 AD 用户名。此时将使用服务器所在的域。
    
    **注意**：不要在此字段中输入用户的全名；它可能会导致在导入过程中出现错误。
3. 选择一个站点角色。
    
    有关站点角色定义，请参见[设置用户的站点角色](https://help.tableau.com/current/server-linux/zh-cn/users_site_roles.htm)。
4. 单击“导入用户”。

## 移除本地用户

1. 以管理员身份登录到 Tableau Server，选择站点，并打开“用户”页面。
2. 选中用户名旁边的复选框，然后在“操作”菜单上选择“移除”。
    
    如果用户只是当前站点的成员，并且他们不拥有任何内容，则会从服务器中移除该用户。
    
    如果从当前站点中移除的用户是服务器上其他站点的成员，则其状态在那些站点上将保持不变。

## 相关信息

- 您也可以在没有站点从属关系的情况下[将用户添加到 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/users_add.htm)。
- 在不激活基于用户的许可证的情况下，如果将 Tableau Server 从 2018.1 之前的版本升级为版本 2018.1 或更高版本，则会对在 2018.1 之前的服务器版本中分配有“Viewer（查看者）”站点角色的用户产生影响。
    
    若要了解详细信息，请参见[许可概述](https://help.tableau.com/current/server-linux/zh-cn/license_server_overview.htm#User-based)中的“基于用户的许可证”部分，并参见[设置用户的站点角色](https://help.tableau.com/current/server-linux/zh-cn/users_site_roles.htm)。
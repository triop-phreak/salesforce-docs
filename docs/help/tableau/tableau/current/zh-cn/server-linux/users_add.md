---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d3c52f8c4dcd8ee76405508978086ff4aba0553f24ca28019190bc1d8044987
title: 将用户添加到 Tableau Server
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/users_add.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/users_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 535560e047192c76195e60ecf0de6de997dcde07aee76f742355c05f1577ac1f
description: Add users to Tableau Server one at a time or in batches.
---
[跳转到主要内容](#main-content)

# 将用户添加到 Tableau Server

您可以一次向 Tableau Server 添加一个用户，也可以成批添加。您可以将他们以未许可用户的形式添加到服务器，然后将他们添加到站点，并在向 Tableau Server 登记用户时分配站点角色。或者，您可以将用户添加到站点并同时指定其站点角色，此时用户已经登录。

## 开始之前

- 如果 Tableau Server 配置为使用 Active Directory 外部身份存储，在添加用户之前，请查看[使用外部身份存储的部署中的用户管理](https://help.tableau.com/current/server-linux/zh-cn/users_manage_ad.htm)，了解多个域、域命名、NetBIOS 和 Active Directory 用户名格式会对 Tableau 用户管理产生怎样的影响。
    
    **注意：**在用户和组同步的情况下，使用 LDAP 标识存储配置的 Tableau Server 与 Active Directory 等效。Tableau Server 中的 Active Directory 同步功能可以无缝地与正确配置的 LDAP 目录解决方案配合使用。
- 验证您是否有适用于您的用户基数的足够用户许可证和角色许可证。如果尝试为没有许可证的站点角色添加用户，您将收到错误。
- 若要将用户许可证添加到 Tableau Server 部署，请访问 [Tableau 客户门户](http://customer.tableausoftware.com/)以购买许可证和对应的产品密钥。 购买许可证后，请参见[将容量添加到 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/capacity_add.htm)以使用新密钥更新服务器。
- 本主题中的步骤描述如何添加单独的用户并分配其站点角色。若要批量添加用户，请参见[导入用户](https://help.tableau.com/current/server-linux/zh-cn/users_import.htm)。

## 在服务器级别添加用户与在站点级别添加用户时

在单站点环境中，服务器管理员可在“用户”页面上添加用户。

![在 Tableau Cloud 上添加用户的选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/sites_add_user_ss_list.png)

将站点添加到 Tableau Server 后，它将成为包含“服务器用户”页面（每个站点中的所有服务器用户出现在此处）和“站点用户”页面的多站点服务器。只有服务器管理员才能访问“服务器用户”页，站点管理员和服务器管理员都可以访问“站点用户”页。

![Tableau Cloud 上的站点用户。](/tableau/current/zh-cn/server-linux/zh-cn/Img/sites_add_user_siteusers.png)

只有在“服务器用户”页面上，才可以将用户分配给多个站点，从服务器中删除用户，并且（如果服务器使用的是本地身份验证）重置用户密码。

![带有添加用户选项的 Tableau Server 用户列表。](/tableau/current/zh-cn/server-linux/zh-cn/Img/sites_addusers1.png)

## 将用户添加到服务器

添加用户时，工作流会根据是否为 Tableau Server 至少配置了一个[身份池](https://help.tableau.com/current/server-linux/zh-cn/identity_pools.htm)发生变化。

### 没有配置身份池

如果未配置身份池，即 Tableau Server 仅使用在 Tableau Server 设置期间配置的用户预置和身份验证（也称为初始池（已配置 TSM）），请按照下面描述的步骤添加用户。

1. 在站点菜单中，选择“管理所有站点”\>“用户”，然后单击“添加用户”。
    
    若要将用户添加到站点，请选择该站点并转到“用户”页面。
    
    ![在 Tableau Server 上添加用户的选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/sites_adduser_srv.png)
2. 执行以下操作之一：
    
    - 如果服务器配置为使用**本地身份验证**，请单击“新用户”，并输入用户名。对于本地身份验证，避免用户名冲突的最佳方式是为用户名提供电子邮件地址。例如，提供 _jsmith@example.com_，而不是 _jsmith_。
        
        用户名不区分大小写。用户名中不允许使用的字符包括分号 (;) 和逗号 (,)。
    - 如果服务器配置为使用 **Active Directory 身份验证**，请单击“Active Directory 用户”。如果要添加的用户所属的 Active Directory 域与运行 Tableau Server 的域相同，则会假定服务器域，并且您可以键入不带域的 AD 用户名。
        
        **注意：**不要输入用户的全名；这可能会导致在导入过程中出现错误。
3. 如果服务器使用本地身份验证，请提供以下信息：
    
    - 显示名称 — 键入用户的显示名称（例如，_John Smith_）。
    - 密码 — 为用户键入密码。
    - 确认密码 — 重新键入密码。
    - 电子邮件 — 此字段为可选，可稍后在用户配置文件设置中添加。
    - 选定用户为服务器管理员：指定用户是否应为服务器管理员。
    - 名称（站点成员身份）/站点角色：如果用户不是服务器管理员，您可以连同每个站点的站点角色一起将用户分配给零个或多个站点。此时不必选择站点成员身份和站点角色。如果不为新服务器用户指定站点成员身份和站点角色，则只会以服务器用户方式添加用户，站点角色为“未许可”。有关详细信息，请参见[设置用户的站点角色](https://help.tableau.com/current/server-linux/zh-cn/users_site_roles.htm)。
4. 单击“创建”。
    
    ![“在 Tableau Server 上添加新用户”表单。](/tableau/current/zh-cn/server-linux/zh-cn/Img/sites_adduser_srv2.png)

### 配置了一个或多个身份池

添加用户时，如果配置了一个或多个身份池，则必须先选择一个身份池或 初始池（已配置 TSM），这是在 Tableau Server 设置期间在 TSM 中配置的用户预置和身份验证。

1. 在站点菜单中，选择“管理所有站点”\>“用户”，然后单击“添加用户”\>“创建新用户”。
    
    若要将用户添加到站点，请选择该站点并转到“用户”页面。
    
    ![在 Tableau Server 上添加用户的选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/sites_adduser_srv_create_new_user.png)
2. 在“添加新用户”对话框中，选择要将用户添加到其中的身份池。
    
    ![从初始池中添加新用户。](/tableau/current/zh-cn/server-linux/zh-cn/Img/sites_adduser_idpool_select.png)
3. 执行以下操作之一：
    
    - 如果您在步骤 2 中选择的身份池配置为本地 身份存储和本地身份验证：
        
        1. 在“新建用户”对话框的“用户名”文本框中，输入用户名。对于本地身份验证，避免用户名冲突的最佳方式是为用户名提供电子邮件地址。例如，提供 _jsmith@example.com_，而不是 _jsmith_。
            
            用户名不区分大小写。用户名中不允许使用的字符包括分号 (;) 和逗号 (,)。
            
            ![“添加新用户”对话框。](/tableau/current/zh-cn/server-linux/zh-cn/Img/sites_adduser_idpool_local_newuser.png)
        2. 输入以下信息：
            
            - 显示名称 — 键入用户的显示名称（例如，_John Smith_）。
            - 密码 — 为用户键入密码。
            - 确认密码 — 重新键入密码。
            - 电子邮件（可选）— 此字段为可选，可稍后在用户配置文件设置中添加。
            - 选定用户为服务器管理员：指定用户是否应为服务器管理员。
            - 站点角色：如果用户不是服务器管理员，您可以分配站点角色。此时不必选择站点角色。如果不为新用户指定站点角色，则只会以服务器用户方式添加用户，站点角色为“未许可”。有关详细信息，请参见[设置用户的站点角色](https://help.tableau.com/current/server-linux/zh-cn/users_site_roles.htm)。
        3. 完成后，单击“创建用户”。
    - 如果您在步骤 2 中选择的身份池配置为本地 身份存储与 OIDC 身份验证：
        
        1. 在“新建用户”对话框的“用户名”文本框中，输入用户名。对于本地身份验证，避免用户名冲突的最佳方式是为用户名提供电子邮件地址。例如，提供 _jsmith@example.com_，而不是 _jsmith_。
            
            用户名不区分大小写。用户名中不允许使用的字符包括分号 (;) 和逗号 (,)。
            
            ![“添加新用户”对话框。](/tableau/current/zh-cn/server-linux/zh-cn/Img/sites_adduser_idpool_local_newuser_ad.png)
        2. 输入以下信息：
            
            - 显示名称 — 键入用户的显示名称（例如，_John Smith_）。
            - 密码 — 为用户键入密码。
            - 标识符（可选）— 键入要与用户关联的标识符。标识符用于身份匹配目的。有关详细信息，请参见[Tableau 中的用户名和标识符](https://help.tableau.com/current/server-linux/zh-cn/identity_pools.htm#usernames_identifiers)。
            - 电子邮件（可选）— 此字段为可选，可稍后在用户配置文件设置中添加。
            - 站点和站点角色 —如果用户不是服务器管理员，您可以连同每个站点的站点角色一起将用户分配给零个或多个站点。此时不必选择站点成员身份和站点角色。如果不为新服务器用户指定站点成员身份和站点角色，则只会以服务器用户方式添加用户，站点角色为“未许可”。有关详细信息，请参见[设置用户的站点角色](https://help.tableau.com/current/server-linux/zh-cn/users_site_roles.htm)。
            - 将选定用户设为服务器管理员 — 指定用户是否应为服务器管理员。
        3. 完成后，单击“创建用户”。
    - 如果您在步骤 2 中选择的身份池配置为 ACTIVE\_DIRECTORY 或者 LDAP 身份存储：
        
        1. 输入不带域的 AD 或 LDAP 用户名。在此工作流中，您将从 Tableau Server 设置期间在 TSM 中配置 Tableau Server 的同一 Active Directory 域添加用户。因此，将采用服务器域，您可以键入不带域的 AD 或 LDAP 用户名。
            
            **注意：**不要输入用户的全名；这可能会导致在导入过程中出现错误。
            
            ![从 Active Directory 导入用户。](/tableau/current/zh-cn/server-linux/zh-cn/Img/sites_adduser_idpool_ad.png)
        2. 完成后，单击“导入用户”。
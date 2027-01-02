---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ed444ba1b1a8bcbe01de83c9ffff362f2e0f02c66fa3e1fd8dc579b4c4d7244
title: 向站点添加用户
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/sites_addusers.md
canonical_url: https://help.tableau.com/current/online/zh-cn/sites_addusers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 97ef63694a8a3a0bcac5522926e2fd662bac6303e6435708040660ebbbf82791
description: Add users to a Tableau Cloud site individually or via CSV import.
---
[跳转到主要内容](#main-content)

# 向站点添加用户

需要访问 Tableau Cloud 的任何人（无论是浏览、发布、编辑内容还是管理站点）都必须作为用户添加。管理员可以通过以下选项添加用户：

- 单独输入用户的用户名（电子邮件地址）。
- 通过您使用[CSV 导入文件准则](https://help.tableau.com/current/online/zh-cn/csvguidelines.htm)创建的 CSV 文件[导入用户](https://help.tableau.com/current/online/zh-cn/users_import.htm)。

本主题适用于站点管理员，讨论如何在站点级别添加用户。对于将用户添加到 Tableau Cloud Manager 的云管理员，请参见[使用 Tableau Cloud Manager 管理用户](https://help.tableau.com/current/online/zh-cn/cloud_manager_users.htm)。

### 添加用户

1. 在登录 Tableau Cloud 站点时，选择**“用户”**。
2. 在“用户”页面上，单击“添加用户”，然后单击“按用户名添加用户”。
    
    ![](/tableau/current/zh-cn/online/zh-cn/Img/users_add_online.png)
3. 选择您希望导入的用户登录 Tableau Cloud 时使用的身份验证方法。如果站点上未配置身份验证，则将为导入的用户分配带有 MFA 的 Tableau 身份验证方法。
    
    **注意：**在添加用户后，您随时可以转到“用户”页面以更改用户的身份验证类型。
4. 在**“输入用户名”**文本框中，输入用户的用户名（电子邮件地址格式）。如果添加多个用户，请用分号分隔每个用户名。
    
    例如，_tdavis@example.com; jjohnson@example.com; hwilson@example.com_
5. 从下拉列表中选择一个站点角色，以便将该站点角色分配给您添加的所有用户。
    
    有关站点角色定义，请参见[“设置用户的站点角色”](https://help.tableau.com/current/online/zh-cn/users_site_roles.htm)。
6. 单击“添加用户”。

如果新用户的用户名已经与 tableau.com 上的帐户关联，则此用户需要使用此帐户的现有电子邮件地址和密码登录。

如果新用户的用户名尚未与 tableau.com 上的帐户关联，则此用户需要提供姓名和密码。

在用户提供这些值之前，其在 Tableau Cloud 用户列表中的条目将显示电子邮件地址，前面有一个句点。例如：

`.snguyen@example.com`

用户登录后，条目将更新为显示全名。例如：

`Susan Nguyen`
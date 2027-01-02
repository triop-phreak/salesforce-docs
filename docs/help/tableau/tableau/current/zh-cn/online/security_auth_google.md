---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0341b2d4f15d483ede2a7243409523716b14b2aedbafe4e4676d4992c9674fee
title: Google 身份验证
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/security_auth_google.md
canonical_url: https://help.tableau.com/current/online/zh-cn/security_auth_google.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 82c84c73008855717c6ee63ad4318f3c39e8c6c2e5d0366c2b8374a279a8bd9f
description: Enable Google accounts for single sign-on to Tableau Cloud using OpenID Connect.
---
[跳转到主要内容](#main-content)

# Google 身份验证

如果您的组织使用 Google，则您可以启用 Tableau Cloud 或 TCM 以使用 Google 帐户通过 OpenID Connect 借助多重身份验证(MFA) 进行单点登录。Tableau 支持 Google 身份验证作为身份验证类型。当您启用 Google 身份验证时，系统会将用户定向到 Google 登录页面，以便输入和管理由 Google 存储和管理的凭据。

## 配置身份验证类型

如果您的组织已经在使用 Google，那么在 Tableau Cloud 中将身份验证类型设置为 Google 或 TCM。

**对于 Tableau Cloud**

1. 以站点管理员身份登录到 Tableau Cloud。
2. 选择“设置”\>“身份验证”，单击“新配置”按钮，然后从“身份验证”下拉菜单中选择“Google”。
    
    **注意：**如果 Google 不在可用选项列表中，则表示您的站点已启用 Google 身份验证。
3. 为配置输入一个名称，并单击“保存变更”：
    
    ![](/tableau/current/zh-cn/online/zh-cn/Img/to_site_auth_google.png)
    
    **注意：**2025 年 1 月（Tableau 2024.3）之前创建的配置无法重命名。
4. 添加新用户（或更新任何以前的用户）以使用 Google 作为其配置的身份验证类型。
    
    - 若要添加用户，请参见[向站点添加用户](https://help.tableau.com/current/online/zh-cn/sites_addusers.htm)。
    - 若要更新用户的身份验证方法，请参见[设置用户身份验证类型](https://help.tableau.com/current/online/zh-cn/users_set_auth_type.htm)。

**对于 TCM**

1. 以云管理员身份登录到 TCM。
2. 选择“设置”\>“身份验证”，并选中“启用其他身份验证方法”复选框。
3. 从“身份验证”下拉菜单中，选择“Google”。
4. 添加新用户（或更新任何以前的用户）以使用 Google 作为其配置的身份验证类型。
    
    - 若要添加用户，请参见[使用 Tableau Cloud Manager 管理用户](https://help.tableau.com/current/online/zh-cn/cloud_manager_users.htm)。
    - 若要更新用户的身份验证方法，请参见[设置用户身份验证类型](https://help.tableau.com/current/online/zh-cn/users_set_auth_type.htm)。
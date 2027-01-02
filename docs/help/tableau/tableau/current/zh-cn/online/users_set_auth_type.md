---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: efc61cd34af2a1ae5a93ac271590ca35ee9c4b423d92e5b51f869e0fbdc54637
title: 设置用户身份验证类型
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/users_set_auth_type.md
canonical_url: https://help.tableau.com/current/online/zh-cn/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ce63094cd2f2c737ff6a38aae90d9ac7bb81eb1a5697bf176e34af84208e729
description: Set the authentication method for users on a Tableau Cloud site.
---
[跳转到主要内容](#main-content)

# 设置用户身份验证类型

在 Google、OIDC、Salesforce 或启用 SAML 的站点上或 Tableau Cloud Manager (TCM) 租户上，站点或云管理员可以指定用户的身份验证方法。例如，哪些用户可以使用其单点登录 (SSO) 凭据访问 Tableau Cloud 或 TCM。

可以在向 Tableau Cloud 添加用户时分配身份验证方法，也可以在之后的任何时间这样做。

**对于 Tableau Cloud**

1. 在登录 Tableau Cloud 站点时，选择**“用户”**。
2. 在“站点用户”页面上，选中要向其分配身份验证类型的用户旁边的复选框。
3. 在“操作”菜单上，选择“身份验证”。
    
    ![带有身份验证选项的操作菜单。](/tableau/current/zh-cn/online/zh-cn/Img/users_set_authentication.png)
4. 在“身份验证”对话框中，选择身份验证方法或“带有 MFA 的 Tableau”。

**对于 TCM**

1. 在登录 TCM 时，选择**“用户”**。
2. 在“用户”页面上，选择页面左侧的筛选器图标，然后选中“仅显示云管理员”复选框。
3. 选中您想要分配或更改其身份验证类型的用户旁边的复选框。
4. 在“操作”菜单上，选择“站点成员身份”。
5. 在“站点成员身份”对话框的“Tableau Cloud Manager 的身份验证”下拉菜单中，选择身份验证方法或“带有 MFA 的 Tableau”。

## 说明

- 在 Tableau Cloud 中，如果站点的身份验证发生变化，则当为用户分配该身份验证方法时，您会在“用户”页面的“身份验证”列中看到一个警告符号。从 2025 年 1 月 (Tableau 2024.3) 开始，如果为用户分配了配置已被删除的身份验证方法，您将在该用户的“身份验证”列中看到“未定义”。
    
    **注意：**当使用 Tableau REST API 向用户分配身份验证方法时，如果使用 `authSetting` 属性而不是 `idpConfigurationId` 属性，也可能会看到“未定义”。有关详细信息，请参见 Tableau REST API 帮助中的[将用户添加到站点](https://help.tableau.com/current/api/rest_api/zh-cn/REST/rest_api_ref_users_and_groups.htm#add_user_to_site)和[更新用户](https://help.tableau.com/current/api/rest_api/zh-cn/REST/rest_api_ref_users_and_groups.htm#update_user)方法。
- 如果将用户的身份验证从“带有 MFA 的 Tableau”更改为“Google”，则下次用户登录时，用户将被带到您的身份提供程序的站点以提供其凭据。
- 如果用户使用其外部 IdP 凭据进行登录，而且您将其身份验证类型更改为“带有 MFA 的 Tableau”，那么，如果用户当前没有 Tableau 凭据，则用户会收到 Tableau 发送的电子邮件，其中说明了如何创建新的 Tableau 凭据。
- Tableau 建议您专门指定一个始终为“带有 MFA 的 Tableau”身份验证配置的站点管理员或云管理员帐户。如果 IdP 出现问题，则专用的 Tableau 帐户可确保您始终能够访问站点或租户。
- 有关“带有 MFA 的 Tableau”身份验证选项的的详细信息，请参见[多重身份验证和 Tableau Cloud](https://help.tableau.com/current/online/zh-cn/to_security_mfa.htm)。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4942a3154d8af318cea693a476f1042f18c94a42d54506b28efbf3d8baa817c
title: 针对 SAML 设置用户身份验证类型
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server-linux/users_set_auth_type.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-cn/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c528dafd98c2365da891a41e3499004a23c54b244473f9ba1ca188dcdc229bb8
description: Set the authentication method for users on a Tableau Cloud site.
---
[跳转到主要内容](#main-content)

# 针对 SAML 设置用户身份验证类型

在为站点特定 SAML 配置的站点上，管理员可以指定用户的身份验证类型。例如，如果为站点特定的 SAML 和服务器范围的 SAML 配置了 Tableau Server，则管理员可以指定哪些用户使用站点特定的 SAML 进行身份验证，哪些用户使用服务器范围的 SAML 进行身份验证。

可以在向 Tableau Server 添加用户时分配身份验证方法，也可以在之后的任何时间这样做。

1. 在登录 Tableau Server 站点时，选择**“用户”**。
2. 在“站点用户”页面上，选中要向其分配身份验证类型的用户旁边的复选框。
3. 在“操作”菜单上，选择“身份验证”。
    
    ![带有身份验证选项的操作菜单。](/tableau/next/zh-cn/server-linux/zh-cn/Img/users_set_authentication.png)
4. 在“身份验证”对话框中，选择“站点 SAML”或“服务器默认值”。

## 说明

- 使用特定于站点的 SAML 进行身份验证的用户只能属于一个站点。如果用户需要属于多个站点，请将其身份验证类型设置为服务器默认值。根据服务器管理员配置特定于站点的 SAML 的方式，服务器默认值为本地身份验证或服务器范围 SAML。
- 如果将用户的身份验证更改为站点特定的 SAML，则下次用户登录时，用户将被带到您的身份提供程序的站点以提供其凭据。
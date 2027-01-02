---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fcdfacaeb5182282dbae9e3f2084a4e360ed623f0b73691d0fabda2f13df6020
title: 允许已保存访问令牌
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server/allow_saved_tokens.md
canonical_url: https://help.tableau.com/v0.0/server/zh-cn/allow_saved_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1ce9884d7a6d48ec1106854536e6cd826f266f155cc0a25cdea0bf6189e2134
description: Enable users to save OAuth credentials for data sources, or manage stored credentials centrally.
---
[跳转到主要内容](#main-content)

# 允许已保存访问令牌

针对 OAuth 配置 Tableau Server 之后，您可以决定是允许用户管理其自己的 OAuth 凭据，还是要集中管理这些凭据。如果想要用户自行管理，您需要从服务器中启用用户配置文件设置。

**注意：**如果尚未将服务器配置为启用 OAuth 数据连接，请参见下面列出的相关主题。

**注意**：目前，一次性刷新令牌不支持通过 OAuth 连接 Tableau。在大多数情况下，您可以设置身份提供程序（例如 Okta 或 Redshift IDC）以改用滚动刷新令牌。有关详细信息，请参见提供程序的 OAuth 文档。

1. 以服务器管理员身份登录到 Tableau Server。
2. **单站点**：单击“设置”\>“常规”。
    
    **多站点**：在站点菜单中，单击**“管理”**。**“所有站点”**，然后单击“设置”\>“常规”。
3. 在“保存的数据源凭据”部分，选择以下各项：
    
    - 允许用户保存数据源密码（允许用户随数据源一起保存其单独的凭据）。
    - 允许用户保存数据源的 OAuth 访问令牌
    
    ![](/tableau/next/zh-cn/server/zh-cn/Img/allow_saved_tokens.png)
4. 单击“保存”。

选中这些复选框之后，用户将在其配置文件设置中看到“管理凭据”部分，用户可在该部分中为 OAuth 数据连接添加访问令牌。

![](/tableau/next/zh-cn/server/zh-cn/Img/allow_saved_tokens3.png)

## 集中管理凭据

或者，服务器管理员也可以集中管理 OAuth 凭据。举例来说，如果多个用户依据同一数据工作，或者您有数据提供商的专用用户帐户，则这样做的效果很好。

若要集中管理凭据，请执行以下操作：

- 清除前面过程中描述的复选框。
- 在发布数据源时编辑连接信息。
    
    在编辑连接时，请嵌入使用 OAuth 访问令牌（而不是个人用户名和密码）的凭据。

如果不启用用于保存密码和访问令牌的设置，则用户的配置文件设置中将不包括“管理凭据”部分。

## 用于 OAuth 身份验证的转发代理

有关为 Tableau Server（仅限 Windows）设置具有 OAuth 身份验证的转向代理的详细信息，请参见 Tableau 帮助中的[为 OAuth 身份验证配置转发代理](https://help.tableau.com/current/pro/desktop/zh-cn/config_proxy_oauth.htm#server)。

## 另请参见

[为 Google 设置 OAuth](https://help.tableau.com/v0.0/server/zh-cn/config_oauth_google.htm)

[将 Salesforce.com OAuth 更改为已保存凭据](https://help.tableau.com/v0.0/server/zh-cn/config_oauth_sfdc.htm)

[在 Tableau Server 上为 Snowflake 连接配置 OAuth](https://help.tableau.com/v0.0/server/zh-cn/config_oauth_snowflake.htm)

[为 Intuit QuickBooks Online 设置 OAuth](https://help.tableau.com/v0.0/server/zh-cn/config_oauth_qbo.htm)
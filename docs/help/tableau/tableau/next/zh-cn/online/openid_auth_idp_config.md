---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37b5a138da0fd9bb4d02e7f1123f67bf781be6fa73f2afa7052522389418dde6
title: 针对 OpenID Connect 配置身份提供程序
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/online/openid_auth_idp_config.md
canonical_url: https://help.tableau.com/v0.0/online/zh-cn/openid_auth_idp_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a907531c696336111e8f0975dfc411c5d7660fb7920255236e645773cb92984f
description: Configure the identity provider for OpenID Connect with Tableau Cloud or TCM.
---
[跳转到主要内容](#main-content)

# 针对 OpenID Connect 配置身份提供程序

本主题提供有关配置身份提供程序 (IdP) 以将 OpenID Connect (OIDC) 与 Tableau Cloud 或 Tableau Cloud Manager (TCM) 一起使用的信息。这是由多个步骤组成的过程中的一步。以下主题提供有关配置以及将 OIDC 与 Tableau 一起使用的信息。

1. [OpenID Connect](https://help.tableau.com/v0.0/online/zh-cn/openid_auth.htm) 概述
2. 针对 OpenID Connect 配置身份提供程序（此部分）
3. [针对 OpenID Connect 配置 Tableau Cloud 或 TCM](https://help.tableau.com/v0.0/online/zh-cn/openid_auth_server_config.htm)

您必须具有身份提供程序 (IdP) 帐户以及包含 IdP 的项目或应用程序的帐户，然后才能将 OpenID Connect 与 Tableau Cloud 和 TCM 一起使用。在配置 Tableau Cloud 和 TCM 时，您将需要能够提供以下信息：

- **客户端 ID**：这是 IdP 分配给您的应用程序的标识符。
- **客户端密文：**这是 Tableau 用于验证来自 IdP 的响应的真实性的令牌。此值是密文，应妥善保管。
- **配置 URL：**这是包含 OpenID 提供程序元数据的提供程序配置发现文档的 URL。

**注意：**为 TCM 启用 OIDC 身份验证需要从 Tableau Cloud 进行单独设置和应用程序集成。

#### 重定向 URL

对于 Tableau Cloud 站点 或 TCM 租户，某些 IdP 将需要重定向 URL。

#### 签名算法

Tableau Cloud 支持 RS256（使用 SHA-256 的 RSA）。
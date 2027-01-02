---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b624eeb405313eb4dcf0b5314b1f90fe14c8ecec68ce43f98c111f46e4baccb
title: 安装 Bridge
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/to_bridge_install.md
canonical_url: https://help.tableau.com/current/online/zh-cn/to_bridge_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 396178df00df1f96758b281ba9b76565d4d919c123ddc9f25ecb9c6bb05a384a
description: Install Tableau Bridge for use with Tableau Cloud.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 安装 Bridge

Tableau Bridge 是一种软件，您可以与安装并与 Tableau Cloud 结合使用。请始终安装最新版本的 Bridge 以利用最新的安全性和功能更新。

Tableau Bridge 可用于 Windows 安装，对于 Docker 容器，也可用于 Linux。

**注意**：Tableau Cloud 2025.2（2025 年夏季）版本中新增了对 OAuth 连接的一次性刷新令牌（有时称为一次性刷新令牌、滚动刷新令牌或刷新令牌轮换）的支持，并在 Tableau Server 2025.3 版本中添加了支持（如果数据源提供商的 IDP 支持）。这些令牌在 Tableau Bridge 与 Tableau Cloud 的连接上尚不受支持。如果为连接使用外部 OAuth 配置，请参见 GitHub 中的 [OAuth 配置和使用文档](https://tableau.github.io/connector-plugin-sdk/docs/oauth "OAuth 配置文档")了解详细信息。

## 安装 Bridge 之前

无需产品密钥也可使用 Bridge。使用 Bridge 须遵循最终用户许可协议 (EULA)。Bridge 的用户必须是 Tableau Cloud 的授权用户。

您可以在 [Tableau Bridge](https://www.tableau.com/zh-cn/support/releases/bridge) 产品下载和发行说明页面上找到所有可用版本。

### 网络访问

由于 Bridge 可以方便地连接私有网络数据和 Tableau Cloud，因此需要能够通过 Internet 进行出站连接。初始出站连接后，通信是双向的。

#### 所需端口

Tableau Bridge 使用端口 443 向 Tableau Cloud 发出出站 Internet 请求，并使用端口 80 进行证书验证。

### 带有 MFA 的 Tableau

Bridge 支持多重身份验证 (MFA)。有关使用 MFA 的 Tableau 的详细信息，请参见[关于多重身份验证和 Tableau Cloud](https://help.tableau.com/current/online/zh-cn/security_auth.htm#mfa_requirement)。

### 数据库驱动程序

Bridge 使用 Tableau 连接器连接到不同数据库来使数据保持最新。其中一些连接器需要驱动程序来与数据库通信。

若要获取客户端支持的连接器的驱动程序，请转到 Tableau 网站上的[驱动程序下载](http://www.tableau.com/zh-cn/support/drivers)页面。请务必筛选操作系统上的列表，并使用为数据源列出的说明。

## 此部分中的其他文章
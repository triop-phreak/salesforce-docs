---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a83b9828f3a273af31b703d8114d26cb1bd0706838c64bb4bf4756a06430797
title: 快速入门：将基于登录名的许可证管理与 Tableau Server 结合使用
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/license_lblm_quick_start.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/license_lblm_quick_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d87a689d430489e13c26046ea4f8ffb4b1e98f615637c64dc2bebe70011307d1
description: Quick start for using login-based license management with Tableau Server.
---
[跳转到主要内容](#main-content)

# 快速入门：将基于登录名的许可证管理与 Tableau Server 结合使用

您可以使用以下步骤快速启动并运行 基于登录名的许可证管理。

### 步骤 1：安装 Tableau Server

若要使用 基于登录名的许可证管理 激活 Tableau，您必须安装 Tableau Server 版本 2021.1 或更高版本，并使用为 基于登录名的许可证管理 启用的产品密钥将其激活。基于登录名的许可证管理 使 Tableau Creator 用户能够登录和激活 Tableau Desktop 或 Tableau Prep Builder。

**注意：**如果您的 Tableau Server 产品密钥在 Tableau 客户门户中未针对 基于登录名的许可证管理 启用，联系您的 Tableau 客户代表。

以下主题提供了有关安装 Tableau Server 并使用 基于登录名的许可证管理 来激活 Tableau Desktop 和 Tableau Prep Builder 的其他信息：

- [安装和配置 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/install_config_top.htm)
- [Linux 版 Tableau Server 入门指南](https://help.tableau.com/current/server-linux/zh-cn/get_started_server.htm)

若要更改 基于登录名的许可证管理 配置设置，或在 Tableau Server 上禁用 基于登录名的许可证管理，请参见[更改基于登录名的许可证管理设置](https://help.tableau.com/current/server-linux/zh-cn/license_lblm.htm#Step_2)。

### 步骤 2：向 Tableau Server 中添加授权用户

激活 Tableau Server 后，可以[添加授权用户](https://help.tableau.com/current/server-linux/zh-cn/users_add.htm)。添加用户时，您需要为该用户选择站点角色，例如 Creator、Explorer 或站点管理员。将激活 Tableau Desktop 或 Tableau Prep Builder 的用户必须分配给 Creator 站点角色（Creator 或站点管理员 Creator）。有关站点角色的详细信息，请参见[设置用户的站点角色](https://help.tableau.com/current/server-linux/zh-cn/users_site_roles.htm)。

### 步骤 3：激活 Tableau Desktop 或 Tableau Prep Builder

Creator 用户必须在其计算机上下载并安装 Tableau Desktop 和/或 Tableau Prep Builder，然后才能使用 基于登录名的许可证管理 将其激活。有关详细信息，请参见[通过用户界面安装 Tableau Desktop 或 Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/zh-cn/desktop_deploy_download_and_install.htm)。

1. 启动 Tableau Desktop 或 Tableau Prep Builder。
    
    如果这是您第一次启动 Tableau Desktop 或 Tableau Prep Builder，您可以选择开始 14 天免费试用 Tableau Prep Builder、下载 Tableau Desktop Free Edition，或激活 Tableau。
2. 单击“激活 Tableau”。
3. 在“激活 Tableau”屏幕上，单击“通过登录到服务器激活”，使用 基于登录名的许可证管理 登录并激活 Tableau。
4. 出现提示时，指定 Tableau Server 的 URL 以使用您的凭据登录。
5. 在您通过 Tableau Server 进行身份验证后，Tableau Desktop 和/或 Tableau Prep Builder 已激活并可以使用。
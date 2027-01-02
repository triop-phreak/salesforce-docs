---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e16d093b9e0acfb7f8626041b02040fbaf6549727a623e8bab503c4d83c6a687
title: 在 Tableau Resource Monitoring Tool (RMT) 中管理用户和身份验证
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/rmt-server-roles.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/rmt-server-roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f684a845f13db1cce753f6bb5b7177b2a94b62883f2afcacd3ca9414540c74d
description: Manage users, authentication, and server roles in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 在 Tableau Resource Monitoring Tool (RMT) 中管理用户和身份验证

安装 RMT 时，您将在配置期间创建管理员用户。该用户有权在 RMT Server 上执行所有任务。您可以稍后添加其他用户并指定他们能够执行哪些与 RMT 相关的任务。

## 添加本地用户

若要将用户添加到 RMT，请单击“管理”菜单并选择“用户”（如果您没有配置环境，此选项可能不可用）。

若要在 Resource Monitoring Tool 中添加新用户，请执行以下操作：

1. 从“**Admin**”菜单中，选择“Users”。
2. 单击“New User”。
3. 提供用户名、密码并应用服务器角色。
4. 单击“Save”。

## 添加委派用户

从版本 2023.1 开始，用户可以使用其域帐户凭据而不是使用本地存储在 RMT 中的单独密码进行身份验证。当配置了委派身份验证的用户登录 RMT 时，RMT 会将用户和他们输入的密码传递给计算机操作系统 (OS) 进行验证。

**注意：**从版本 2025.2 开始，您可以使用 PAM 身份验证进行委派身份验证。有关详细信息，请参见[Tableau Resource Monitoring Tool (RMT) 中基于 PAM 的身份验证](https://help.tableau.com/current/server-linux/zh-cn/rmt-admin-authentication-PAM.htm)。

若要在 Resource Monitoring Tool 中添加新的委派用户，请执行以下操作：

1. 从“**Admin**”菜单中，选择“Users”。
2. 单击“New User”。默认为本地用户。
3. 选择“操作系统（委派）”。
4. 提供一个用户名。
    
    确保_只_ 输入用户名。不要包括任何域。
    
    登录 RMT 时，用户将提供他们的标准网络密码，操 作系统将对此进行验证。
5. 选择用户应具有的服务器角色。有关服务器角色的更多详细信息，请参见下文。
6. 单击“Save”。

## 更改用户身份验证

使用 2023.1.0 或更高版本，您可以将现有用户从一种身份验证类型更改为另一种身份验证类型。若要更改现有用户的身份验证，请执行以下操作：

1. 单击“编辑”图标。
2. 选择所需的“身份验证模式”：
    - 如果您要更改为“操作系统（委派）”模式，只需要输入用户名（不带域）。用户将在登录时提供自己的密码。存储在 RMT 中的现有密码将被删除且无法恢复。
    - 如果您要更改为“RMT（本地）” 模式，则需要输入用户名和密码。用户名和密码由 RMT 存储在本地。
3. 确认为用户选择了“服务器角色”。
4. 单击**“保存”**保存所做的更改。

## Tableau Resource Monitoring Tool 中的服务器角色

Tableau Resource Monitoring Tool 具有各种服务器角色，您可以将这些角色分配给用户，以授予他们执行某些任务的权限。

下表列出了可用角色以及每个角色允许用户执行哪些操作：

| 服务器角色 | 角色描述 |
| --- | --- |
| 下载日志包 | 下载日志文件。 |
| 下载 TDS 文件 | 下载 **.tds** 文件。 |
| 生成计费报告 | 创建计费报告。 |
| 服务器/环境管理 | 具有更新所有配置的权限。 |
| 用户管理 | 创建和编辑用户。 |
| Webhook 管理 | 管理 Slack 通知设置。 |

### 排查身份验证问题

有关如何排查用户登录和身份验证问题的详细信息，请参见[用户身份验证疑难解答](https://help.tableau.com/current/server-linux/zh-cn/rmt-troubleshoot-user-signin.htm)。

## 此部分中的其他文章
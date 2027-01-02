---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 023e44b1cb0a87872b776e9f28a774b90bd4e38e050ae75dc2b8d0e50f126540
title: 为 Microsoft 共享邮箱配置 SMTP OAuth
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/config_smtp_oauth_ms.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/config_smtp_oauth_ms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c726496382d9241c6c99a3885149068e5750e0107ed940f4d9562a48f771e31d
description: Configure the SMTP server so Tableau Server can email admins and users about alerts and subscriptions.
---
[跳转到主要内容](#main-content)

# 为 Microsoft 共享邮箱配置 SMTP OAuth

从 Tableau Server 版本 2025.1.11 开始，您可以结合使用 SMTP 与 OAuth 发送电子邮件给服务器管理员告知有关系统故障的信息，并发送电子邮件给服务器用户告知有关已订阅视图和数据驱动型通知的信息。使用 OAuth 配置 SMTP 之后，完成用于配置通知的步骤（[配置服务器事件通知](https://help.tableau.com/current/server-linux/zh-cn/email.htm)），然后，当您启用或重新启动服务器时，它将触发一封电子邮件通知，该通知确认您已正确设置通知。

使用 OAuth 配置 SMTP 要求您重新启动 Tableau Server 服务。

## 支持 OAuth 的 SMTP

此示例说明如何配置 Tableau Server 以使用配置了 OAuth（客户端凭据）的 SMTP 代表 Microsoft 365 共享邮箱发送电子邮件。

免责声明：本文档简要概述了必要的外部配置步骤，但重点介绍 Tableau Server 中的配置。您负责正确配置外部共享邮箱。您可以在 [Microsoft 文档](https://learn.microsoft.com/en-us/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth#add-the-pop-imap-or-smtp-permissions-to-your-microsoft-entra-application "使用 OAuth 对 IMAP、POP、SMTP 应用程序进行身份验证")中找到详细说明。

### 在 Microsoft 中使用 OAuth 配置 SMTP 的外部步骤

您需要执行的外部配置步骤可能包括以下部分或全部：

1. 在 Microsoft Entra 中注册应用程序。步骤包括创建应用程序注册、添加 API 权限以及创建客户端密文：
2. 安装任何所需的 PowerShell 模块并连接。
3. 获取 Entra 应用程序服务主体。
4. 创建 Exchange Online 服务主体。
5. 创建共享邮箱（如果不存在）。
6. 为应用程序分配权限：“完全访问”（可选）和“代理发送”（必需）。
7. 启用 SMTP 身份验证

### 针对使用 Microsoft Office 365 的 SMTP OAuth 配置 Tableau Server

1. 在 Tableau Server 上启用 OAuth：
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.enabled -v true
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.oauth\_feature\_enabled -v true
2. 配置 SMTP：
    
    tsm configuration set -k svcmonitor.notification.smtp.server -v smtp.office365.com
    tsm configuration set -k svcmonitor.notification.smtp.ssl\_enabled -v true
3. 配置客户端凭据：
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_host -v login.microsoftonline.com
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_endpoint -v /oauth2/v2.0/token
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.scope -v https://outlook.office365.com/.default
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.tenant\_id -v \[TENANT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_id -v \[CLIENT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_secret -v \[CLIENT\_SECRET\]
    tsm configuration set -k svcmonitor.notification.smtp.from\_address -v \[SHARED\_MAILBOX\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.send\_account -v \[SHARED\_MAILBOX\_ID\]
4. 运行 `tsm pending-changes apply` 命令以应用更改。请参见[tsm pending-changes apply](https://help.tableau.com/current/server-linux/zh-cn/cli_pending-changes.htm#pending-changes-apply)。
5. 运行 `tsm email test-smtp-connection` 以查看和验证连接配置。请参见[tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/zh-cn/cli_email.htm#tsm)。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5a60dbccd3220ca183535224541386637297239c5770d76d6043bc4b8ee7634
title: Tableau Server 通知
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/perf_alerts.md
canonical_url: https://help.tableau.com/current/server/zh-cn/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b68fff729d1b266c9a5c01d2d8a6ab8c69021fa66ee8f6870af63e8772aefb7
description: Set up email notifications for disk space and process events on Tableau Server.
---
[跳转到主要内容](#main-content)

# Tableau Server 通知

您可以设置服务器磁盘空间不足电子邮件通知，或设置服务器进程停止或启动电子邮件通知。这些情况通常意味着存在紧迫的问题。

为了发送通知，Tableau Server 必须能够连接到邮件服务器，邮件服务器也称为简单邮件传输协议 (SMTP) 服务器。SMTP 服务器是您可以将出站电子邮件发送到的服务（它不处理传入电子邮件）。在配置通知之前，您必须先将 Tableau Server 配置为与 SMTP 邮件服务器通信。有关详细信息，请参见[配置 SMTP 设置](https://help.tableau.com/current/server/zh-cn/config_smtp.htm)。

配置了 SMTP 邮件服务器后，您可以设置用于监视服务器运行状况事件的通知。有关详细信息，请参见[配置服务器事件通知](https://help.tableau.com/current/server/zh-cn/email.htm)。
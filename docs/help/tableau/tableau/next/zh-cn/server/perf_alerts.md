---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2c91a35f014457707638be695351d40a54311228e9c3c4d9b03f0ced196221ef
title: Tableau Server 通知
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server/perf_alerts.md
canonical_url: https://help.tableau.com/v0.0/server/zh-cn/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 539f4ed9bb24553c12ca4dc4d597289ca32944e8c24c40145ead189d6bf0c0e6
description: Set up email notifications for disk space and process events on Tableau Server.
---
[跳转到主要内容](#main-content)

# Tableau Server 通知

您可以设置服务器磁盘空间不足电子邮件通知，或设置服务器进程停止或启动电子邮件通知。这些情况通常意味着存在紧迫的问题。

为了发送通知，Tableau Server 必须能够连接到邮件服务器，邮件服务器也称为简单邮件传输协议 (SMTP) 服务器。SMTP 服务器是您可以将出站电子邮件发送到的服务（它不处理传入电子邮件）。在配置通知之前，您必须先将 Tableau Server 配置为与 SMTP 邮件服务器通信。有关详细信息，请参见[配置 SMTP 设置](https://help.tableau.com/v0.0/server/zh-cn/config_smtp.htm)。

配置了 SMTP 邮件服务器后，您可以设置用于监视服务器运行状况事件的通知。有关详细信息，请参见[配置服务器事件通知](https://help.tableau.com/v0.0/server/zh-cn/email.htm)。
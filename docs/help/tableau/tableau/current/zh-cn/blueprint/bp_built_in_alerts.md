---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ec9555763c1ac49e7adfe633a8066bf15b8f7db03fc655ddc188b3ea28b18490
title: 内置通知
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/blueprint/bp_built_in_alerts.md
canonical_url: https://help.tableau.com/current/blueprint/zh-cn/bp_built_in_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d8b56d08830b83ea5bce287b10ae1a8bd7cac7c697768cf3c7e3f79635b072ce
description: Blueprint overview of built-in Tableau Server and Cloud alerts for process and service health.
---
[跳转到主要内容](#main-content)

# 内置通知

> [!TIP]
> 
> 此内容是T ableau Blueprint 的一部分，这是一个成熟度框架，允许您放大并改进组织使用数据来推动影响的方式。若要开始您的旅程，请参加我们的[评估](https://www.tableau.com/zh-cn/learn/webinars/tableaus-blueprint-self-assessment)。

## Tableau Server

如果 Tableau Server 进程关闭，则应用程序状态将降级甚至失败，具体取决于发生故障的进程。在安装和配置 ([Windows](https://help.tableau.com/current/server/zh-cn/install_config_top.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-cn/install_config_top.htm)) 期间，Tableau Server [配置了 SMTP 电子邮件服务器，](https://help.tableau.com/current/server/zh-cn/config_smtp.htm)以便根据指定的电子邮件分发列表发送[系统通知和故障通知](https://help.tableau.com/current/server/zh-cn/email.htm)。启用系统通知后，系统将通过电子邮件向您发送关于进程启动、停止和故障转移事件，以及驱动器空间限制的通知。请参阅下方的设置建议。

![用于配置服务器事件电子邮件通知的对话框。](/tableau/current/zh-cn/blueprint/zh-cn/Img/bp_built_in_alerts.png)

最佳做法建议：

在 Tableau 服务管理器中启用系统运行状况监视，以了解进程的启动、关闭和故障转移事件，并查看许可报告和磁盘空间。使用管理员的电子邮件分发组而不是个人的电子邮件地址来进行通知。如果您要使用 [Resource Monitoring Tool](https://help.tableau.com/current/server/zh-cn/rmt-intro.htm)，请保持阈值同步。

## Tableau Cloud

Tableau Cloud 站点管理员应订阅 [Salesforce 信任](https://status.salesforce.com/products/tableau)更新，以便在 Tableau 创建、更新或解决事件时，能够收到电子邮件或短信通知。您随时都可以访问 [Salesforce 信任](https://status.salesforce.com/products/tableau)页面查看系统状态。

对于数据提取刷新失败事件，Tableau Cloud 站点管理员应允许 Tableau Cloud 在其按计划执行的刷新未成功完成时，向数据源的所有者发送电子邮件。然后，数据源所有者可以选择单独退出其帐户设置。有关更多信息，请参阅[数据提取刷新失败时通知所有者](https://help.tableau.com/current/online/zh-cn/to_refresh_enable_emails.htm)。对于通过 Tableau Bridge 刷新的数据源，通知会有所不同。有关详细信息，请参见[“针对 Bridge 管理电子邮件通知”](https://help.tableau.com/current/online/zh-cn/to_bridge_alerts.htm)。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 309eab00cbb0c5992c29bec1020eaf66a3afe5e9338d4995828407a101a6b636
title: 快速开始：按计划刷新数据提取
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/qs_refresh_extracts.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/qs_refresh_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 586a1fd3b816ed6ea0f67d995e15e880fbda84446f84093e6368be1a1ab01737
description: "Quick start: refresh extracts on a schedule on Tableau Server."
---
[跳转到主要内容](#main-content)

# 快速开始：按计划刷新数据提取

对于连接到数据提取的已发布工作簿，您可以将服务器设置为按重复性计划刷新数据提取，以便所有连接到这些数据提取的工作簿始终显示最新数据。

若要计划刷新，您需要有管理员或数据所有者权限。

**注意：** 本主题适用于发布到 Tableau Server 的数据提取。对于 Tableau Cloud，刷新数据提取的方式取决于数据提取连接到的基础数据。有关详细信息，请参见[使数据保持最新](https://help.tableau.com/current/online/zh-cn/to_keep_data_fresh.htm)。

## 1 在服务器上设置计划

登录到服务器，转到“计划”页面，并单击**“新建计划”**。

![计划的数据提取刷新列表。](/tableau/current/zh-cn/server-linux/zh-cn/Img/refresh_extracts1.png)

Tableau 提供了一些刷新计划。您可以创建所需的其他计划。

## 2 启用计划的数据提取刷新和失败电子邮件

作为服务器或站点管理员，您可以启用计划以及数据提取刷新失败时的电子邮件通知。

选择“设置”，然后转到“常规”页面。

- 在“电子邮件通知”下，选择“计划刷新失败时向数据源和工作簿的所有者发送电子邮件”。
- 在“嵌入式凭据”下，将两个复选框都选中以允许发布者嵌入凭据和计划数据提取刷新。
    
    ![带有电子邮件通知和嵌入式凭据复选框的常规设置。](/tableau/current/zh-cn/server-linux/zh-cn/Img/refresh_extracts2.png)

## 3 发布包含数据提取的工作簿

在 Tableau Desktop 中，选择**“服务器”**\>**“发布工作簿”**。如果尚未登录到服务器，请登录。在**“将工作簿发布到 Tableau Server”**对话框中，单击**“计划与身份验证”**。在**“数据提取计划”**下，从列表中选择计划。

![用于将工作簿发布到 Tableau Server 的表单，其中包含设置刷新计划的选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/refresh_extracts3.png)

如果原始数据需要身份验证，则还需要选择您希望用户如何访问该数据。

## 4 监视刷新性能

可通过在**“状态”**页面上查看**“数据提取后台任务”**来监视计划任务。

![服务器状态项列表，包括数据提取的后台任务。](/tableau/current/zh-cn/server-linux/zh-cn/Img/refresh_extracts4.png)
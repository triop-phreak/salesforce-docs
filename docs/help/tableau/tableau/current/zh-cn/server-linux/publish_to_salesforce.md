---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5d4e087faab3fa84449fc6e1f0af9e647a1dd8e3115b76b69ef9e01d42c53c2
title: 将视图发布到 Salesforce
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/publish_to_salesforce.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/publish_to_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d5aa64a9d4e6be14d5cd8d3f16f4510397cf0af918cdc23e108b4f1cef73400f
description: Publish Tableau views to a Salesforce CRM Analytics app or Lightning page.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 将视图发布到 Salesforce

通过将视图发布到 CRM Analytics 应用或 Salesforce Lightning 页面，将您的视图从 Tableau Cloud 或 Tableau Server 直接引入 Salesforce 生态系统。

有关详细信息，请参见 Salesforce 帮助中的[将 Tableau 内容发布到 CRM Analytics](https://help.salesforce.com/s/articleView?id=sf.bi_publish_tableau_online.htm&language=en_US&type=5)。

## 先决条件

在 Salesforce 帮助中查看[先决条件](https://help.salesforce.com/s/articleView?id=sf.bi_tableauviews_setup_prereq.htm&type=5)的完整列表，包括所需的许可证、帐户设置和权限。

## 将视图发布到 Salesforce

选择一个或多个视图，包括仪表板、工作表和故事。然后，从 CRM Analytics 应用列表中选择一个您有权编辑或管理的目标。

1. 选择要发布到 Salesforce 导入到的视图。

**注意**：您一次最多可以选择 25 个视图发布到 Salesforce。

3. 对于“操作”，选择“发布到 Salesforce”。
4. 选择您要用于发布的 Salesforce 凭据。
5. 选择要发布到的目标应用。您只能查看您可以使用已登录的 Salesforce 用户编辑或管理的应用。
  
![“发布到 Salesforce”对话框，显示您可以从中选择的应用列表。](/tableau/current/zh-cn/server-linux/zh-cn/Img/publish-to-salesforce-dialog.png)  
9. 单击“发布”。

## 谁可以在 Salesforce 中查看已发布的视图？

当您将视图发布到 Salesforce 时，有权访问所选 CRM Analytics 应用或 Lightning 页面的任何人都可以看到内容存在。但是，只有使用现有 Tableau 权限登录的用户才能看到该视图。
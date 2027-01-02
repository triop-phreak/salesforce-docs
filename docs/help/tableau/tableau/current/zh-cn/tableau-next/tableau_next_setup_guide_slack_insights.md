---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f622266ac5a5204f5dc40487bcfc2b63ec6c9bcf7b692aed0f54c97e8a0c36f0
title: 步骤 5：设置和管理 Slack 和指标见解摘要
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/tableau-next/tableau_next_setup_guide_slack_insights.md
canonical_url: https://help.tableau.com/current/tableau-next/zh-cn/tableau_next_setup_guide_slack_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 13bd668c7a87a91e3e6ada9fd24db29ad0a05a66699b5b37cb06e073d6739ecd
description: "Step 5 of Tableau Next setup: set up Slack and metric insight summaries."
products:
  - Tableau Next
---
[跳转到主要内容](#main-content)

# 步骤 5：设置和管理 Slack 和指标见解摘要

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名为 Data 360。在此过渡期间，您可能会在我们的应用程序和文档中看到对 Data Cloud 的引用。虽然名称是新的，但功能和内容保持不变。

**谁来执行此步骤？**Tableau Next 管理员、Salesforce 管理员、Slack 管理员或 Slack 组织所有者

**关于此步骤：**虽然是可选的，但连接 Slack 和指标见解摘要可以让用户与 Slack 中 Tableau Next 指标的预览共享链接。

## 为 Tableau Next 启用 Slack 集成

**为什么：**通过 Slack 共享仪表板和指标。

**注意：**将 Slack 连接到 Salesforce 需要 Slack 组织所有者或管理员与 Salesforce 管理员协调。

怎么做

1. [将 Slack 连接到 Salesforce](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce)。
    
    1. 在 Slack 中：在 Slack 中请求 Salesforce 连接
    2. 在 Salesforce 中：在 Salesforce 中批准请求
    3. 在 Slack 中：在 Slack 中激活连接
2. 在 Tableau Next 中，单击“管理”，然后单击“设置”。
3. 在“General”（常规）页面上，确认该“Collaborate with Slack and Tableau Next”（使用 Slack 和 Tableau Next 协作）已启用。

了解更多信息：[为 Tableau Next 启用 Slack 集成](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)

## 启用指标见解摘要

**为什么：**指标见解摘要为用户提供有关他们所关注的 Tableau Next 指标的见解。

怎么做

1. 启用指标见解摘要
    
    1. 在 Tableau Next 中，单击“管理”，然后单击“设置”。
    2. 在“General”\*常规页面上，启用“Metric Insight Summaries”（指标见解摘要）。
2. 分配“关注 Tableau Next 指标”用户权限。
    
    1. 从“设置”中的“快速查找”框中，输入“用户”，然后选择“用户”。
    2. 选择一个用户。
    3. 单击“编辑”。
    4. 启用“关注 Tableau Next 指标”用户权限。
    5. 单击“保存”。

了解更多信息：[启用指标见解摘要](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)

## 您已经完成了！

恭喜！您已将 Tableau Next 和 Slack 连接起来，以便用户可以在工作流程中查看和共享指标及指标摘要。

_继续执行_[步骤 6：连接、转换和协调 Data Cloud 中的数据](https://help.tableau.com/current/tableau-next/zh-cn/tableau_next_setup_guide_data_cloud.htm)

## 资源

- [启用指标见解摘要](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)
- [为 Tableau Next 启用 Slack 集成](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)
- [将 Slack 连接到 Salesforce](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce)
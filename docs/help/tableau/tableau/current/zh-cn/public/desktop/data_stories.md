---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5110f57cb4d494b8f90e7545d08c78221f1eb1046bcd66f422b5ae0f3417c55
title: 创建 Tableau 数据故事（仅限英文）
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/data_stories.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/data_stories.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6d1be099355f1a9da70b4edc6f6da81e765cf312c012d941270841f9f2a73f7b
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 创建 Tableau 数据故事（仅限英文）

**Tableau 数据故事的重要变化**

Tableau 数据故事将于 2025 年 1 月 (2025.1) 在 Tableau Desktop、Tableau Cloud 和 Tableau Server 中停用。随着自然语言技术的进步，我们正在开发一种改进的界面，使您可以更轻松地提出数据问题并掌握变化。有关详细信息，请参见[由 Tableau AI 支持的 Tableau Pulse 如何重塑数据体验](https://www.tableau.com/zh-cn/blog/tableau-pulse-and-tableau-ai)。

如果您曾经编写过 Tableau 仪表板的执行摘要，您就会知道这可能很耗时。选择要分享的见解需要时间，而且每次更新数据时都必须重写摘要。Tableau 数据故事会在您的仪表板中自动生成叙述性见解，从而节省时间并呈现相关见解。当您探索仪表板中的可视化项时，数据故事 编写的故事会调整，让您更深入地研究数据并更快地识别关键见解。

从您已经在 Tableau 中工作的位置，您可以快速将“数据故事”对象添加到仪表板。您可以自定义故事中使用的术语和指标，因此 数据故事 采用的是您的企业使用的语言。

如今，您可以在使用 Tableau 的任何地方编写和查看 Tableau 数据故事。创建故事后，您还可以在 Tableau Mobile 中查看数据故事。但是，如果您导出仪表板（例如导出为 PDF），则不会包含数据故事。

## 了解数据故事如何处理数据

为了编写数据故事，Tableau 使用在您的 Tableau Cloud 或 Tableau Server 环境中托管的服务。当您[将 Tableau 数据故事添加到仪表板](https://help.tableau.com/current/public/desktop/zh-cn/data_stories_create.htm)或从仪表板查看数据故事时，Tableau 使用[云中的安全性](https://help.tableau.com/current/online/zh-cn/to_security.htm)和 [Tableau Server 中的安全性](https://help.tableau.com/current/server/zh-cn/security.htm)中概述的安全标准将关联的工作表数据发送到您登录的环境（即，您的 Tableau Cloud 站点或您的 Tableau Server 实例）。可以在使用 Tableau 的任何地方编写和查看数据故事。

## 了解如何编写数据故事

Tableau 数据故事由基于规则的模板化自然语言生成 (NLG) 提供支持。数据故事执行自动分析，以确定有关基础数据的相关且准确的事实 - 从基本计算到更高级的统计数据。为了编写故事，数据故事使用预定义语言模板库将这些事实合成为自然语言见解。数据故事在运行时处理这些模板，使用其连接到的 Tableau 工作表中的最新摘要数据。您可以利用[自定义语言功能](https://help.tableau.com/current/pro/desktop/zh-cn/data_stories_customize.htm)生成自己的语言模板、添加功能并定义业务规则，从而帮助您构建更相关和更有上下文关系的数据故事。

**注意：**数据故事不使用生成式人工智能、大型语言模型 (LLM) 或机器学习来撰写见解和故事。

## 为您的站点管理数据故事

Tableau 管理员可以选择 Tableau 数据故事是否可用于他们的站点。数据故事 默认开启。

1. 登录您的 Tableau 站点。
2. 从左侧的窗格中，选择**“设置”**。
3. 从**“常规”**选项卡中，滚动到**“数据故事的可用性”**部分。
4. 选择是要**打开**还是**关闭**数据故事。

**注意：**如果数据故事已关闭，则重新打开该功能会恢复仪表板中已有的数据故事。

## 此部分中的其他文章
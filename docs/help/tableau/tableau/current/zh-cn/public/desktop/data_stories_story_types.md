---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 685379b90c0dfd09186fb32e9464cca2aa2a6f85c7634a0b9b7a866f0cbd0ce8
title: 选择适用于您的 Tableau 数据故事的正确故事类型
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/data_stories_story_types.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/data_stories_story_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6cc30c41fe4bb28de4f676c882aab8c5ad053c860eedb251f744954c774a170
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 选择适用于您的 Tableau Desktop 数据故事的正确故事类型

**Tableau 数据故事的重要变化**

Tableau 数据故事将于 2025 年 1 月 (2025.1) 在 Tableau Desktop、Tableau Cloud 和 Tableau Server 中停用。随着自然语言技术的进步，我们正在开发一种改进的界面，使您可以更轻松地提出数据问题并掌握变化。有关详细信息，请参见[由 Tableau AI 支持的 Tableau Pulse 如何重塑数据体验](https://www.tableau.com/zh-cn/blog/tableau-pulse-and-tableau-ai)。

当您[将 Tableau 数据故事添加到仪表板](https://help.tableau.com/current/public/desktop/zh-cn/data_stories_create.htm)时，为您的数据选择正确的故事类型很重要。您是否需要关于一段时间内的趋势的故事？或者您是否需要关于正在比较的两个值的故事？为了帮助您讲述正确的故事，本主题描述了不同类型的故事，包括每种故事类型的示例。

## 连续

连续故事最适合分析一段时间内的趋势或进展。

当您创建一个连续故事时，它包括性能、细分、波动和趋势线的内容。该故事还包括使用多个维度的故事的贡献分析和相关性。若要使用连续故事，您的工作表必须有：

- 具有 1-10 个度量的 1 个维度
- 2 个维度和最多 3 个度量

以下示例是具有单个维度和多个度量的折线图的连续故事：

![带有连续故事示例的三个折线图](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_continuous.png)

## 离散

离散故事最适合比较值和了解每个值中数据的分布。创建离散故事时，该故事包括有关数据分布和分组或群集的内容。这个故事包括对使用多个维度的工作表的贡献分析。

当您想要执行以下操作时，请考虑使用离散故事：

- 了解销售报告中关键绩效指标 (KPI) 的驱动因素。
- 在数据发现过程中快速识别和了解异常值。
- 识别在执行审计时不容易在视觉上观察到的趋势。
- 立即发现复杂的利用率洞察以进行地理分析。
- 识别并指出关键关系，例如销售额和利润之间的关系。

若要使用离散故事，您的工作表必须有：

- 具有 1-10 个度量的 1 个维度
- 2 个维度和最多 3 个度量

以下示例是具有单个维度和两个度量的条形图的离散故事：

![带有离散故事示例的条形图](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_discrete.png)

## 整体百分比

整个百分比故事的最适合饼图。若要使用整体百分比故事，您的工作表必须有：

- 1 个维度
- 1 个度量

以下示例是使用具有单个维度和单个度量的饼图的整体百分比故事：

![具有整体百分比故事示例的饼图](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_percent.png)

## 散点图

散点图故事最适合了解两个度量之间的关系。创建散点图故事时，该故事包含有关两个度量之间的关系（回归）的内容。故事包括关于数据中存在的组（群集）的内容。

当您想要执行以下操作时，请考虑使用散点图故事：

- 找出两个度量之间的关系以识别影响（回归分析）。
- 识别和了解高于或低于所定义阈值的异常值。
- 分析您的数据的分布方式。

若要使用散点图故事，您的工作表必须有：

- 1 个维度
- 2 或 3 个度量

**注意：**当您创建散点图故事时，您选择的第一个度量被视为自变量，第二个度量是因变量。

以下示例是一个散点图故事，它使用具有单个维度和两个度量的散点图：

![带有散点图故事示例的散点图](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_scatter.png)
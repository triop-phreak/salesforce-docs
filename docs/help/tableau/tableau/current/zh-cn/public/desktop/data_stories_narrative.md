---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77a3d42a474ee12485d8a8d9dcc6e9dc8f93add34cc117d115d0a5fbd8b345a0
title: 配置 Tableau 数据故事设置：叙述
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/data_stories_narrative.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/data_stories_narrative.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2f28070d3768c89b8363e099b5d4fc1d3061c88a251314d1a881c94eb89eb96
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 配置 Tableau 数据故事设置：叙述

**Tableau 数据故事的重要变化**

Tableau 数据故事将于 2025 年 1 月 (2025.1) 在 Tableau Desktop、Tableau Cloud 和 Tableau Server 中停用。随着自然语言技术的进步，我们正在开发一种改进的界面，使您可以更轻松地提出数据问题并掌握变化。有关详细信息，请参见[由 Tableau AI 支持的 Tableau Pulse 如何重塑数据体验](https://www.tableau.com/zh-cn/blog/tableau-pulse-and-tableau-ai)。

您可以自定义 Tableau 数据故事的叙述设置。具体来说，您可以指定故事中分析细节的详细程度和级别，并且可以添加数据特有的术语。这些设置可帮助您编写使用正确语言的故事，并为您的仪表板提供正确的详细程度。

## 设置详细程度

详细程度指定故事中所写的长度和分析细节。如果您选择“高”，那么您的故事将具有更长的洞察力和更多的分析。如果您选择“低”，那么您的故事会更简洁，细节更少。

如果您允许查看者更改详细程度，则已发布仪表板的查看者可以更改“数据故事”对象中的详细程度。当您的仪表板被更广泛的受众群体使用时，这很有帮助，查看者希望从您的故事中获得不同程度的细节。

## 设置向下钻取

向下钻取包括两个维度，向下钻取描述与仪表板的每个维度关联的数字。

假设您有一个按产品类别列出每月销售额的仪表板。您的故事被配置为同时写入**“时间”**和**“类别”**维度。在这种情况下，这个故事包括对每个类别的洞察，描述了它在时间维度中和跨**时间**维度的表现。

通过设置向下钻取的最大数量，您可以控制故事中包含多少洞察。向下钻取洞察也根据分配给度量特征的含义进行排名。随着向下钻取次数的减少，性能最低的度量（被赋予不良含义的度量）将被淘汰。

## 添加维度术语

通过添加术语，您可以定义每个度量和维度在故事中的标记和引用方式。

1. [将 Tableau 数据故事添加到仪表板](https://help.tableau.com/current/public/desktop/zh-cn/data_stories_create.htm)。
2. 从仪表板中，单击“数据故事”对象左上角的“设置”图标。
3. 在“数据故事”对话框中，单击“叙述”选项卡。
4. 展开维度以查看它将如何以单数和复数形式书写。
5. 单击“添加术语”为您的故事添加另一个变体以用于描述您的维度。
6. 单击“保存”。

您的故事（随机）使用您在编写维度相关内容时添加的术语。

## 管理度量标签

与维度类似，您可以管理故事中用于度量的标签。

1. 在“叙述”选项卡中，展开度量以查看其标签。
2. 输入要用于度量的新标签。
3. 单击“保存”。
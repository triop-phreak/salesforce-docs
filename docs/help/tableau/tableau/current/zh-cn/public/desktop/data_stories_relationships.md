---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7109af140634dc4cb7a52a2b533e400405127fd3aa064a434b7ed26dcdb5dd8
title: 配置 Tableau 数据故事设置：关系
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/data_stories_relationships.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/data_stories_relationships.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5417c65aa9b71e7f9970b4e529b5b7d2f5f4090cb05d638b3cac2aef46a2679b
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 配置 Tableau 数据故事设置：关系

**Tableau 数据故事的重要变化**

Tableau 数据故事将于 2025 年 1 月 (2025.1) 在 Tableau Desktop、Tableau Cloud 和 Tableau Server 中停用。随着自然语言技术的进步，我们正在开发一种改进的界面，使您可以更轻松地提出数据问题并掌握变化。有关详细信息，请参见[由 Tableau AI 支持的 Tableau Pulse 如何重塑数据体验](https://www.tableau.com/zh-cn/blog/tableau-pulse-and-tableau-ai)。

“关系”设置允许您在具有多个度量的 Tableau 数据故事中分配度量之间的关系。若要配置关系，您的故事必须具有一个维度和多个度量。有关详细信息，请参见[在 Tableau 数据故事中创建自定义度量关系](https://help.tableau.com/current/public/desktop/zh-cn/data_stories_relationship_story.htm)。

有两种类型的关系：

- 实际与基准
- 当前/最近与上一期间

当您想知道自己的表现是高于还是低于绩效基准时，例如，在执行配额报告时，请使用“实际与基准”。这种类型的关系也有助于识别需要额外分析的数据点，因为它们明显高于或低于您的基准。若要使用“实际与基准”，您要比较的度量值必须具有相同的值类型。

当您想查看您的关键绩效指标 (KPI) 是否随时间增加、减少或保持一致时，请使用“当前/最近与上一期间”。若要使用“当前/最近与上一期间”，您必须使用离散故事类型。有关详细信息，请参见[选择适用于您的 Tableau Desktop 数据故事的正确故事类型](https://help.tableau.com/current/public/desktop/zh-cn/data_stories_story_types.htm)。

此外，您可以同时使用“实际与基准”以及“当前/最近与上一期间”关系。可视化项中不属于已配置关系的度量将写在单独的段落中。

## 为连续或离散故事创建“实际与基准”关系

当一个度量是其他度量的基准时，使用“实际与基准”关系。例如，您可以将实际销售额与销售目标进行比较，这样您的故事就可以写出关于您的表现是否超出目标的见解。当您使用这种类型的关系时，故事会移除不必要的内容并关注最重要的内容 – 将指标与其相关基准进行比较。

1. [将 Tableau 数据故事添加到仪表板](https://help.tableau.com/current/public/desktop/zh-cn/data_stories_create.htm)。
2. 从仪表板中，单击“数据故事”对象左上角的“设置”图标。
3. 在“数据故事”对话框中，单击“关系”选项卡。
4. 选中“实际与基准”框。
5. 首先，选择作为基准的度量。
6. 然后，选择要与基准进行比较的度量。
7. 单击“保存”。

## 创建“当前/最近与上一期间”关系

使用“当前/最近与上一期间”关系来比较两个度量在一段时间内的表现。例如，您可以比较两种产品，看看哪种产品在去年产生的收入最多。

1. [将 Tableau 数据故事添加到仪表板](https://help.tableau.com/current/public/desktop/zh-cn/data_stories_create.htm)。
2. 从仪表板中，单击“数据故事”对象左上角的“设置”图标。
3. 在“数据故事”对话框中，单击“关系”选项卡。
4. 选中“当前/最近与上一期间”框。
5. 首先选择上一期间的度量。
6. 然后，选择当前期间的度量。
7. 输入您正在测量的期间的标签，例如年份。
8. 选择要测量的期间数。
9. 单击“保存”。
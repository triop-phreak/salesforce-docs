---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0dfb272e31a2c8e4abc273fcd50814862a41417d9bd3d49744da8a846364d027
title: 配置 Tableau 数据故事设置：驱动因素
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/data_stories_drivers.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/data_stories_drivers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bea8f6ee783f4f86a34c66aa586bdb04be995b0e07d1ae98ffce667f11665368
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 配置 Tableau 数据故事设置：驱动因素

**Tableau 数据故事的重要变化**

Tableau 数据故事将于 2025 年 1 月 (2025.1) 在 Tableau Desktop、Tableau Cloud 和 Tableau Server 中停用。随着自然语言技术的进步，我们正在开发一种改进的界面，使您可以更轻松地提出数据问题并掌握变化。有关详细信息，请参见[由 Tableau AI 支持的 Tableau Pulse 如何重塑数据体验](https://www.tableau.com/zh-cn/blog/tableau-pulse-and-tableau-ai)。

假设您的月环比销售额大幅增长。是什么推动了销售额的增长？什么可能会减损（抵消）这些增加的销售额？在您的数据故事中设置驱动因素可以回答这些问题。

在数据故事中，驱动因素会影响总值。偏移量会从总值中减去。您将在离散故事和连续故事中找到有关驱动因素和抵消因素的洞察。这些洞察使您可以轻松准确地了解数据中发生了什么以及原因。

## 设置维度驱动因素

1. [将 Tableau 数据故事添加到仪表板](https://help.tableau.com/current/public/desktop/zh-cn/data_stories_create.htm)。
2. 从仪表板中，单击“数据故事”对象左上角的“设置”图标。
3. 在“数据故事”对话框中，单击“驱动因素”选项卡。
4. 从“维度驱动因素”部分，选择对您的分析影响最大的驱动因素类型：  
    对于“计数”，设置促成因素和抵消因素的最大数量。  
    对于“个别百分比”，设置写出个别促成因素和抵消因素的阈值。  
    对于“累积百分比”，根据促成因素和抵消因素的集体价值设置写出这些因素的阈值。
5. 单击“保存”。

## 了解维度驱动因素类型

- “计数”指定故事中调用的实体（促成因素者和抵消因素）的数量。例如，使用“计数”查看数据中的前三个促成因素和抵消因素。
- “个别百分比”设置一个阈值，高于该阈值的值将包含在您的故事中。例如，使用“个别百分比”来指定您只想写出占总值超过 5% 的实体。
- “累积百分比”置包括的实体合计占总值的百分比阈值。例如，使用“累积百分比”来指定您想要写出至少贡献了该总值 90% 的实体。在此示例中，实体按数量级写入，直到这些实体的累积值占总值的 90%。

## 使用次要促成因素

若要使用次要促成因素，您必须有第二个不是时间的维度。当您使用次要促成因素时，写出的每个驱动因素也都有关于其次要促成因素的详细信息和驱动因素。举例来说，如果您正在分析商店销售，则次要促成因素将是部门内的一个类。次要促成因素允许进行更深入的分析。但次要促成因素也可以包含大量信息，以适合您故事中的一个句子。

## 设置指标驱动因素

对于由其他子类度量组成的度量，驱动因素分析可以解释每个度量对顶级值的影响。例如，材料成本和运营成本会影响总成本。

若要使用指标驱动因素，您必须有多个度量用于指标分析。然后，您可以指定每个度量之间的关系。

1. [将 Tableau 数据故事添加到仪表板](https://help.tableau.com/current/public/desktop/zh-cn/data_stories_create.htm)。
2. 从仪表板中，单击“数据故事”对象左上角的“设置”图标。
3. 在“数据故事”对话框中，单击“驱动因素”选项卡。
4. 从“指标驱动因素”部分，首先选择作为另一个度量的子类的度量。
5. 然后，选择作为主要类别的度量。
6. 单击“保存”。

> [!TIP]
> 
> **提示：**详细程度也适用于驱动因素。通过更改故事的详细程度，您可以调整撰写洞察的方式。如果您使用高详细程度，那么您将在括号中看到更多信息。如果您使用低详细程度，那么您将获得关于驱动因素的更简洁的书面洞察。有关详细信息，请参见[配置 Tableau 数据故事设置：叙述](https://help.tableau.com/current/public/desktop/zh-cn/data_stories_narrative.htm)。

![单击数据故事对象中的“设置”图标、设置维度驱动因素、设置指标驱动因素和保存的动画。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_drivers.gif)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 235e5ceb9d937bbf2ab867f8d69418d6c83ef3107e397a614304fce7d8cd0cbd
title: 步骤 6：连接、转换和协调 Data Cloud 中的数据
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/tableau-next/tableau_next_setup_guide_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/zh-cn/tableau_next_setup_guide_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 70c5919f234d0ad59da8f08bc63b814387ecce2b46b36d456a74b5c6480268ff
description: "Step 6 of Tableau Next setup: connect, transform, and harmonize data in Data 360."
products:
  - Tableau Next
---
[跳转到主要内容](#main-content)

# 步骤 6：连接、转换和协调 Data Cloud 中的数据

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名为 Data 360。在此过渡期间，您可能会在我们的应用程序和文档中看到对 Data Cloud 的引用。虽然名称是新的，但功能和内容保持不变。

**谁来执行此步骤？**具有 Data Cloud 架构师权限集的任何用户。

**关于此步骤：**Tableau Next 依赖于 Data Cloud 中的数据。在能够使用 Tableau Next 中的所有功能之前，您需要具备可供操作的数据。但是，这些步骤不需要在设置过程中执行。

**注意：**Data Cloud 本身就是一个复杂而强大的产品。由于 Data Cloud 和 Tableau Next 无法在没有 Data Cloud 中的数据的情况下运行，因此列出了将数据添加到 Data Cloud 的一般步骤。此页面上的信息是概括性提供的，不足以用于实施。有关完整的详细信息和步骤，请参阅更详细的文档。

### 将数据引入 Data Cloud

**为什么：**若要开始使用 Data Cloud，您需要连接数据源。在数据摄取期间，数据以原始形式引入 Data Cloud 并存储在数据湖对象 (DLO) 中。

怎么做

1. [规划您的 Data Cloud 战略](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm)。
2. [连接数据](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm)。

了解更多信息：[了解 Salesforce 数据术语](https://help.tableau.com/current/online/zh-cn/tableau_next_sf_datacloud_terms.htm)

### 设置数据模型对象 (DMO)

**为什么：**创建、查看和管理数据模型对象 (DMO)。DMO 是 Data Cloud 的基础。在创建或使用 DMO 之前，请熟悉与 DMO 相关的定义、概念和资源。

怎么做

1. [准备和建模数据](https://help.salesforce.com/s/articleView?id=data.c360_a_prepare_and_model_data.htm)。
2. [创建、查看和管理 DMO](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm)。

## 创建语义模型

**为什么：**Tableau Semantics 是一个新的 Data Cloud 层，您可以在其中定义、管理和查询所有业务指标。Tableau Semantics 在 Data Cloud 的数据源之上运行，并为从 Data Cloud 获取数据的所有消费体验提供支持。它应用于您连接或摄取到 Data Cloud 中的所有数据源之上，并作为您所有消费层的单一真实来源。

怎么做

1. 在 Data Cloud 中的“Semantic Layer”（语义层）选项卡上，单击**“New Model”（新建模型）**。
2. 选择**“Start with a New Model”（从新模型开始）**，然后单击**“Next”（下一步）**。
3. 为语义模型选择数据对象。
4. 取消选择不想包含在语义模型中的任何字段。
5. 单击**“Next”（下一步）**，然后输入模型信息。
6. 为模型指定描述性名称和 API 名称，并输入可选描述。模型创建后不能更改 API 名称。
7. 单击**“Create”（创建）**。
8. 创建模型后，可以添加数据对象并更改定义。

了解更多信息：[在 Tableau Next 中创建语义模型](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_create.htm&type=5)

## 启用分析代理就绪性

**为什么：**可选，但对于 Concierge 为必需。执行此任务以验证模型的就绪情况，并将其标记为成熟并可供分析代理使用。

怎么做

1. 在 Data Cloud 中的“Semantic Layer”（语义层）选项卡上，通过单击其名称来选择相关的语义模型。
2. 在语义模型生成器中，单击剪贴板图标 ![剪贴板图标。](/tableau/current/zh-cn/tableau-next/zh-cn/Img/TabNext_Analytics_Agent_Readiness.png)。“Analytics Agent Readiness”（分析代理就绪性）屏幕将打开。
3. 阅读清单上的每一项。根据您自己的判断，选中每一项的复选框以确认语义模型符合推荐的标准。
4. 只有在选中所有框后，“启用”按钮才会激活。
5. 语义模型生成器会显示一个工具提示，指示允许分析代理基于此语义模型回答问题。

了解详细信息：[启用分析代理就绪性](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm)

## 您已经完成了！

恭喜！您已将数据引入 Data Cloud，设置了数据模型对象，并创建了语义模型以将业务上下文添加到您的数据中。

_继续执行_[步骤 7：构建 Tableau Next](https://help.tableau.com/current/tableau-next/zh-cn/tableau_next_setup_guide_build.htm)

## 资源

- 在 Data Cloud 中[连接数据](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm)
- 视频：[Data Cloud 快速入门指南](https://salesforce.vidyard.com/watch/FgGjA1fmzSzQR2o1u1UTmA?_gl=1*1mvf48h*_gcl_aw*R0NMLjE3NTc1NDMwMzUuQ2owS0NRand3NFRHQmhDS0FSSXNBRkxYbmRURDRDMi1kTE1RNFNPVW1GcW1YWTRDTU8wckxZTmh1U2VzUmRGdGZOX1lsb25rSUZVUFI5WWFBanZrRUFMd193Y0I.*_gcl_au*MjAwMzA0MzIxMC4xNzU2OTQxMDY1*_ga*OTM4NzQ1ODI0LjE3NTY5NDEwNjQ.*_ga_H6M98GGB18*czE3NTc1NTMzOTAkbzEzJGcxJHQxNzU3NTUzMzkxJGo1OSRsMCRoMA..)
- Trailhead：[面向系统管理员的 Data Cloud 设置](https://trailhead.salesforce.com/content/learn/modules/customer-360-audiences-for-admins)
- [开始使用 Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_product_considerations.htm)
- [Data Cloud 限制和指南](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm)
- Trailhead：[设置导航](https://trailhead.salesforce.com/content/learn/modules/starting_force_com/starting_tour)
- 工作表：[Data Cloud 清单和注意事项](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/Data_Cloud_Checklist.pdf) (pdf)

- [Data Cloud：连接器和集成](https://help.salesforce.com/s/articleView?id=data.c360_a_sources_targets.htm)（原生可用的连接器、连接器服务、集成和企业数据的完整列表）
- [设置和维护 Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up.htm)
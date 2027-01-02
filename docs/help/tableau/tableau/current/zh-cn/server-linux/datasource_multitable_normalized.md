---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b908cbdb2fe068d39a58dc6bf659a1ef3765dbbcb5a2be93f4851be8738df712
title: 使用关系进行多表数据分析
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/datasource_multitable_normalized.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/datasource_multitable_normalized.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 769f77f63f10006d442fbb0613892403136705b3e0f8167931c35ae47a147322
description: Use relationships to combine multiple tables for analysis without flattening them.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 使用关系进行多表数据分析

拖到数据源选项卡画布中的表使用关系。关系是在 Tableau 中合并数据进行分析的一种灵活方法。

将关系视为两个表之间的协定。当您使用这些表中的字段构建可视化项时，Tableau 会使用该协定引入数据，以构建具有适当联接的查询。

我们建议使用关系作为合并数据的第一种方法，因为它使数据准备和分析更加轻松直观。[仅在绝对需要时才使用联接](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_datamodel_faq.htm#can-i-use-joins-between-logical-tables)。在这个时长 5 分钟的视频中详细了解创建关系的基础知识。

**注意**：本视频中显示的用于编辑关系的界面与当前版本略有不同，但具有相同的功能。

在以下 Tableau 博客文章中详细了解关系的工作方式：

- [关系，第 1 部分：在 Tableau 中引入新的数据建模](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [关系，第 2 部分：提示和技巧](https://www.tableau.com/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [关系，第 3 部分：跨多个相关表提出问题](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

另请参见 [Action Analytics](https://action-analytics.com/library/) 中有关关系的视频播客，例如[为什么 Tableau 发明了关系？](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/)单击 [Library（库）](https://action-analytics.com/library/)中的“Video Podcast”（视频播客）以查看更多信息。

在 Tableau 版本 2024.2 及更高版本中，Tableau 数据模型支持多事实分析和通过多事实关系共享维度。有关详细信息，请参见[关于多事实关系数据模型](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_mfr_multiple_base_tables.htm)、[何时使用多事实关系模型](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_mfr_when_to_use.htm)和[构建多事实关系数据模型](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_mfr_build.htm)。

您是否正在构建新的数据源和工作簿？

将表拖到“数据源”页面画布以开始构建数据源。

数据源可以由单个表组成，该表包含分析所需的所有维度和度量字段...

![采用单表分析的数据模型。](/tableau/current/zh-cn/server-linux/zh-cn/Img/data_model_singletableanalysis.gif)

或者，您可以通过拖出更多表并定义它们的关系来创建多表数据源...

![在数据源窗格上创建数据关系。](/tableau/current/zh-cn/server-linux/zh-cn/Img/data_model_createrelationship.gif)

观看这个有关开始使用关系的视频（时长 1 分钟）。

**注意**：本视频中显示的用于编辑关系的界面与当前版本略有不同，但具有相同的功能。

有关使用关系的详细信息，请参见[关联您的数据](https://help.tableau.com/current/pro/desktop/zh-cn/relate_tables.htm)、[关系与联接有何不同](https://help.tableau.com/current/server-linux/zh-cn/datasource_relationships_learnmorepage.htm)、[“Tableau 数据模型”](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_datamodel.htm)以及 [创建和定义关系](https://help.tableau.com/current/pro/desktop/zh-cn/relate_tables.htm#create-and-define-relationships)。

有关详细信息，请参见[数据源和分析的变化](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_datamodel_whatschanged.htm)以及[有关关系、数据模型和数据源的问题](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_datamodel_faq.htm)。

是否正在打开较旧的工作簿或数据源？

当您在 2020.2 中打开 2020.2 之前的工作簿或数据源时，数据源将在画布中显示为单个逻辑表，名称为“迁移的数据”或原始表名称。数据将会保留，并且您可以像以前那样继续使用工作簿。

![如果数据源包含多个联接或合并的表，则会显示名为“迁移的数据”的单个逻辑表。](/tableau/current/zh-cn/server-linux/zh-cn/Img/data_model_migrated_data.gif)

若要查看构成单个逻辑表的物理表，请双击该逻辑表，在物理层中将其打开。您将看到其基础物理表，包括联接和并集。

有关详细信息，请参见[数据源和分析的变化](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_datamodel_whatschanged.htm)以及[有关关系、数据模型和数据源的问题](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_datamodel_faq.htm)。

## 此部分中的其他文章
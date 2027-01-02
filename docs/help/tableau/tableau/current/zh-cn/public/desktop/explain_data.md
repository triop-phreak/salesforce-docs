---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 33f51628d88e0d0af0fd45d78d5395f4fcb92aa26a60f3f9cf8c502484845b00
title: 使用“数据解释”功能更快地发现见解
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/explain_data.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/explain_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d725bb3ec27a6d673a07702edaa145560fdd58cc281b8fe9c47db405069d6b06
description: Use Explain Data to inspect marks and uncover outliers and correlations in a viz.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 使用“数据解释”功能更快地发现见解

在浏览数据时，“数据指南”中的“数据解释”功能可帮助检查、发现和深入了解可视化项中的标记。您可以使用“数据解释”功能来分析仪表板、工作表或选定的标记，以找出基础数据中可能的异常值和相关性。“数据解释”功能会生成统计模型，并针对可视化项中的单独标记提出可能的解释，包括当前视图中未使用的数据源中的潜在相关数据。

有关运行“数据解释”功能和探索解释的信息，请参见[“数据解释”功能入门](https://help.tableau.com/current/public/desktop/zh-cn/explain_data_basics.htm)。

**注意**：本主题介绍了“数据解释”功能在 Tableau 2021.2 及更高版本中的工作方式。如果您有以前版本的 Tableau，请阅读[“数据解释”功能版本 2021.1 帮助](https://help.tableau.com/v2021.1/pro/desktop/zh-cn/explain_data.htm "Tableau 版本 2021.1 中此帮助主题以前版本的链接")中的此主题。

在构建不同的视图时，使用“数据解释”功能作为出发点来帮助您更深入地探索数据并提出更好的问题。有关详细信息，请参见[“数据解释”功能如何帮助增强您的分析](#How)。有关哪些特征使数据源与“数据解释”功能一起使用更有趣的信息，请参见[使用“数据解释”功能的要求和注意事项](https://help.tableau.com/current/public/desktop/zh-cn/explain_data_requirements.htm)。

## 访问“数据解释”功能

默认情况下在站点级别启用“数据解释”功能。服务器管理员 (Tableau Server) 和站点管理员 (Tableau Cloud) 可以控制“数据解释”功能是否可用于站点。有关详细信息，请参见[为站点禁用或启用“数据解释”功能](https://help.tableau.com/current/public/desktop/zh-cn/explain_data_enable.htm)。

可以编辑工作簿并具有工作簿的“运行数据解释”权限能力的作者可以在编辑模式下运行“数据解释”功能。 所有具有运行“数据解释”功能能力的用户都可以在 Tableau Cloud 和 Tableau Server 中以查看模式运行“数据解释”功能。

在站点管理员允许的情况下，解释可以通过电子邮件或 Slack 以查看模式与其他 Tableau Cloud 和 Tableau Server 用户共享。有关详细信息，请参见[配置 Tableau 以允许用户通过电子邮件和 Slack 共享解释](https://help.tableau.com/current/public/desktop/zh-cn/explain_data_control_access.htm#ConfigureSlackEmail)。

作者可以使用“数据解释设置”来控制在“数据指南”窗格中显示哪些解释类型。

有关控制对“数据解释”功能、解释类型和字段的访问的信息，请参见[控制对“数据解释”功能的访问](https://help.tableau.com/current/public/desktop/zh-cn/explain_data_control_access.htm)。

## “数据解释”功能如何帮助增强您的分析

“数据解释”功能是一种工具，用于发现和描述数据中的关系。它无法告诉您导致关系的原因或如何解释数据。**您是数据的专家。**在帮助您决定哪些特征对于使用不同视图进一步探索可能很有趣时，您的领域知识和直觉非常关键。如需了解相关信息，请参见[“数据解释”功能的工作原理](https://help.tableau.com/current/public/desktop/zh-cn/explain_data_explained.htm)以及[使用“数据解释”功能的要求和注意事项](https://help.tableau.com/current/public/desktop/zh-cn/explain_data_requirements.htm)。

有关“数据解释”功能的工作原理以及如何使用“数据解释”功能来增强分析的详细信息，请参见以下 Tableau 会议演示文稿：

- [From Analyst to Statistician: Explain Data in Practice（从分析师到统计师：“数据解释”功能实际运用，1 小时）](https://www.tableau.com/zh-cn/events/tc/2019/analyst-statistician-explain-data-practice)
- [Leveraging Explain Data（利用“数据解释”功能，45 分钟）](https://www.tableau.com/zh-cn/events/tc/2019/leveraging-explain-data)

## 此部分中的其他文章
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 93ebc6190d2a889dc254b129486d81934964129165f2dddc19f6ba24fb8dfda0
title: “数据解释”功能入门
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/explain_data_basics.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/explain_data_basics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc50a071932895f0daca1a1ce06be7966cb49014eb5507eebfb4cfa31de0cd99
description: Get started running Explain Data on a dashboard, sheet, or mark.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# “数据解释”功能入门

当您在可视化项中探索标记时，在分析流程中使用“数据解释”功能。“数据指南”窗格打开时，“数据解释”功能会自动运行，并根据当前选择（仪表板、工作表或标记）进行更新。

<table style="margin-left: 0; margin-right: auto; width: 100%"><colgroup><col style="width: 350px;"><col style="width: 350px;"></colgroup><tbody><tr><td class="table--plain"><p style="font-weight: bold;">使用“数据解释”功能</p><ul><li><a href="#RunExD" class="xref">在仪表板、工作表或标记上运行“数据解释”功能</a></li><li><a href="#Drill" class="xref">深入解释</a></li><li><a href="#ViewFields" class="xref">查看分析的字段</a></li><li><a href="#TermsToKnow" class="xref">解释中的术语和概念</a></li><li><a href="https://help.tableau.com/current/public/desktop/zh-cn/explain_data_explanation_types.htm">解释类型</a></li></ul></td><td class="table--plain"><p style="font-weight: bold;">作者工作簿和控制访问权限</p><ul><li><a href="https://help.tableau.com/current/public/desktop/zh-cn/explain_data_requirements.htm" target="_blank">使用“数据解释”功能的要求和注意事项</a></li><li><a href="https://help.tableau.com/current/public/desktop/zh-cn/explain_data_control_access.htm" target="_blank">更改“数据解释”功能设置（仅限作者）</a></li><li><a href="https://help.tableau.com/current/public/desktop/zh-cn/explain_data_control_access.htm" class="xref">控制对“数据解释”功能的访问</a></li><li><a href="https://help.tableau.com/current/public/desktop/zh-cn/explain_data_enable.htm" class="xref">为站点禁用或启用“数据解释”功能</a></li><li><a href="https://help.tableau.com/current/public/desktop/zh-cn/explain_data_explained.htm" class="xref">“数据解释”功能的工作原理</a></li></ul></td></tr></tbody></table>

## 在仪表板、工作表或标记上运行“数据解释”功能

以下是在 Tableau Desktop、Tableau Cloud 和 Tableau Server 中运行“数据解释”功能的基本步骤：

1. 打开仪表板或工作簿中的工作表。
2. 在视图工具栏中，选择“数据指南”![“数据网格”图标](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_guide_icon.png)打开“数据指南”窗格。
3. 如果您打开仪表板，“数据解释”功能将对其进行异常值分析。  
      
    ![检测到的异常值显示在仪表板的“数据指南”中](/tableau/current/zh-cn/public/desktop/zh-cn/Img/explaindata_dg_dashboard.png)  
      
    如果您在仪表板中选择了一个工作表，“数据解释”功能会针对异常值分析该工作表中的标记。  
      
    ![“数据解释”功能对于所选工作表的详细解释。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/explaindata_dg_sheet.png)  
      
    如果您在仪表板中选择了一个标记，“数据解释”功能会专门分析该标记进行解释。  
      
    ![“数据解释”功能对于所选标记的详细解释。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/explaindata_dg_mark.png)  
      
    当您选择相应的解释时，正在解释的标记会在可视化项中突出显示。

或者，您可以在可视化项中选择一个标记，将光标悬停在该标记上。在工具提示菜单中，选择**“数据指南”**![“数据网格”图标](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_guide_icon.png)。  
  
![标记工具提示的图像，其中选择了“数据指南”图标](/tableau/current/zh-cn/public/desktop/zh-cn/Img/explaindata_tooltip_dg2.png)

在 Tableau Public 中，选择工具提示菜单中的灯泡以运行“数据解释”功能。  
  
![单击标记工具提示菜单中的灯泡图标以运行“数据解释”功能。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/explaindata_tooltip_button.png)  
  
“数据指南”窗格中显示了对已分析标记值的可能解释。选择不同的解释名称以展开详细信息并开始探索。

### 查看解释所需的“数据解释”功能权限

如果您看到检测到的异常值带有联系可视化项所有者的提示，这是因为您需要权限来查看这些类型的解释。选择所有者姓名，转到包含其电子邮件地址的 Tableau 内容页面。请与所有者联系，要求他们授予您对工作簿或视图的“数据解释”功能权限。

如果您是工作簿的所有者，有关设置权限的详细信息，请参见[控制谁可以使用“数据解释”功能以及他们可以看到什么](https://help.tableau.com/current/public/desktop/zh-cn/explain_data_control_access.htm#Control)。

### 有关使用“数据解释”功能的提示

- 不能选择多个标记进行相互比较。
- 视图必须包含使用 SUM、AVG、COUNT、COUNTD 或 AGG（计算字段）聚合的标记。
- 当“数据解释”功能无法分析选定的标记类型时，会显示一条消息来说明原因。有关详细信息，请参见[“数据解释”功能不可用的情况](https://help.tableau.com/current/public/desktop/zh-cn/explain_data_requirements.htm#NotAvailable)。
- 所分析的数据必须从单个主数据源中提取。“数据解释”功能不适用于混合数据源或多维数据集数据源。
- 有关哪些特征使数据源与“数据解释”功能一起使用更有趣的信息，请参见[使用“数据解释”功能的要求和注意事项](https://help.tableau.com/current/public/desktop/zh-cn/explain_data_requirements.htm)。

## 深入解释

1. 在“数据指南”窗格中，选定标记解释名称以查看更多详细信息。
    
    选择解释以展开或收缩其详细信息。
2. 滚动以查看更多解释详细信息。
3. 将鼠标悬停在解释中的图表上可查看有关不同数据点的详细信息。选择“打开”![“打开视图”图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/explaindata_openviewicon.png) 图标以查看可视化项的更大版本。
    
    打开视图进行编辑的 Creator 或 Explorer 可以选择“打开”![“打开视图”图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/explaindata_openviewicon.png) 图标以将可视化项作为新工作表打开，并进一步探索数据。
    
    **注意**：具有编辑权限的 Creator 和 Explorer 也可以控制“数据解释”功能设置。有关详细信息，请参见[控制对“数据解释”功能的访问](https://help.tableau.com/current/public/desktop/zh-cn/explain_data_control_access.htm)。
4. 将鼠标悬停在帮助图标 ![“数据解释”功能帮助图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/explaindata_helpicon.png) 上以查看解释的工具提示帮助。选择帮助图标 ![“数据解释”功能帮助图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/explaindata_helpicon.png) 使工具提示保持打开。选择**“了解更多”**链接以打开相关帮助主题。

## 查看分析的字段

1. [在仪表板、工作表或标记上运行“数据解释”功能](#RunExD)。
2. 在“数据指南”窗格中的**“浏览其基础值”**下，选择目标度量名称。  
    ![关于所分析标记的“数据解释”功能详细信息，其中突出显示的文本描述了高于预期的行程距离总值 8,800。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/explaindata_viewfields1.png)
3. 选择窗格底部的_字段数_链接。  
    ![关于所分析标记的“数据解释”功能详细信息，其中突出显示的文本为“23 个字段中的 14 个”。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/explaindata_viewfields2.png)

作者可以选择打开“解释数据设置”来控制在分析中包括哪些字段。有关详细信息，请参见[“更改用于统计分析的字段”](https://help.tableau.com/current/public/desktop/zh-cn/explain_data_lm_status.htm#IncludeExcludeFields)。

## 解释中的术语和概念

以下术语和概念经常出现在解释中。您可能会发现在使用“数据解释”功能的上下文中熟悉它们的含义会很有帮助。

什么是标记？

标记是一个可选择的数据点，它汇总了数据中的一些基础记录值。标记可以由单个记录或聚合在一起的多个记录组成。Tableau 中的标记可采用多种不同的方式显示，例如线条、形状、条形和单元格文本。

Tableau 根据视图中字段的交集获取构成标记的记录。

**已分析标记**是指“数据解释”功能分析的仪表板或工作表中的标记。

有关标记的详细信息，请参见[标记](https://help.tableau.com/current/pro/desktop/zh-cn/view_parts.htm#Marks)。

预期意味着什么？

标记的预期值是可视化项中基础数据的预期值范围中的中值。预期范围是统计模型为已分析标记预测的第 15 个和第 85 个百分位数之间的值范围。Tableau 每次对选定标记运行统计分析时都会确定预期范围。

如果预期值摘要显示标记_低于预期_或_高于预期_，则意味着聚合的标记值不在统计模型针对标记预测的值的范围内。如果预期值摘要显示标记_略低于_或_略高于_预期，或_在自然偏差范围内_，则意味着聚合的标记值在预测标记值的范围内，但为该值范围内的较低值或较高值。

有关详细信息，请参见[什么是预期范围？](https://help.tableau.com/current/pro/desktop/zh-cn/explain_data_explained.htm#ExpectedRangeLM)

什么是维度和度量？

数据库中的每个列名称都是一个字段。例如，“产品名称”和“销售额”各自都是字段。在 Tableau 中，对数据进行分类的“产品名称”等字段称为维度；具有可量化数据的字段（如“销售额”）称为度量。默认情况下，当您将度量拖到视图中时，Tableau 会聚合度量。

一些解释描述了基础记录值和这些值的聚合如何影响已分析标记的值。其他解释可能会提到已分析标记跨维度的值分布。

当您在标记上运行“数据解释”功能时，分析会考虑数据源中未在视图中呈现的维度和度量。这些字段称为未可视化维度和未可视化度量。

有关维度和度量的详细信息，请参见[维度和度量](https://help.tableau.com/current/pro/desktop/zh-cn/datafields_typesandroles.htm)。

什么是聚合？

聚合是一个汇总值或总计值。每当您将度量拖到“行”、“列”、“标记”卡选项或视图上时，Tableau 都会自动应用聚合，例如 SUM 或 AVG。例如，度量显示为 SUM(Sales) 或 AVG(Sales) 以指示度量的聚合方式。

若要使用“数据解释”功能，可视化项使用的度量必须是使用 SUM、AVG、COUNT、COUNTD 或 AGG 聚合的。

有关聚合的详细信息，请参见 [Tableau 中的数据聚合](https://help.tableau.com/current/pro/desktop/zh-cn/calculations_aggregation.htm)。

什么是记录值？

记录是数据库表中的一行。一行包含与每个字段对应的值。在此示例中，“类别”、“产品名称”和“销售额”是字段（或列）。“家具”、“落地灯”和“96 美元”是值。

<table class="table--plain" style="width: 360px"><colgroup><col style="width: 120px;"><col style="width: 120px;"><col style="width: 120px;"></colgroup><tbody><tr><td style="font-weight: bold;">类别</td><td style="font-weight: bold;">产品名称</td><td style="font-weight: bold;">销售额</td></tr><tr><td>家具</td><td>落地灯</td><td>96.00 美元</td></tr></tbody></table>

什么是分布？

分布是数据的所有可能值（或区间）的列表。它还指示每个值出现的频率（出现频率）。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bdf76f3974008535b4a4253d40bf6f7fab8aa2378c85fa81c859647575cf6bfe
title: 在 Tableau 数据故事中创建自定义度量关系
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/data_stories_relationship_story.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/data_stories_relationship_story.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 74089d0ff259109c5a02707ac33aa1b3c954491e3c0ace483d93ef0c07d2ddac
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 在 Tableau 数据故事中创建自定义度量关系

**Tableau 数据故事的重要变化**

Tableau 数据故事将于 2025 年 1 月 (2025.1) 在 Tableau Desktop、Tableau Cloud 和 Tableau Server 中停用。随着自然语言技术的进步，我们正在开发一种改进的界面，使您可以更轻松地提出数据问题并掌握变化。有关详细信息，请参见[由 Tableau AI 支持的 Tableau Pulse 如何重塑数据体验](https://www.tableau.com/zh-cn/blog/tableau-pulse-and-tableau-ai)。

您可以在 Tableau 数据故事中创建关系故事，以查看数据与另一组数据的比较情况。若要构建关系故事，您必须至少有两个度量和一个维度。您要比较的数据通常分组为一列数据，名称为“年”或“月”，其值为“2022”或“三月”。

您可以[创建一个简单计算字段](https://help.tableau.com/current/pro/desktop/zh-cn/calculations_calculatedfields_formulas.htm)以将 2022 年与 2021 年（或三月与二月）分开，以便您可以比较关系故事中的两个时间段。  
  

1. 从要在数据故事中使用的工作表开始。
2. 单击“分析”，并选择“创建计算字段”。
3. 创建一个计算字段，例如“当前期间”。  
      
    ![计算字段如下： If DATETRUNC ('year', \[Year\])= {MAX(DATETRUNC('year', \[Year\]))} THEN \[Number of Records\] END](Img/data_stories_calcfield_current.png)

> [!TIP]
> 
> **提示：**遵循此处显示的计算字段的结构，但替换为您自己的维度或度量名称（橙色文本）。  

1. 创建一个计算字段，例如“上一期间”。  
      
    ![计算字段如下： If DATETRUNC ('year', \[Year\])= DATEADD('year', -1, {MAX(DATETRUNC('year', \[Year\]))}) THEN \[Number of Records\] END](Img/data_stories_calcfield_previous.png)

1. 将新度量拖到“详细信息”标记上。
2. 从您的仪表板中，单击故事并将两个新度量添加到您的数据故事中。  
      
    ![“数据故事”对话框打开到包含可用维度和度量的“字段”选项卡。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_calcfield_addnew.png)

1. 从仪表板中，单击“数据故事”对象左上角的“设置”图标。
2. 在“数据故事”对话框中，单击“关系”选项卡。
3. 使用两个自定义度量设置关系故事。  
      
    ![“数据故事设置”对话框打开到“关系”选项卡。“当前/最近与上一期间”框已选中。相关的度量为 SUM(Previous Period) 和 SUM(Current Period)。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_set_relationship.png)

1. 单击“保存”。

您的故事现在编写了用于比较自定义度量的语句。
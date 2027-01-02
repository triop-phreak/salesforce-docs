---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 727878013ecd7c1fbe91cf6cb9e7e9998042ef8661b5c29c25aab5c9cea894ea
title: 在 Tableau 数据故事中使用表计算
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/data_stories_table_calculation.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/data_stories_table_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 82e8669a4b399db03d1ada9304b4485d4d7d9f6eab9312cc89daef8dcc2bfdb3
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 在 Tableau 数据故事中使用表计算

**Tableau 数据故事的重要变化**

Tableau 数据故事将于 2025 年 1 月 (2025.1) 在 Tableau Desktop、Tableau Cloud 和 Tableau Server 中停用。随着自然语言技术的进步，我们正在开发一种改进的界面，使您可以更轻松地提出数据问题并掌握变化。有关详细信息，请参见[由 Tableau AI 支持的 Tableau Pulse 如何重塑数据体验](https://www.tableau.com/zh-cn/blog/tableau-pulse-and-tableau-ai)。

除了用于创建表计算的度量之外，您还可以将“表计算”用作 Tableau 数据故事中的度量。

1. 从“标记”卡中，单击字段右侧以打开菜单，然后单击“快速表计算”。  
      
    ![右键单击“标记”卡中的字段时打开的菜单。“快速表计算”处于选定状态。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_quick_tablecalc.png)

1. 创建表计算后，将其拖到“数据”窗格中的“度量”并重命名。  
      
    ![将计算从功能区拖到“数据”窗格的动画。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_tablecalc_1.gif)

1. 将您的原始度量（例如，销售额）拖回“行”功能区，然后将您的新计算（例如，销售额总和）拖到“工具提示”中。您的可视化项可能保持不变，但您现在可以访问新度量。  
      
    ![将度量拖到功能区的动画。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_tablecalc_2.gif)

1. 转到您的仪表板并将“数据故事”对象拖到仪表板上。创建故事时会出现这两种度量。
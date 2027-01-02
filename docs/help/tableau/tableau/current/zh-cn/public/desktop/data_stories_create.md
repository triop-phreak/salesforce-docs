---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 49956a63be2f1dfe838bf4f106ac0e6dfdcd11537876df454fdd30491e804af4
title: 将 Tableau 数据故事添加到仪表板
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/data_stories_create.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/data_stories_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 032b0963c29c2cd3ba2d23399aadf78f0a3a1c6d3070a9dbdb505e6201ae61a5
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 将 Tableau 数据故事添加到仪表板

**Tableau 数据故事的重要变化**

Tableau 数据故事将于 2025 年 1 月 (2025.1) 在 Tableau Desktop、Tableau Cloud 和 Tableau Server 中停用。随着自然语言技术的进步，我们正在开发一种改进的界面，使您可以更轻松地提出数据问题并掌握变化。有关详细信息，请参见[由 Tableau AI 支持的 Tableau Pulse 如何重塑数据体验](https://www.tableau.com/zh-cn/blog/tableau-pulse-and-tableau-ai)。

[创建仪表板](https://help.tableau.com/current/pro/desktop/zh-cn/dashboards_create.htm)后，您可以将“数据故事”对象添加到仪表板，以显示以自然语言编写的可视化项的相关见解。目前，Tableau 数据故事仅以英文编写，并在 Tableau Cloud、Tableau Server（版本 2023.1 及更高版本）和 Tableau Desktop 中提供。创建数据故事时没有数据大小限制。但是，如果它试图分析大量数据，故事生成会在 45 秒后超时。我们建议使用具有 1,000 个或更少数据点的可视化项的数据故事。

**注意：**Tableau 数据故事会在弹出窗口中打开，因此请务必允许弹出窗口。如果您使用全屏模式，则数据故事可以在新标签页中打开。

1. 将“数据故事”对象拖到您的 Tableau 仪表板中。将工作表添加到仪表板以使用 Tableau 数据故事（如果尚未这样做）。  
    ![仪表板编辑窗格中带有打开书本图标的“数据故事”对象](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_story_object.png)
2. 在“数据故事”对话框中，首先选择要编写的工作表来配置您的故事。当您单击**“下一步”**时，Tableau 会将所有关联的工作簿数据发送到您登录的 Tableau Cloud 或 Tableau Server 实例。  
    ![使用选项配置窗格以选择要编写的工作表](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_story_configure_view.png)
3. 选择要包含在故事中的维度和度量。  
    ![使用选项配置窗格，以拖放要包含在故事中的维度和度量](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_story_configure_field.png)
4. 选择对您的数据描述最为贴切的故事类型：  
    ![使用选项配置窗格，以选择最适合您的数据的故事类型：离散、连续、整体百分比或散点图](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_story_configure_story.png)  
    “离散”最适合用于名称或日期等定性值，例如条形图或柱形图。  
    “连续”最适合随时间变化的定量值，例如折线图中绘制的值。  
    “整体百分比”最适合整体的比例，例如饼图。  
    “散点图”最适合数值之间的关系，例如散点图。
5. 单击“完成”。

要若通过单击可视化项上的不同部分来筛选您的数据故事，请打开可视化项上的菜单，并单击“用作筛选器”。

生成故事后，单击“数据故事”对象顶部的“设置”以获得可帮助您个性化和情境化故事的引导式体验。有关详细信息，请参见[配置 Tableau 数据故事的设置](https://help.tableau.com/current/public/desktop/zh-cn/data_stories_configure_edit.htm)。  

**注意：**如果您在 Tableau 数据故事中遇到差异（举例来说，如果您的故事中的数字与您的可视化项中的不同），这可能是由您的可视化设置方式引起的。尝试在不同的工作表上创建新的可视化项，然后使用[使用隐藏工作表](https://help.tableau.com/current/public/desktop/zh-cn/data_stories_more_data.htm#Use)技术添加新的数据故事以发现潜在问题。
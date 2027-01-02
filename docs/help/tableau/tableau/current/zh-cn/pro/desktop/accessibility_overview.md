---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bee6d9061d5e4fc2e854017d998e100dcdb4de51239b360e7a8591cc2a3ed5b3
title: 针对辅助功能构建数据视图
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/accessibility_overview.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/accessibility_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 722e886ac3559268f052f142bd8fd2e2dc61042883d4505cbe4ba40d74332540
description: Requirements and features for building WCAG 2.2 AA and Section 508 accessible data views in Tableau.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 针对辅助功能构建数据视图

您可以使用 Tableau 创建符合 Web 内容辅助功能准则 (WCAG 2.2 AA) 的仪表板。如果要使您的仪表板图可供尽可能多的用户访问，或者您的工作须遵守 [US Section 508](https://www.section508.gov/) 要求或其他与辅助功能相关的法律和法规，这将非常有用。这包括构建可供使用屏幕阅读器、盲文键盘和仅键盘导航等工具的用户访问的视图。

## 支持辅助功能的视图控件

您可以使用 Tableau Desktop 创建一个可访问的视图，其中包含符合 Web 内容辅助功能准则 (WCAG 2.2 AA) 的元素，然后发布该视图并将其嵌入同样符合 WCAG 2.2 AA 的网页中。

下面的示例显示一个包含散点图的视图，并包括可改善辅助功能的各种元素。有关详细信息，请参见[设计无障碍视图的最佳做法](https://help.tableau.com/current/pro/desktop/zh-cn/accessibility_best_practice.htm)和[针对辅助功能制作视图](https://help.tableau.com/current/pro/desktop/zh-cn/accessibility_create_view.htm)。

![带有编号为 1-8 的可访问元素标注的散点图](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/accessibility_callout1.png)  
标题 (1)、单值和多值筛选器 (2)、分类图例 (3)、标题 (4)、选项卡 (5)、可视化项的替代文本 (6)、色盲调色板 (7)、查看数据窗口 (8)。  

**注意：** 色盲调色板可帮助您选择有视觉障碍的用户可识别的颜色。为不同的维度值分配颜色时，请确保提供这些颜色足够的对比度，并且在深淡色谱上彼此不太近。

## 可实现易访问视图的其他支持措施

除了插图中所示的控件外，Tableau 还支持使用以下功能来帮助您创建易访问的视图：

- 键盘导航
- 辅助技术的编程上下文（使用 ARIA 角色）
- 图表和可视化项的文本等效项
- 对比度标准合规性
- 针对嵌入视图登录到 Tableau Server 时的身份验证
- 可视化项的替代文本（Tableau Cloud 版本 23.2 及更高版本）

**注意：**如果您使用需要身份验证的数据源，您可以在发布时嵌入数据源的凭据，以防止显示身份验证页面并使其更易于访问。有关如何嵌入数据源凭据的信息，请参见[设置凭据以访问您发布的数据](https://help.tableau.com/current/pro/desktop/zh-cn/publishing_sharing_authentication.htm)的“设置身份验证类型”和“嵌入式密码”部分。

## 其他资源

在针对辅助功能设计视图时，以下外部资源可为您提供帮助。

- [Web 内容辅助功能准则](https://www.w3.org/WAI/standards-guidelines/wcag/glance/) (WCAG 2.2 AA)
- [颜色对比提示和工具](https://www.smashingmagazine.com/2014/10/color-contrast-tips-and-tools-for-accessibility/)
- [颜色对比分析器](https://www.paciellogroup.com/resources/contrastanalyser/)

**免责声明：**尽管我们尽最大努力确保外部网站的链接保持正确、最新并相关，但 Tableau 对于外部提供商所维护的页面的准确性或新鲜度不担负任何责任。请与外部网站联系来获取其内容相关问题的答案。

有关如何创建易访问视图的信息、准则和示例，请参阅此部分中的以下主题。

## 此部分中的其他文章
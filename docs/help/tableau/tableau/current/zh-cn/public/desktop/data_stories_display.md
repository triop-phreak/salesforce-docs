---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7cbb292935472820024d487cb7a09f954a5de5a0fd554e8d09775e0ede2e774
title: 配置 Tableau 数据故事设置：显示
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/data_stories_display.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/data_stories_display.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b944df5b1717f3a8dd4524646c41b70a8e982e0b016dd8c6f0619ddbad3f0d90
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 配置 Tableau 数据故事设置：显示

**Tableau 数据故事的重要变化**

Tableau 数据故事将于 2025 年 1 月 (2025.1) 在 Tableau Desktop、Tableau Cloud 和 Tableau Server 中停用。随着自然语言技术的进步，我们正在开发一种改进的界面，使您可以更轻松地提出数据问题并掌握变化。有关详细信息，请参见[由 Tableau AI 支持的 Tableau Pulse 如何重塑数据体验](https://www.tableau.com/zh-cn/blog/tableau-pulse-and-tableau-ai)。

您可以配置 Tableau 数据故事中文本的显示方式，例如字体颜色和大小。您还可以选择您的故事是使用项目符号列表还是段落。

## 为您的故事配置显示

1. [将 Tableau 数据故事添加到仪表板](https://help.tableau.com/current/public/desktop/zh-cn/data_stories_create.htm)。
2. 从仪表板中，单击“数据故事”对象左上角的“设置”图标。
3. 在“数据故事”对话框中，单击“显示”选项卡。
4. 选择您希望故事结构是“项目符号列表”还是“段落”。
5. 选择“字体大小”。
6. 选择颜色来代表好的和坏的变化（可用于连续的故事）。
7. 选择是否使用“动态排序”。
8. 选择是否使用“精简视图”。
9. 单击“保存”。

## 了解何时使用故事显示设置

若要使用颜色，您的故事必须是连续的。使用颜色时，您可以从调色板中选择颜色来表示好的变化和坏的变化。为了让您的故事知道变化是好是坏，您必须在“特征”选项卡中为较大的值分配意义。有关详细信息，请参见[配置 Tableau 数据故事设置：特征](https://help.tableau.com/current/public/desktop/zh-cn/data_stories_characteristics.htm)。配置显示后，样式和颜色将根据趋势线或细分分析的阈值应用到您的故事中。

如果您打开“动态排序”，那么故事中度量的洞察将按从最好到最差的平均值动态排序。如果您已经有要保持的顺序，请关闭“动态排序”。

如果您打开“精简视图”，则会从您的故事中删除额外的空间。如果仪表板中没有太多额外空间或仪表板中有多个数据故事对象，这将很有帮助。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a11cde6564fe4aa712f830d587fee4a71020d2d7df72ca2fb702fbda5861994
title: 可视化最佳做法
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/visual_best_practices.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/visual_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac3b11c7a6bc2c70e3d049ebd8ef71623ba6f2c96afb239439cad115d3bb5f42
description: Apply visual best practices for fonts, colors, and layout in Tableau.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 可视化最佳做法

可视化项中的字体、颜色、底纹、对齐方式、边框和网格线是分析以及您讲述的故事的重要一部分。Tableau 产品的设计意图是，使您能够创建默认情况下使用可视化最佳做法的美观的可视化项，而无需考虑像字体和颜色这样的事情 - 除非您想考虑。

如果您真的想要自定义，则几乎可以控制在工作表上看到的一切内容的外观。本文概述了在您自定义时要牢记心中的可视化最佳做法和提示，涵盖从理想的工作流到如何最大限度利用工具提示的一切内容。

## 从最大到最小的格式

更改工作的外观时，请使用“最大到最小”工作流。首先在工作簿级别设置字体和标题的格式，然后移到工作表级别。保存视图的各个部分上次使用的设置格式。工作簿可能是用于设置更改格式的最大容器，先在工作簿级别进行更改将为您节省时间。

![从导航工具栏到“设置工作簿格式”菜单的格式设置路径。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/format_workbook1.png)

有关详细信息，请参见[在工作簿级别设置格式](https://help.tableau.com/current/public/desktop/zh-cn/formatting_workbook.htm)、[在工作表级别设置格式](https://help.tableau.com/current/public/desktop/zh-cn/formatting_worksheet.htm)和[设置文本和数字的格式](https://help.tableau.com/current/public/desktop/zh-cn/formatting_specific.htm)。

## 有目的地更改颜色

如果您想要更改您的可视化项所使用的颜色，则 Tableau 可使这项工作变得轻松：只需单击“颜色”卡，然后单击“编辑颜色”即可。例如，或许您想要强调一项重要的发现。您可以将中色与鲜艳的单一颜色配合使用，以突出显示想要让 Viewer（查看者）注意的内容。如果想要匹配您的公司品牌，您可以创建一个自定义的调色板。有关步骤，请参见[创建自定义调色板](https://help.tableau.com/current/public/desktop/zh-cn/formatting_create_custom_colors.htm)。

当您更改颜色时，请牢记下列最佳实践。

#### 离散字段和分类调色板

离散字段是字段值唯一的字段。例如，客户名称。Tableau 会自动将离散字段与_分类_调色板关联，分类调色板中具有旨在相互区分但仍然也可作为整体在可视化项中适当搭配的颜色。

![通过“编辑颜色”窗口，您可以选择数据项并应用调色板。颜色选择为紫色。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/color4.png)

#### 更改单独字段的颜色

选择了分类调色板之后，您可以手动更改与特定字段关联的颜色。

1. 从“编辑颜色”对话框中，双击（在 Mac 上按住 Control 单击）“选择数据项”面板中的任何字段。
2. 操作系统的调色板将打开，从而允许您为所选项定义一个新颜色。

#### 连续字段和定量调色板

对于连续字段，字段的值是整体（如一段时间的销售额）的一部分。Tableau 会自动将这些字段与_定量_调色板关联，在定量调色板中，颜色的变化是连续的或在一定范围内。如果字段的值为正值，单一颜色范围最佳：

![销售额总和图例项显示蓝色范围，从最低端的浅蓝色（545 美元起）到最高的深蓝色（105,643 美元结束）。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/color5.png)

如果既有正值也有负值，请选择双色范围：

![“编辑利润度量的颜色”窗口的颜色，其中“自动”调色板处于选中状态。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/color6.png)

## 限制颜色

正确使用的颜色可以增强分析。太多的颜色可能会使您的用户视觉疲劳并妨碍分析。在下图中，堆积条形图代表手机订阅，趋势线是随时间变化的 Internet 使用量。在第一个图像中，“年”在“颜色”功能区上。请注意，在所有其他颜色中挑出趋势线是很难，而在只有两种颜色的第二个图像中发现趋势线很轻松。

![仪表板上的颜色值太多。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/dashboard_best_practice2.gif)  
单击图像可重播。

## 使用优化联机可读性的字体  

Tableau 字型中的字体旨在与数据可视化项搭配，并且针对小字体易读性进行了优化。默认情况下，Tableau 会使用它们。

![显示“字体”菜单中可供选择的不同字体的菜单，突出显示 Tableau 字体系列。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/format_font_best_practices.png)

如果您需要使用不同的字体，请选择一个在线优化可读性的字段，例如：

- Arial
- Trebuchet MS
- Verdana
- Times New Roman
- Lucida sans

## 使用工具提示补充您的故事  

观看您的仪表板的人员会凭直觉使用其鼠标来浏览标记，这会显示工具提示。对于大多数视图，默认情况下会显示工具提示，工具提示是充实您的数据故事一种很好的方式。通过单击“工作表”\>“工具提示”，可以自定义工具提示。

例如，以下是关于网站页面视图的视图工具提示：

![折线图上的工具提示。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tooltip_best_practice1.jpg)

以下是一个示例，说明如何对上述工具提示进行重写和格式设置，以突出显示对查看此视图的人员重要的事项：

![折线图上的工具提示。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tooltip_best_practice2.jpg)

您也可以重写工具提示以讲述一个小故事。例如，以下是有关意大利中的石油钻井平台数的工具提示。

![折线图上的工具提示。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tooltip_best_practice3.jpg)

在下面的示例中，工具提示被重写为一个句子，关键元素被加粗以引起查看者的注意。

![折线图上的工具提示。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tooltip_best_practice4.jpg)

## 考虑您的轴

默认情况下，Tableau 中的轴范围将根据可视化项中的数据自动进行调整。筛选和其他操作可能会更改轴范围。如果您尝试在两个视图之间创建特定比较，则更改轴范围可能会使用户难以进行分析。如果确实是这样，则可以将轴设置为一个特定的固定范围。有关如何执行此操作的步骤，请参见[示例：使用不同轴范围（统一、独立、固定）](https://help.tableau.com/current/public/desktop/zh-cn/formatting_editaxes.htm#Examples)。

如果您正在处理范围非常大的数据，则固定轴可能不实用。如果确实是这样，请将网格线添加到您的可视化项中。当轴自动调整时，网格线可以帮助用户保持方向感。有关详细信息，请参见[设置线条格式](https://help.tableau.com/current/public/desktop/zh-cn/formatting_worksheet.htm#Format_lines_)。
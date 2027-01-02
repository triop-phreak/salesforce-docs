---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe2eea6987b8b034037758bb330f752f3a28e81fa28dc461fa6216cf5a847f7e
title: 在工作簿级别设置格式
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/formatting_workbook.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/formatting_workbook.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 985883a59e212e2a780f286505bc1cded504332fa21722d12b0b34ce43032af6
description: Format fonts, titles, and lines at the workbook level for consistency across views.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 在工作簿级别设置格式

通过在工作簿级别而不是在工作表级别指定格式设置，您可以在工作簿内的每个视图中快速更改字体、标题和链接的外观。

例如，您可能希望使用特定字体、大小和颜色，以便所有视图均遵循公司的品牌风格。您可能还想从视图中删除网格线，或者通过增加像素大小或颜色使它们更明显。

您也可以更改工作簿使用的主题。主题控制像默认字体、颜色和线条粗细等项目。当您创建新工作簿时，该工作簿将自动使用采用了视觉最佳实例的“默认”主题。

## 更改工作簿中的线条  

您可以更改工作簿中所有视图的每种类型的线，或者只能更改某些类型的线，例如趋势线。您还可以禁用某些类型的线，包括网格线。

如果对工作簿的行设置进行更改，则“设置工作簿格式”窗格中该设置的旁边将出现一个灰色的点。可以使用“重置为默认值”按钮快速切换回默认设置。

在 Tableau，线条不透明度与线条颜色相关。如果您在工作簿级别设置线条的不透明度，则工作簿中的所有工作表都将接收工作簿对于该线条的颜色设置。如果需要更改线条不透明度并为某种线条类型维持不同的颜色设置，请在工作表级别（而不是工作簿级别）更改不透明度。

1. 在“格式”菜单上，选择“工作簿”。
2. “设置工作簿格式”窗格替代了左侧的“数据”窗格，并提供了一系列下拉列表，您可以在这些下拉列表中更改工作簿中的所有行设置。
    
    ![“设置工作簿格式”对话框中的线条格式选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/workbook_lines.png)

若要确认您的更改已应用于工作簿中的每个视图，您可以使用缩略图。右键单击缩略图，然后选择“刷新所有缩略图”。

## 更改工作簿中的字体

您可以更改工作簿中的所有字体，或者可以只更改某些区域的字体，例如只更改工作表标题的字体。

1. 在“格式”菜单上，选择“工作簿”。
2. “设置工作簿格式”窗格替代了左侧的“数据”窗格，并提供了一系列下拉列表，您可以在这些下拉列表中更改工作簿中的所有字体设置，以及工作表、故事和仪表板的标题字体设置。
    
    注意：如果您在线编辑工作簿，则右侧会出现“设置工作簿格式”窗格。
    
    ![“设置工作簿格式”对话框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/wksht_7.png)
    
    如果在工作表级别（例如筛选器卡或工作表标题）进行了字体更改，则在工作簿级别更改字体将会覆盖这些更改。

## 升级或更改工作簿主题（仅限 Tableau Desktop）

如果工作簿设置为不是“默认”的其他主题，它将在从 Tableau 的一个版本升级到另一个版本的过程中保持该主题，但您可以轻松地将其更改为“默认”。相反，您可以将工作簿的主题从“默认”更改为之前的其他主题。

如果从版本 9.3 升级到版本 10.x，并且主题在版本 9.3 中设置为“默认”，则主题在版本 10.x 中将设置为“以前的”。切换到“默认”主题后，请检查您的工作簿以确认各项的大小均正确。您可能需要进行一些手动调整。

1. 在“设置格式”菜单上，选择“工作簿主题”。
2. 选择一个主题。
    
    ![用于应用默认工作簿主题的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/format_workbook3.png)
    
    每个主题都与不同的 Tableau Desktop 版本关联。
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><th style="text-align: left;">此工作簿主题...</th><th style="text-align: left;">与以下 Tableau 版本关联...</th></tr><tr><td>平滑</td><td>版本 10.x 及更高版本</td></tr><tr><td>清理</td><td>版本 8.0.x – 9.3.x</td></tr><tr><td>现代</td><td>版本 3.5 – 7.0.x</td></tr><tr><td>经典</td><td>版本 1.0 – 3.2</td></tr></tbody></table>

## 将工作簿重置为其默认设置

如果对工作簿的字体设置进行更改，则“设置工作簿格式”窗格中该设置的旁边将出现一个灰色的点。可以使用“重置为默认值”按钮快速切换回默认设置。

1. 在“格式”菜单上，选择“工作簿”。
2. 在“设置工作簿格式”窗格中，单击“重置为默认值”。
    
    ![“设置工作簿格式”对话框，其中工作表标题设置为 Verdana 15 磅。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_reset_defaults.png)

## 此部分中的其他文章
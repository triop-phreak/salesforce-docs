---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0bb737c5d3fbe0b5b8b60ebc63826dc067dee65f818be7e9a979a2a15751fd73
title: 重新组织工作区
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/environ_workspace_reorganize.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/environ_workspace_reorganize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 060cf9b561f741291444eec3c785df9d1619613582c1f5cb63e7b767575474a9
description: Reorganize the Tableau workspace by rearranging cards and using Presentation Mode and Canvas Mode.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 重新组织工作区

每个工作表都包含各种卡、功能区和图例等。您可以通过重新排列卡、隐藏和显示工作区的特定部分，以及使用演示模式或画布模式隐藏除视图之外的所有内容来重新组织工作区。

## 重新排列卡

一个工作表中包含多个卡，卡中包含功能区、图例和其他控件。可以重新排列每个卡以创建自定义工作区。若要移动卡，请将光标指向您想要移动的卡的标题区域。当光标变为移动符号 ![移动光标图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/move_cursor.png) 时，单击该卡并将其拖到新位置。在工作表中四处拖动卡时，一个黑色条形将突出显示该卡的可能位置。

![对细分市场应用了颜色的堆叠条形图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/rearrange3.png)

通过选择“显示/隐藏卡”工具栏控件上的“重置卡”，可以将工作表窗口恢复到其默认状态。

## 显示和隐藏工作区的一部分

工作区中的所有部分几乎都可以开启和关闭，使您可以避免工作表因不必要的卡、工作区等而变得杂乱。

- 若要显示和隐藏工具栏或状态栏，请选择“窗口”，然后选择需要隐藏的内容。
- 若要显示和隐藏左侧的窗口，即（工作表的）“数据”窗格、（仪表板的）“仪表板”窗格或（故事的）“仪表板和工作表”窗格，请单击窗格右上角的“最小化”按钮 ![最小化按钮](/tableau/current/zh-cn/public/desktop/zh-cn/Img/environ_workspace_reorganize_dwminimize.png)。窗格会最小化到工作簿的左下角。再次单击相同按钮可还原窗格。
- 若要显示或隐藏卡，请单击工具栏上的“显示/隐藏卡”![“显示/隐藏卡”图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/worksheet_windows.png)，然后选择要显示或隐藏的卡。

通过选择“显示/隐藏卡”工具栏控件上的“重置卡”，可以将工作表窗口恢复到其默认状态。

## 演示模式

有时，您可能需要使用 Tableau 来演示分析结果。您可以切换到演示模式，而不是逐个隐藏卡或功能区。演示文稿模式会隐藏工作表上的所有内容，视图及其关联的图例、筛选器卡、参数控件和工作表标签除外。

- 若要进入和退出演示模式，请单击工具栏上的“演示模式” ![显示演示图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/pres_mode.png) 按钮，或者选择“窗口”\>“演示模式”。

使用右下角的演示模式控件可在工作表及更多内容之间移动。下面介绍各个演示模式控件。

<table><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/filmstripicon_reader.png" alt="电影胶片图标。"></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">显示缩图 - 在工作区底部将工作表显示为缩略图。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/sheettab_reader.png" alt="显示标签图标。"></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">显示标签 - 在工作区底部显示工作表标签。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/presentation_mode2.png" alt="左、右箭头三角形。 "></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">上一/下一工作表 - 向前或向后浏览工作簿中的工作表。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/presentation_mode3.png" alt="捕获图标。"></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">进入/退出全屏 - 在展开工作簿以占据整个屏幕以及在窗口中显示工作簿之间切换。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/pres_mode.png" alt="显示演示图标。"></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">退出演示模式 - 返回到显示整个工作区的工作簿，包括菜单、工具栏和“数据”窗格。</td></tr></tbody></table>

## 画布模式

从 Tableau Desktop 版本 2026.3.1 开始，画布模式可扩展您的可视化工作区，同时保持核心制作控件可用。在画布模式下，主工具栏（包括“撤消”、“重做”、“演示模式”、“焦点”、“智能显示”和 Tableau Agent）、“数据源”选项卡和状态栏保持可见。“数据”窗格、“行”和“列”功能区以及“标记”、“筛选器”和“页面”卡处于隐藏状态。

若要切换进入和退出画布模式，请单击工具栏上的“画布模式”图标 ![](/tableau/current/zh-cn/public/desktop/zh-cn/Img/canvas_mode_icon_24x24.png)，或者转到“窗口”并选择“画布模式”。

画布模式与演示模式有何不同

|   | 画布模式 | 演示模式 |
| --- | --- | --- |
| 已保存状态 | 未保存。在您重新打开工作簿时重置 | 保存在 .twb 文件中，并在您重新打开工作簿时恢复 |
| 主工具栏 | 保持可见 | 已隐藏 |
| “数据源”选项卡和状态栏 | 保持可访问 | 已隐藏 |
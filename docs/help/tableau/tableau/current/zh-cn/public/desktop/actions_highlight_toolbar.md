---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ecedb540120f621ccfc1bda35cf85d5d4129b9e3b8eb12ae8437d652ea83f78
title: 突出显示工具栏按钮
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/actions_highlight_toolbar.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/actions_highlight_toolbar.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03edcac27e2110c15edbbc3667acfbac0d2e74c537f750c9a3be69b783a6264c
description: Use the toolbar highlight button to emphasize related marks across a view by selected fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 突出显示工具栏按钮

添加突出显示动作的另一种方法是使用工具栏中的突出显示按钮。类似于图例突出显示，工具栏按钮使您可以突出显示视图中的相关标记的集合，并且其作用与双向突出显示的作用相同。若要启用突出显示功能，可在工具栏菜单中选择要突出显示的字段。下拉列表会显示视图中的有效字段。然后在视图中选择用来查看相关数据的标记。

![从工具栏访问的“突出显示”菜单。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/highlightaction10.png)

例如，下面的视图按“Region”（区域）显示“Sales”（销售额）与“Profit”（利润）的对比情况。如果为“Ship Mode”（装运模式）启用突出显示，则在选择某个标记时，所有通过该标记的装运模式装运的其他标记将突出显示。在本示例中，可以快速查看美国通过 Second Class 装运的所有产品。

![用于查看通过 Second Class 装运的所有产品的荧光笔。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/highlightaction11.png)

通过工具栏菜单还可以对“所有字段”或“日期和时间”进行突出显示。如果选择“所有字段”，在确定匹配记录时，会考虑视图中的所有字段；如果选择“日期和时间”，会考虑视图中的所有日期和时间字段。

在 Tableau Desktop 使用“突出显示”工具栏按钮时，“动作”对话框中会创建一个动作。可修改该动作以创建更高级的突出显示行为。有关编辑动作的详细信息，请参见[创建高级突出显示动作](https://help.tableau.com/current/public/desktop/zh-cn/actions_highlight_advanced.htm)。

最后，可以使用工具栏按钮禁用整个工作簿或仅当前工作表的突出显示。这些选项仅禁用图例突出显示。它们不会禁用手动突出显示标记或使用荧光笔控件的功能。

利用工具栏按钮关闭突出显示时，突出显示图标会在图例上处于隐藏状态，并且“突出显示选定项”菜单选项在图例上下文菜单中显示为灰色。

![从工具栏禁用突出显示的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/highlightaction12.png)
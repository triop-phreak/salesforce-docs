---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76004060e9f7c61bb11220eb672e6a3367d3f3ce08f3e70e5562eb752549a5c1
title: 图例突出显示
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/actions_highlight_colorlegend.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/actions_highlight_colorlegend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 77bd6e78a7e2affd701b10296d7f3af588bbb12e502c0896c264acec09b2ae26
description: Turn on legend highlighting to emphasize marks tied to a color legend item and dim the rest.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 图例突出显示

您可以使用图例突出显示将用户的注意力集中在视图中的特定标记上。启用图例突出显示后，与图例项关联的标记会突出显示，所有其他标记将灰显。

您可以启用单向![荧光笔图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/oneway_highlight_icon.png)或双向![双向突出显示图标，一只下面画有一条线的笔。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/twoway_highlight_icon.png)突出显示以突出显示视图中的标记。图例顶部的图标指明您正在使用的模式。

- 单向突出显示使您能够使用图例中的值突出显示标记。
- 双向突出显示使您能够使用图例或视图突出显示标记。这是默认值。当您在视图中突出显示标记时，图例中的匹配成员也会突出显示。

您也可以从工具栏中对工作簿或工作表禁用突出显示。此动作会在图例上隐藏突出显示图标。有关使用工具栏突出显示选项的详细信息，请参见[突出显示工具栏按钮](https://help.tableau.com/current/public/desktop/zh-cn/actions_highlight_toolbar.htm)。

在此示例中，以下视图显示几种产品的订单数量和利润之间的关系。左侧视图使用颜色图例的标准功能，其中所有标记会根据其装运模式着色。右侧视图使用图例突出显示标出用 Second Class 送货的产品。

<table><tbody><tr><td style="text-align: left;"><b>普通颜色图例</b></td><td style="text-align: left;">&nbsp;</td><td style="text-align: left;"><b>颜色图例突出显示已启用</b></td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/legend_highlight3.png" alt="可视化项中的标准颜色图例，所有标记均根据其装运模式着色。"></td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/legend_highlight4.png" alt="可视化项中的图例上启用了颜色图例突出显示，以吸引人们对通过二等运输运送的产品的注意。"></td></tr></tbody></table>

使用图例卡菜单可轻松在图例突出显示和常规模式之间切换。对于颜色图例，如果您喜欢视图采用某种突出显示方式，可将该突出显示颜色分配给调色板。突出显示颜色将取代以前的颜色。

## 启用图例突出显示

1. 单击图例顶部的“突出显示”按钮 ![荧光笔图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/symbol_highlight.png)。
    
    如果使用 Tableau Desktop，您也可以通过在图例卡菜单上选择“突出显示选定项”来启用图例突出显示。
    
    此示例说明如何使用颜色图例进行突出显示。颜色图例突出显示默认情况下已启用。
    
    ![颜色图例上的荧光笔图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/highlight8.png)
2. 在颜色图例中选择一项。
    
    启用图例突出显示后，在颜色图例中选择不同的项，您就可以快速将注意力集中于视图中的特定数据。启用图例突出显示后，会创建一个突出显示动作，可在“动作”对话框中修改该动作。

## 禁用图例突出显示

单击图例顶部的“突出显示”按钮 ![荧光笔图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/symbol_highlight.png)。这会将突出显示更改为单向，并且您可以使用图例在视图中突出显示匹配的标记。

### Tableau Desktop 中的图例突出显示

如果使用 Tableau Desktop，您也可以通过在图例卡菜单上选择“突出显示选定项”来禁用图例突出显示。禁用图例突出显示后，该动作将从“动作”对话框中移除。

如果喜欢某种视图突出显示方式，并且需要某个特定成员在禁用图例突出显示模式后仍保持突出显示，可将突出显示颜色分配给现有色板。这样会丢弃原来的颜色图例，突出显示颜色变为新的图例色板。

若要向调色板分配突出显示颜色，请在颜色图例卡菜单中选择“向调色板分配突出显示颜色”。

![带有为调色板分配高亮颜色的选项的上下文菜单。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/highlight6.png)
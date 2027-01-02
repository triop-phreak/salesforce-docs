---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c13b1d5efa4fd2f4da3ac20b06bfdd42bb033564a0322765889178fe4edf5adc
title: 示例 –“颜色”上的多个字段
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/viewparts_marks_markproperties_color_ex1.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/viewparts_marks_markproperties_color_ex1.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c6b14996b470a56e434990b70959c321a1643f1b855c45731a2470e845f4b5ec
description: Example of using multiple fields on color to build a treemap.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 示例 –“颜色”上的多个字段

如果将一个字段放在“颜色”上，然后再将一种不同的字段放在“颜色”上，则第二个字段会替换第一个字段。然而，视图表类型（例如树状图和标靶图）而定，您可能会将多个字段放在“颜色”上。您可以使用一个字段来设置色调，并使用另一个字段来显示该色调内的渐变。

按这些步骤进行操作，使用示例 - 超市数据源来构建在“颜色”上有两个字段的树状图。

1. 将“Category”（类别）和“Sub-Category”（子类）拖到“列”上。
2. 将“Sales”（销售额）拖到“标记”卡的“大小”上。
3. 单击工具栏中的“智能显示”，并选择“树状图”图表类型。
    
    ![树状图突出显示的“智能显示”预览。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/showme_treemap.png)
    
    Tableau 会将所有字段移到“标记”卡，将“SUM(Sales)”同时放在“大小”和“颜色”上，并将“Category”（类别）和“Sub-Category”（子类）放在“标签”上：
    
    ![树形图展示了整个类别和子类的总销售额。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/twocolor_treemap_10.0.png)
4. 单击“标记”卡上“Category”（类别）左侧的标签图标，并选择“颜色”：
    
    ![“标记”卡，其中“Category”（类别）下拉菜单已展开并且颜色选项已选择。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/twocolor_treemap2_10.0.png)
    
    “Category”（类别）将替换“颜色”上的“SUM(Sales)”。标记的大小仍然按“Sales”（销售额）的总和确定，但现在它们的颜色由“Category”（类别）确定：
    
    ![用三种颜色表示三个类别及其子类的销售情况的树状图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/twocolor_treemap3_10.0.png)
5. 单击“标记”卡上“Sub-Category”（子类）左侧的标签图标，并选择“颜色”。
    
    Tableau 为第一个字段（“Category”（类别））使用不同的分类颜色，并使用一系列连续的阴影来区分第二个字段（“Sub-Category”（子类）的值：
    
    ![选择了不同颜色的树状图，用于描述三个类别及其子类的销售情况。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/twocolor_treemap4_10.0.png)
    
    单个矩形的大小仍然按“Sales”（销售额）、“Category”（类别）和“Sub-Category”（子类）确定。
    
    “颜色”上的两个字段（“Category”（类别）和“Sub-Category”（子类））在一个分层结构内相关，因此，如果您在“标记”卡上交换这两个字段的位置（将“Sub-Category”（子类）移到“Category”（类别）上方，则效果就好像您已从视图中完全移除了“Category”（类别）一样。树状图将更改，为每个“Sub-Category”（子类）显示颜色唯一的矩形。
    
    ![每个子类都有具有唯一颜色矩形的树状图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/twocolor_treemap5_10.0.png)
    
    当“颜色”上的两个字段未在分层结构内相关时，您将能够在“标记”卡上切换字段的顺序，以便将已用于分类颜色的字段用于连续阴影，反之亦然。
    
    如果对 Tableau 使用的颜色不满意，您可以更改颜色。若要打开“编辑颜色”对话框，请执行以下操作之一：
    
    - 在 Tableau Desktop 中，双击颜色图例。
    - 在 Tableau Server 或 Tableau Cloud 中，单击图例右上角的下拉箭头。
6. 通过向“标签”中添加“Category”（类别）、“Sub-Category”（子类）和“Sales”（销售额）使视图可读性更强。用户可以悬停鼠标来查看太小而默认无法显示文本的任何矩形的工具提示。
    
    ![每个子类都有具有唯一颜色矩形并且每个矩形具有工具提示的树状图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/twocolor_treemap6_10.0.png)
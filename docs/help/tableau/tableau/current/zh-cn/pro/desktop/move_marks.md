---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0ffb00f83e3dbd3c3cfd8b12ce9e1d811227713750e0b38a50ae625be00613a6
title: 移动标记
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/move_marks.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/move_marks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 930a326e9cf5d542084c9b0ec83c0feff5162253beb6c73ee248febc2c2cbdba
description: Move marks forward or backward in a dual-axis view to control overlap.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 移动标记

在包含许多标记的双轴视图中，某些标记可能会隐藏在其他标记后面，使得在视图中查看详细信息变得很困难。Tableau 提供了**“移动标记”**选项，可将所选标记前移或后移，具体情况视您选择的轴而定。

若要将标记前移或后移，请右键单击其中一个轴，并选择以下选项之一：

- 将标记前移
- 将标记后移

### 示例 - 将标记前移

在此示例中，假定您有一个视图，该视图在双轴上使用“圆”标记类型，并显示每个类别的部门销售额和利润。

每个标记的形状表示销售额和利润，则类别则编码为颜色。右侧的轴表示销售额标记，左侧的轴表示利润标记。

由于利润标记在前面，因此难以看到“Office Supplies”（办公耗材）类别中的销售额标记。

若要将销售额标记移到利润标记的前面，请执行以下操作：

1. 右键单击销售额轴。
2. 从上下文菜单中选择“将标记移至顶层”。
    
    ![轴上下文菜单，带有将标记移动到所选位置的选项。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/movemarks_front.png)
    
    通过将“Sales”（销售额）标记移至顶层，您现在可以看到 rubber bandsare below $100,000，而之前几乎看不到它们。
    
    ![散点图和气泡图显示利润和销售数据，按产品和子产品线分类。标注框将注意力吸引到办公用品的具体数字上。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/movemarks_front2.png)
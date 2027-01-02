---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e00fee7e3fc42a03e008176cbbfd9ce386cebfbeb1a128aea0890f4d3eddcf3
title: 生成突出显示表或热图
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/buildexamples_highlight.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/buildexamples_highlight.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5617aa02a6c51bafe74961adf262b9e83c0f03682ba41ddb60e1d982502d7adc
description: Build a highlight table or heat map to compare categorical data using color and cell size.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 生成突出显示表或热图

使用突出显示表用颜色比较分类数据。

要在 Tableau 中创建突出显示表，可将一个或多个维度分别放在“列”或“行”功能区上。然后选择“方形”作为标记类型并将相关度量放在“颜色”功能区上。

可通过设置表单元格的大小和形状来创建热图，从而增强这种基本突出显示表。

若要创建突出显示表了解利润如何随地区、产品子类和客户细分市场变化，请按以下步骤进行操作：

1. 连接到示例 - 超市数据源（如有必要，您可以从 [Tableau Public 示例数据页面](https://public.tableau.com/app/learn/sample-data)下载该数据源）。
2. 将“Segment”（细分市场）维度拖到“列”功能区。
    
    Tableau 将使用从维度成员名称派生的标签创建标题。
3. 将“Region”（区域）和“Sub-Category”（子类）维度拖到“行”功能区，同时将“Sub-Category”（子类）放在“Region”（区域）的右侧。
    
    现在，您具有分类数据的嵌套表（即，“Sub-Category”（子类）维度嵌套在“Region”（区域）维度内）。
4. 将“Profit”（利润）度量拖到“标记”卡的“颜色”上。
    
    Tableau 将此度量聚合为总和。颜色图例反映出连续数据范围。
    
    ![显示各个细分市场、地区和子类利润的热图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/heat_6.png)
    
    在此视图中，您只能看到中部地区的数据。向下滚动以查看其他区域的数据。
    
    在中部区域，复印机显示为利润最高的子类（深蓝色），而装订机和电器则是利润最低的（深橙色）。
5. 单击“标记”卡上的“颜色”以显示配置选项。在“边框”下拉列表中，为单元格边框选择中灰色。现在更容易看到视图中的各个单元格：
    
    ![更新了热图，其单元格边框采用中灰色。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/heat_8.png)
6. 默认调色板为“橙色-蓝色发散”。“红色-黑色发散”调色板可能更适合于利润。若要更改调色板并使颜色更鲜明，请执行以下操作：
    
    - 将鼠标指针悬停在“SUM(Profit)”颜色图例上，然后单击出现的下拉箭头并选择“编辑颜色”。
    - 在“编辑颜色”对话框的“调色板”字段中，从下拉列表中选择“红色-黑色发散”。
    - 选中“使用完整颜色范围”复选框，单击“应用”，然后单击“确定”。
        
        ![具有红黑发散色阶的调色板窗口。颜色标度范围从负 5,300 美元到 12,790 美元。已选择“使用完整颜色范围”的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/heat_10.png)
        
        选择此选项时，Tableau 会为起始数字和结束数字都指定全色浓度。如果范围为 -10 到 100，则与表示正数的颜色相比，表示负数的颜色在深浅上的变化要快得多。
        
        如果未选择“使用完整颜色范围”，则 Tableau 会按范围 -100 到 100 这样的范围分配颜色浓度，因此零两侧的颜色浓度变化相同。这样，您的视图中的颜色对比度将会更加鲜明。
        
        有关颜色选项的详细信息，请参见[调色板和效果](https://help.tableau.com/current/public/desktop/zh-cn/viewparts_marks_markproperties_color.htm)。
    
    ![包含红黑发散调色板的更新视图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/heat_11.png)

## 修改大小以创建热图

1. 将“Sales”（销售额）度量拖到“标记”卡上的“大小”以便通过“Sales”（销售额）度量控制框的大小。您可以比较绝对销售额（按框的大小）和利润（按颜色）。
    
    刚开始时标记如下：
    
    ![显示初始框大小的视图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/heat_12.png)
2. 若要放大标记，请单击“标记”卡上的**“大小”**来显示大小滑块：
    
    ![包含颜色、大小、标签、详细信息和滑块选项的菜单。有两个按钮分别标有“SUM(Profit)”和“SUM(Sales)”。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/heat_13.png)
3. 将滑块向右拖动直到视图中的框达到最佳大小。现在您的视图是完整的：
    
    ![带有已调整大小的框的视图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/heat_14.png)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 091da629e531711831243a628d38f94463350787a749ea5cbc51df859f98e471
title: 实用工具维度
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/buildmanual_multidimensional_utilitydimension.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/buildmanual_multidimensional_utilitydimension.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ec108f3c20f5acdaf784276ac59cede8e126afc1d91763f99f5665917343696
description: Set a utility dimension to model comparative cube values like Actual vs. Budgeted in Essbase.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 实用工具维度

**注意**：以下内容仅适用于某些多维数据源。

Oracle Essbase 数据库有时包含用于对比较值（如“实际与预算”或“当前年份与以前年份”）进行建模的特殊维度。这些维度是实用工具维度，并经常被设置为“方案”或“年度”。例如，“方案”维度的成员如下所示。

![水平条形图，显示了 Gen2 场景的实际销售额、预算销售额、差异和差异百分比。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/utility_dimension1.png)

在上述视图中，您可以看到“实际销售额”、“预算销售额”等等。但是，如果要在标靶图中对“实际销售额”与“预算销售额”进行比较，该怎么办？在此情况下，需要将要使用的“方案”维度设置为实用工具维度。将维度设置为实用工具维度时，可以指定对视图中的每个度量使用实用工具维度的哪个成员。例如，下面是一个按地区显示实际销售额与预算销售额的标靶图。

![比较各地区销售额的水平条形图。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/utility_dimension2.png)

您会看到，“Sales”度量在视图中使用了两次：一次用于显示实际销售额，一次用于显示预算销售额。

**要将维度用作实用工具维度，请执行以下操作：**

1. 在“数据”窗格中右键单击维度，并选择**“设置为实用工具维度”**。
    
    ![选择“设置为实用工具维度”选项的下拉菜单中。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/utility_dimension3.png)
    
    “数据”窗格中的维度（本例中为“Scenario”（方案））不能再用作视图中的维度字段。“数据”窗格中的“度量”区域指示存在一个实用工具维度（在本例中，“(by Scenario)”指示实用工具维度）。
    
    ![包含方案表和按方案列出的度量的数据窗格。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/utility_dimension4.png)
2. 将一个度量拖到视图上。
3. 在视图中打开该度量的字段菜单，然后选择要将该度量锚定到的实用工具维度成员。
    
    ![“Sales”（销售额）字段的选项菜单，光标悬停在“Budget”（预算）选项上。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/utility_dimension5.png)

**要删除实用工具维度，请执行以下操作：**

打开“数据”窗格顶部的下拉菜单，然后选择**“清除实用工具维度”**。

![维度上下文菜单，带有清除实用工具维度（方案）的选项。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/utility_dimension6.png)

删除实用工具维度时，视图中引用该维度的度量将不再有效。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd4a63fc8e1f586468ca0cfe2e9a5a9c9b987907db390e0bea1f05869036dcf2
title: 创建帕累托图
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/pareto.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/pareto.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7e84d9cb2894630a932cc348ace2b8dfe2409371dcce8cd1e875b8b6fde649e
description: Create a Pareto chart combining bars and a cumulative line using a table calculation.
products:
  - Tableau Desktop
  - Tableau Public
---
[跳转到主要内容](#main-content)

# 创建帕累托图

帕累托图是一种包含条形图和折线图的图表，其中各个值均以条形降序形式表示，上升的累计总计由线条来表示。它是为纪念意大利工程师、社会学家、经济学家、政治学家和哲学家 Vilfredo Pareto 而命名的，Vilfredo Pareto 制定了所谓的帕累托原理。帕累托观测到 80％ 的土地通常由 20％ 的人口所拥有。帕累托观察到他的花园中 20％ 的豆荚含有 80％ 的豌豆，从而扩展了他的原理。最终，其他人进一步推断了该原理，提出在许多事件中，大约 80％ 的结果由 20％ 的原因所造成。例如，在商业中，80％ 的利润不常来自 20％ 的可用产品。

在 Tableau 中，您可以对销售数据应用表计算，以创建一个图表，显示来自顶层产品的总销售额的百分比，从而确定对您的业务成功最重要的客户群的关键部分。

该过程使用 Tableau Desktop 随附的 示例 - 超市 数据源。

## 准备进行分析

在开始分析之前，确定您想要回答的问题。这些问题确定作为分析基础的类别（维度）和数字（度量）。在下面的示例中，问题是哪些产品（由“子类别”维度所捕获）占总销售额最大。

在高级别，该过程需要您执行以下操作：

1. 创建一个条形图，按照“子类别”降序显示“销售额”。
2. 添加一个折线图，也按照“子类别”显示“销售额”。
3. 将表计算添加到折线图中，以按照“子类别”将销售额显示为“汇总”，并显示为“总额百分比”。

该方案使用 Tableau Desktop 附带的示例 - 超市数据源。

## 创建一个条形图，按照“子类别”降序显示“销售额”

1. 连接到示例 - 超市数据源。
2. 从“数据”窗格中，将“Sub-Category”（子类）拖到“列”，然后将“Sales”（销售额）拖到“行”。
3. 单击“列”上的“子类别”，然后选择“排序”。
    
    在“排序”对话框中，执行以下操作：
    
    1. 在“排序顺序”下，选择“降序”。
    2. 在“排序依据”下，选择“字段”。
    3. 使所有其他值保持不变，包括“销售额”作为选定字段，包括“总计”作为选定聚合。
    4. 单击“确定”退出“排序”对话框。

产品现在从最高销售额到最低销售额排序。

## 添加一个折线图，也按照“子类别”显示“销售额”

1. 从“数据”窗格中，将“Sales”（销售额）拖到视图的最右侧，直到出现虚线：
    
    ![将度量字段拖到条形图上以创建帕累托图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/pareto3.png)
    
    注意：在 Tableau 2020.2 及更高版本中，“数据”窗格不再将维度和度量显示为标签。字段按表或文件夹列出。
2. 放置“销售额”以创建双轴视图。此时有两个“销售额”条形实例，因为它们的配置相同，这有点难以看出。
3. 选择 “标记”卡上的 SUM(Sales) (2) 并将标记类型更改为“折线”。
    
    此时，这个视图应该如下所示：
    
    ![帕累托图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/pareto4.png)

## 将表计算添加到折线图中，以按照“子类别”将销售额显示为汇总，并显示为总额百分比

1. 在“行”上单击 SUM(Sales) 的第二个副本，然后选择“添加表计算”。
2. 将主要表计算添加到 SUM(Sales) 中以将销售额显示为汇总。
    
    选择“汇总”作为“计算类型”。
    
    不要关闭“表计算”对话框。
3. 添加辅助表计算以将数据显示为总额百分比。
    
    单击“添加辅助计算”并选择“总额百分比”作为“辅助计算类型”。
    
    此时，“表计算”对话框应该如下所示：
    
    ![用于计算表值的表单，具有主要计算和次要计算的选项，包括计算类型、方法和具体维度。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/pareto1.png)
4. 单击“表计算”对话框右上角中的 X 以关闭此对话框。
5. 在“标记”卡中单击“颜色”以更改折线的颜色。
    
    ![帕累托图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/pareto5.png)

现在，结果是一个帕累托图：

![帕累托图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/pareto6.png)
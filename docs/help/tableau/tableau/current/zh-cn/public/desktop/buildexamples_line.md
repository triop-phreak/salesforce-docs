---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 537576a17cd28db5fc37f645b84ecebd554b4de20ab500e762f5a87ecbf351dd
title: 生成折线图
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/buildexamples_line.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/buildexamples_line.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 18cb4f3a25591c01f9c2e9689c1507bcc26a912dbff71908d7ab5521948dadf9
description: Build a line chart to visualize a sequence of values and trends over time.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 生成折线图

折线图将视图中的各个数据点连接起来。折线图为直观显示一系列值提供了一种简单方法，适合显示数据随时间变化的趋势，或者预测未来的值。有关线标记类型的详细信息，请参见[线标记](https://help.tableau.com/current/public/desktop/zh-cn/viewparts_marks_marktypes.htm#LineMark)。

**注意**：在使用线标记类型的视图中，您可以使用“标记”卡中的“路径”属性来更改线标记的类型（线性、阶梯或跳跃），或通过使用特定绘制顺序连接标记来对数据进行编码。有关详细信息，请参见[控制视图中标记的外观](https://help.tableau.com/current/public/desktop/zh-cn/viewparts_marks_markproperties.htm)中的[路径属性](https://help.tableau.com/current/public/desktop/zh-cn/viewparts_marks_markproperties.htm#PathProp)。

若要创建一个显示所有年份的销售额总和及利润总和，然后使用预测确定趋势的视图，请按以下步骤进行操作：

1. 连接到示例 - 超市数据源（如有必要，您可以从 [Tableau Public 示例数据页面](https://public.tableau.com/app/learn/sample-data)下载该数据源）。
2. 将“Ship Date”（发货日期）维度拖到“列”。Tableau 按年份聚合日期，并创建列标题。
3. 将“Sales”（销售额）度量拖到“行”功能区。Tableau 会将“Sales”聚合为总和，并显示一个简单的折线图。
4. 将“Profit”（利润）度量拖到“行”上，并将其放在“Sales”（销售额）度量的右侧。Tableau 会沿左边缘为“Sales”（销售额）和“Profit”（利润）创建单独的轴：
    
    ![左边距有独立轴的销售和利润折线图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/line_1.png)

请注意，这两个轴的刻度不同 —“Sales”（销售额）轴的刻度是从 $0 到 $700,000，而“Profit”（利润）轴的刻度是从 $0 到 $100,000。这会使您很难看出销售额值远远大于利润值。

您可以创建具有离散或连续维度的折线图。

- _连续_维度使用线性连续轴来可视化数据。这些图表对于显示趋势和比例变化非常有用，特别是在数据点分布不均匀的情况下。
- _离散_维度使用离散的分类标题来可视化数据。这些图表有助于显示增量数据，例如会计期间。

若要了解有关离散和连续数据类型的详细信息，请参见[维度和度量（蓝色和绿色）](https://help.tableau.com/current/pro/desktop/zh-cn/datafields_typesandroles.htm)。

当您要在一个折线图中显示多个度量时，可以对齐或合并轴以便于用户比较值。

- 有关将轴对齐的详细信息，请参见[使用双轴比较两个度量](https://help.tableau.com/current/public/desktop/zh-cn/multiple_measures.htm#Dual)。
- 有关强制跨多个度量使用单轴的详细信息，请参见[将多个度量的轴融合为一个轴](https://help.tableau.com/current/public/desktop/zh-cn/multiple_measures.htm#Blended)。

使用这些选项中的任何一个，您可以创建一个组合图以便为您的某个度量更改标记类型。有关详细信息，请参见[创建组合图（为度量分配不同的标记类型）](https://help.tableau.com/current/public/desktop/zh-cn/multiple_measures.htm#Combo)。

1. 将“SUM(Profit)”字段从“行”拖到“Sales”（销售额）轴以创建一个混合轴。两个淡绿色双杠表明“Profit”（利润）和“Sales”（销售额）在您松开鼠标按钮时将使用混合轴。
    
    ![两个淡绿色双杠表示利润和销售额将在可视化项中使用混合轴。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/line_8.png)
    
    视图更新为如下所示：
    
    ![使用混合轴的利润和销售额折线图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/line_9.png)
    
    视图相当稀疏，因为我们要查看每年的值的总和。此外，由于 2025 年的数据有限，因此趋势似乎在最后下降。
2. 单击“列”功能区上“YEAR(\[Ship Date\])”（年份(\[发货日期\])）字段中的下拉箭头，并选择上下文菜单靠下部分中的“Month”（月份） ，以查看四年期间内值的连续范围。
    
    ![“YEAR(\[Ship Date\])”（年份(\[发货日期\])）度量的上下文菜单，其中月份选项突出显示。](Img/line_10.png)
    
    生成的视图比原来的视图更加详细：
    
    ![折线图显示四年期间订单利润和销售额的连续值范围。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/line_11.png)
    
    请注意，每年年底之前的值似乎高很多。这种模式称为_季节性_。如果我们在视图中启用预测功能，可以看到是否应预期这种明显的季节性趋势会持续到未来。
3. 若要添加预测，请在“分析”窗格中将“预测”模型拖到视图中，然后将其放在“预测”上。
    
    ![预测模型从“分析”窗格拖到视图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/line_13.png)
    
    随后我们会看到，根据 Tableau 预测，未来确实会持续这种季节性趋势：
    
    ![折线图显示了四年期间订单利润和销售额的连续值范围，并应用预测显示未来的季节性趋势。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/line_12.png)
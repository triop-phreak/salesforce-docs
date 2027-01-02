---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2197cea044fa26b799cdaed9d993acd2e655908736831a4a3bba47c12f624819
title: 预测建模中的计算依据和数据分区
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/predictions_compute_using.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/predictions_compute_using.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 60afc98489be2009e1aab5ea787d1d2928c6aca5cf10becc35eeb139c0300f36
description: Understand Compute Using and data partitioning in predictive modeling functions.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 预测建模中的计算依据和数据分区

通过在表计算中包括[预测建模函数](https://help.tableau.com/current/pro/desktop/zh-cn/predictions_overview.htm) MODEL\_QUANTILE 或 MODEL\_PERCENTILE，您可以依据数据进行预测。

请记住，所有表计算都必须指定 “计算依据”方向。有关不同寻址和分区维度如何影响结果的概述，请参见[使用表计算转换值](https://help.tableau.com/current/public/desktop/zh-cn/calculations_tablecalculations.htm)。

![显示“计算依据”的上下文菜单](/tableau/current/zh-cn/public/desktop/zh-cn/Img/predict-compute1.png)

**注意：**添加表计算时，您必须使用详细级别的所有维度进行分区（划定范围）或寻址（定向）。用于定义计算分组方式（执行表计算所针对的数据范围）的维度称为分区字段。系统在每个分区内单独执行表计算。执行表计算所针对的其余维度称为寻址字段，可确定计算方向。有关更多详细信息，请参见[“基础知识：寻址和分区”](https://help.tableau.com/current/pro/desktop/zh-cn/calculations_tablecalculations.htm#the-basics-addressing-and-partitioning)。

在预测建模函数中，“计算依据”选项用于对将用于构建预测模型的数据集进行分区（划定范围）。

预测建模函数_没有_寻址（定向）的概念，因为模型根据所选的预测因子返回每个标记的不同结果。也就是说，与“汇总”不同，寻址维度确定字段的添加顺序和结果的返回顺序，预测建模函数本质上是非连续的。它们使用模型，依据函数的目标和预测因子定义的数据，以可视化项指定的详细级别计算结果。在该数据中，除非使用有序的预测因子（例如日期维度），否则没有排序的概念。

此外，在定义用于构建模型的数据时，会始终使用可视化项的详细级别。所有表计算都与可视化项本身在同一详细级别运行，预测建模函数也不例外。

## 针对预测建模函数的建议

建议您在使用预测建模函数时选择要分区的特定维度。由于在单个可视化项或仪表板中可能有多个预测计算，因此选择特定的分区维度可确保为每个单独的函数使用相同的基础数据集构建模型，从而比较来自类似模型的结果。

在 Tableau 中使用预测建模函数时，必须确保在不同的实例处理中保持一致性，既在模型的不同迭代（例如，选择不同的预测因子时）中保持一致，也在不同的可视化项中保持一致。使用定向“计算依据”选项可能会使可视化数据中的细微更改显著影响用于构建模型的数据，从而影响其在不同可视化项中的有效性和一致性。

### 选择维度

以下示例都使用 Tableau Desktop 附带的**示例 - 超市**数据源。

选择维度时，请记住 Tableau 将_跨_该维度构建预测模型。也就是说，如果选择“Order Date”（订单日期）作为分区维度，Tableau 将使用任何其他已建立的分区_内_的数据，但_沿_使“Order Date”（订单日期）的值分布。

下图显示了用于构建以黄色突出显示的模型的数据，以及用于构建以橙色突出显示的模型输出的数据。在这种情况下，由于没有任何预测因子，因此给定“Sub-Category”（子类）中的所有响应都是相同的；选择最佳预测因子将帮助您生成更有意义的结果。有关最佳预测因子的信息，请参见[选择预测因子](https://help.tableau.com/current/public/desktop/zh-cn/predictions_choosing_predictors.htm)。

![显示相同结果的表](/tableau/current/zh-cn/public/desktop/zh-cn/Img/pmf_compute1.png)

同样，如果选择了“Sub-Category”（子类）作为分区维度，Tableau 将使用给定月份_内_的数据，但_沿_多个子类分布，如下所示。如果数据进一步细分为区，则在构建模型时会考虑区边界。

![显示每个子类的相同结果的表](/tableau/current/zh-cn/public/desktop/zh-cn/Img/pmf_compute2.png)

## 关于分区的注意事项

请注意，直观地对数据进行分区对用于生成模型和生成预测的数据有显著影响。添加更高的详细级别（例如，在单个功能区上同时包括“State”（州/省/市/自治区）和 “City”（城市））将按更高的 LOD 对数据进行分区。无论按什么样的顺序将“胶囊”放在功能区上，情况都是如此。例如，这些将返回相同的预测：

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/pmf_compute3.png" alt="“行”功能区上的“City”（城市）胶囊和“State”（州/省/市/自治区）胶囊"></td><td><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/pmf_compute4.png" alt="“行”功能区上的“State”（州/省/市/自治区）胶囊和“City”（城市）胶囊"></td></tr></tbody></table>

如果数据添加到“行”或“列”功能区，或添加到“标记”卡上的“颜色”、“大小”、“标签”、“详细信息”或“形状”，则添加可修改详细级别的“胶囊”数据将对数据进行分区。将不同详细级别的“胶囊”添加到工具提示_不会_对数据进行分区。

在下面的示例中，模型按“Category”（类别）自动分区，因为“Category”（类别）和“Sub-Category”（子类）均位于“行”上。预测计算在更高级别“胶囊”“Category”（类别）的边界内跨“Sub-Category”（子类）进行运算。

![显示每个子类的相同结果的表](/tableau/current/zh-cn/public/desktop/zh-cn/Img/pmf_compute2.png)

这对于预测因子的应用方式有影响。让我们看看下面的示例。在本例中，我们应用了三个 MODEL\_QUANTILE 表计算：

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td><b>Predict_Sales_City</b></td><td><b>Predict_Sales_State</b></td><td><b>Predict_Sales_Region</b></td></tr><tr><td><code>MODEL_QUANTILE(0.5,sum([Sales]),<br>ATTR([City]))</code></td><td><code>MODEL_QUANTILE(0.5,sum([Sales]),<br>ATTR([State]))</code></td><td><code>MODEL_QUANTILE(0.5,sum([Sales]),<br>ATTR([Region]))</code></td></tr></tbody></table>

对于所有三个计算，我们都选择了“计算依据”>“City”（城市）。让我们来看看北卡罗来纳州的一些城市：

![按城市显示结果的表](/tableau/current/zh-cn/public/desktop/zh-cn/Img/pmf_compute5.png)

请注意，尽管使用不同的预测因子，但所有三个计算的结果在给定的州内是相同的。

如果我们从“行”功能区中移除“Region”（区域），则结果不会发生任何情况 - 它们在给定的州内仍然完全相同：

![在移除了区域的情况下显示相同结果的表](/tableau/current/zh-cn/public/desktop/zh-cn/Img/pmf_compute6.png)

但是，当我们从“行”功能区中移除“State”（州/省/市/自治区），对于每个计算我们会看到不同结果：

![在移除了州/省/市/自治区的情况下显示相同结果的表](/tableau/current/zh-cn/public/desktop/zh-cn/Img/pmf_compute7.png)

### 怎么回事？

在第一个示例中，“行”功能区上的“Region”（区域）和“State”（州/省/市/自治区）对城市进行分区。因此，**Predict\_Sales\_City**、**Predict\_Sales\_State** 和 **Predict\_Sales\_Region** 的模型接收相同的数据并生成相同的预测。

由于我们已经直观地对“State”（州/省/市/自治区）和“Region”（区域）内的数据进行了分区，因此我们的预测因子都没有为模型添加任何值，并且不会影响结果：

![显示的预测因子不会向模型添加值的表](/tableau/current/zh-cn/public/desktop/zh-cn/Img/pmf_compute8.png)

当我们从“行”功能区中移除“Region”（区域）时，我们仍然按“State”（州/省/市/自治区）进行分区，因此对用于构建模型的数据没有更改。同样，由于我们已经直观地对“State”（州/省/市/自治区）内的数据进行了分区，因此我们的预测因子都不会为模型添加任何值或对结果产生任何影响。

![显示的预测因子不会向模型添加值的表](/tableau/current/zh-cn/public/desktop/zh-cn/Img/pmf_compute9.png)

但是，当我们移除“State”（州/省/市/自治区）时，数据将被解分区，因此对于每个计算我们将看到不同的预测。让我们仔细看看那里发生了什么：

![在移除了州/省/市/自治区的情况下显示不同预测的表](/tableau/current/zh-cn/public/desktop/zh-cn/Img/pmf_compute7.png)

对于 **Predict\_Sales\_City**，我们使用 [ATTR(\[City\])](https://kb.tableau.com/articles/howto/when-to-use-the-attribute-attr-function?lang=zh-cn) 作为预测因子。由于这与可视化项处于相同的详细级别，因此它未添加任何值，并且会被忽略。我们正在聚合所有城市的“Sales”（销售额），将它们传递到统计引擎，并计算预测的销售额。由于未包括其他预测因子，因此对于每个城市都会看到相同的结果；如果我们包括了一个或多个度量，我们将看到结果的变化。

![为每个城市显示相同结果的表](/tableau/current/zh-cn/public/desktop/zh-cn/Img/pmf_compute10.png)

对于 **Predict\_Sales\_State**，我们使用 ATTR(\[State\]) 作为预测因子。_预测因子_按“State”（州/省/市/自治区）对所有“City”（城市）数据进行分区。我们希望在一个州_内_看到相同的结果，但对于_每个_州看到不同的结果。

但请注意，这并不完全是我们所得到的。正如我们所料，卡里市、教堂山市和夏洛特市的预测都一样，都是 2084 美元。然而，伯灵顿向我们展示了 9366 美元的不同预测：

![显示伯灵顿具有不同结果的表](/tableau/current/zh-cn/public/desktop/zh-cn/Img/pmf_compute12.png)

这是因为名为“伯灵顿”的城市存在于多个州（爱荷华州、北卡罗来纳州和佛蒙特州）。因此，“State”（州/省/市/自治区）解析为 \*，意思是“多个值”。“State”（州/省/市/自治区）解析为 \* 的所有标记将一起计算，因此在多个州中也存在任何其他城市的预测也会为 9366 美元。

对于 **Predict\_Sales\_Region**，我们使用 ATTR(\[Region\]) 作为预测因子。_预测因子_按“Region”（区域）对所有“City”（城市）数据进行分区。您希望在一个区域_内_看到相同的结果，但对于_每个_区域看到不同的结果。

![显示区域解析为伯灵顿结果的表](/tableau/current/zh-cn/public/desktop/zh-cn/Img/pmf_compute13.png)

同样，由于伯灵顿存在于多个区域（中部、东部和南部）内，因此“Region”（区域）解析为 \*。伯灵顿的预测将只与存在于多个区域内的城市相匹配。

如您所见，确保任何维度预测因子与可视化项的详细级别和分区正确对齐非常重要。按任何维度细分可视化项可能会对预测产生意外影响。
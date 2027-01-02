---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 13482cf840018eb6fc697296c9b458dea083a203d3b7a80901d058cd525c53e3
title: 创建预测
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/forecast_create.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/forecast_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 92a75dfbc5855b21da58c86d8fb9e029217dd2ab5e01da2e7024d41f2dd2785b
description: Create a forecast in a view using a date dimension and a measure.
products:
  - Tableau Desktop
  - Tableau Public
---
[跳转到主要内容](#main-content)

# 创建预测

若要创建预测，视图至少必须使用一个日期维度和一个度量。

若要启用预测，请右键单击（在 Mac 上按住 Control 单击）该可视化项，并选择“预测”>“显示预测”，或选择“分析”>“预测”>“显示预测”。

下面的每个示例指明支持创建预测的结构。

- 要预测的字段位于“行”功能区上，一个连续日期字段位于“列”功能区上。
- 要预测的字段位于“列”功能区上，一个连续日期字段位于“行”功能区上。
- 要预测的字段位于“行”或“列”功能区上，离散日期位于“行”或“列”功能区上。至少有一个包含的日期级别必须是“年”。
- 要预测的字段位于“标记”卡上，一个连续日期或离散日期位于“行”、“列”或“标记”上。

**注意**：如果视图中包含具有整数值的维度，您也可以在日期维度不存在时创建预测。请参见[在视图中没有日期时进行预测](https://help.tableau.com/current/public/desktop/zh-cn/forecast_no_date.htm)。

启用预测后，除实际的历史记录值外，Tableau 还将显示该度量的未来估计值。默认情况下，估计值将由比用于表示历史数据的颜色更浅的颜色来显示：

![描绘 2011 年至 2016 年销售趋势的折线图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/forecast.png)

## 预测区间

上图中的阴影区域显示预测的 95% 预测区间。即，该模型已确定销售额值将于预测周期的阴影区域内的可能性为 95%。可以使用“预测选项”对话框中的“显示预测区间”设置为预测区间配置可信度百分位，以及是否在预测中包含预测区间：

![带有预测区间选项的下拉菜单：90%、95% 和 99%。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/forecast_prediction_intervals.png)

如果不想在预测中显示预测区间，请清除该复选框。要设置预测区间，请选择一个值或输入自定义值。为可信度设置的百分位越低，预测区间越窄。

预测区间显示方式取决于预测标记的标记类型：

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>预测标记类型</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>预测区域显示方式</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">线</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">区间</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">形状、正方形、圆形、条形或饼形</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">须线</td></tr></tbody></table>

在下面的示例中，预测数据由颜色较浅的阴影圆指示，预测区间由结束于须线的直线指示：

![显示 2010 年至 2015 财年销售利润的散点图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/forecast_scatterplot.png)

## 增强预测

对于每个预测值，请考虑验证预测的质量或精度，方法是将预测度量的另一个实例从“数据”窗格拖到“标记”卡上的“详细信息”功能区，然后在右键单击字段打开上下文菜单后选择以下可用选项之一：

![一个下拉菜单，显示编辑预测公式、查看预测结果和控制工具提示的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/ForecastEnhance2.png)

有关这些选项的说明，请参见[预测字段结果](https://help.tableau.com/current/public/desktop/zh-cn/forecast_field_results.htm)。

您可重复此过程为每个预测值添加其他结果类型。有关更改结果类型的信息，请参见[预测字段结果](https://help.tableau.com/current/public/desktop/zh-cn/forecast_field_results.htm)中的“更改预测结果类型”。

通过向“详细信息”功能区添加此类结果类型，将有关预测的信息添加到基于预测数据的所有标记的工具提示。

![2015 年 4 月的预测工具提示显示销售额为 54,753 美元。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/ForecastEnhance.png)
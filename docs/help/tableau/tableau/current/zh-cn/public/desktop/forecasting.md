---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc090313fbefccbe2e428ca41676b2c93fda360aa43e863f714bc50e63f73c85
title: 预测
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/forecasting.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/forecasting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a7210142b9bc94d813b01ea604cc9d920da94ba09468c6529b26baca1ae0a63d
description: Overview of adding a forecast to a view using a date dimension and measure.
products:
  - Tableau Desktop
  - Tableau Public
---
[跳转到主要内容](#main-content)

# 预测

当视图中至少有一个日期维度和一个度量时，您可以向视图中添加预测。如果您对预测建模（也在 Tableau 中提供）感兴趣，请参见[预测建模函数在 Tableau 中的工作方式](https://help.tableau.com/current/public/desktop/zh-cn/predictions_overview.htm)。

若要启用预测，请右键单击（在 Mac 上按住 Control 单击）该可视化项，并选择“预测”>“显示预测”，或选择“分析”>“预测”>“显示预测”。

如果不存在日期维度，您可以在视图中包含具有整数值的维度字段的情况下添加预测。有关详细信息，请参见[在视图中没有日期时进行预测](https://help.tableau.com/current/public/desktop/zh-cn/forecast_no_date.htm)。

可以使用 Tableau Desktop 的指数平滑模型预测定量时间系列数据。使用指数平滑，为最新观察赋予的权重比旧观察相对要多。这些模型捕获数据的演变趋势或季节性，并将数据外推到未来。预测是全自动的过程，不过可以进行配置。许多预测结果都将成为图形中的字段。

当预测显示时，度量的未来值显示在实际值的旁边。

## 预测限制

不支持对多维数据源进行预测。在 Tableau Desktop 中，只支持 Windows 中的多维数据源。

您可以发布包含预测的视图，并且当您在 Web 上查看或编辑视图时可查看预测，但是，当您在 Web 上编辑视图时，您无法修改或添加预测。

此外，如果视图包含任何以下内容，则无法向视图中添加预测：

- 表计算
- 解聚的度量
- 百分比计算
- 总计或小计
- 使用聚合的日期值设置精确日期

## 此部分中的其他文章
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 707469307b3f98bcb96a86e4fb71394e9e0dfe401ef5231df7d8973ac92b9eed
title: 预测疑难解答
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/forecast_troubleshoot.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/forecast_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 23678efb6b0e04059df1cd4af103623a50aeabc9688d78ddc811a023fe4cf08e
description: Troubleshoot forecasting issues, including null forecasts.
products:
  - Tableau Desktop
  - Tableau Public
---
[跳转到主要内容](#main-content)

# 预测疑难解答

本主题讨论在 Tableau 中使用预测时可能产生的某些问题。

## 空预测

当您使用预测但用与预测不兼容的方式修改视图时，就会产生空预测结果。具有空预测的最明显指示是视图中不显示任何预测数据，而是显示“无预测”文本。将光标悬停在此消息上可查看 Tableau 为什么无法创建预测：

![无法计算预测值，因为未选择“用零填充缺少值”选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/forecast_null_indicator2.png)

另一个指示是，“标记”卡上的“预测指示器”字段显示实际值而不是估计值：

![蓝色方块代表预测指标中的实际数据。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/forecast_null_indicator.png)

若要诊断空预测的问题，请从“分析”菜单打开“描述预测”对话框（**分析 >** **预测 >** 描述预测）以查看错误消息。然后，请参见[解决预测错误](https://help.tableau.com/current/public/desktop/zh-cn/forecast_resolve_errors.htm)以了解建议的解决方案。

Tableau 还在“预测选项”对话框中显示该错误消息（**分析 >** **预测 >** 预测选项）。

由于不能为中间具有空日期值的时间系列计算预测，因此显式或隐式筛选数据的动作可能触发空预测。工具提示上的“只保留”和“排除”命令是可隐式筛选数据的动作示例 ― 某些情况下，在显示某个预测时，将会移除这些命令。例如，如果您有从 2008 年直至 2012 年每个季度的销售时间系列，并且您排除了 2010 年第二季度的销售额值，则您会得到一个空预测，因为该时间系列是不规则的。然而，如果您排除 2008 年第一季度，那么虽然缩短了该时间系列，但该时间系列仍然是规则的。因此，仍可进行有效预测。
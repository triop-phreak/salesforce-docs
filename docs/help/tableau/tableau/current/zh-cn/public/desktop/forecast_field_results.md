---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 99d135de73e8686ca4b984efc3b51e41b5fce60a2c6033ef71a0c1e703b20113
title: 预测字段结果
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/forecast_field_results.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/forecast_field_results.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f40739f1868bf7f63d770fd6cc2efdea0d919137b2e0314139cc8b41144c2a4
description: Understand the forecast result types you can display in a view.
products:
  - Tableau Desktop
  - Tableau Public
---
[跳转到主要内容](#main-content)

# 预测字段结果

Tableau 提供了多种类型的预测结果。若要在视图中查看这些结果类型，请右键单击（在 Mac 上按住 Control 单击）度量字段，选择**“预测结果”**，然后选择一个选项。

选项包括：

- 实际值与预测值 —显示由预测数据进行扩展的实际数据。
- 趋势 — 显示移除了季节组件的预测值。
- 精度 - 显示已配置可信度的预测值的预测区间距离。
- 精度 % — 显示以百分比表示的预测值精度。
- 质量 — 按 0（最差）到 100（最好）的比例显示预测的质量。基于预测的 MASE（平均绝对标度误差），此指标定标为 MASE，此 MASE 是预测误差与自然预测误差的比值，而自然预测假定当前周期的值与下一周期的值相等。用于质量的实际公式为：
    
    100 \* MAX(1 - MASE, 0)
    
    自然预测的质量为 0。与更常用的 MAPE 指标相比，MASE 指标的优点在于：MASE 是为包含零的时间系列定义的，MAPE 则不是。此外，MASE 为误差赋予相等的权重，而 MAPE 为正误差和/或极值误差赋予更多权重。
- 上限预测区间— 假设模型质量较高，则显示高于预测值的 90、95 或 99 的置信水平（即，如果置信水平为 90，则真实未来值将在 10% 的时间内高于上限预测区间）。可信度百分比由“预测选项”对话框中的“预测区间”设置控制。请参见[配置预测选项](https://help.tableau.com/current/public/desktop/zh-cn/forecast_options.htm)。
- 较低预测区间 - 显示低于预测值的 90、95 或 99 可信度。实际区间由“预测选项”对话框中的“预测区间”设置控制。
- 指示器 - 对在预测处于非活动状态时已经位于工作表上的行显示字符串**“实际”**，对在激活预测时添加的行显示字符串**“估计”**。
- 无 — 不显示此度量的预测数据。

预测描述信息还包括在工作表描述中。请参见[获取有关工作簿中的字段和工作表的详细信息](https://help.tableau.com/current/public/desktop/zh-cn/inspectdata_describe.htm)。

## 预测新度量

将新度量添加到已启用预测的图形时，Tableau 将尝试预测未来值。

## 更改预测结果类型

若要更改度量的预测结果类型，请右键单击（在 Mac 上按住 Control 单击）度量字段，选择“预测结果”，然后选择结果类型。

![带有用于编辑预测结果类型的选项的下拉菜单。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/forecast_results_type.png)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51958599f233d571f362685e0dab7adefbd3c6474c286f320c30c1be7121646c
title: “预测选项”对话框
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/forecast_options.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/forecast_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6575c4d37ee1756a582dc087ef41027bc1545199b374535605e753ef6c661524
description: Configure forecast options including length, source data, model, and prediction interval.
products:
  - Tableau Desktop
  - Tableau Public
---
[跳转到主要内容](#main-content)

# 配置预测选项

使用“预测选项”对话框可配置预测选项，包括：

- 预测的长度
- 用于生成预测的源数据的范围和时间聚合。
- 预测模型
- 预测区间

启用预测时，可以通过选择“分析”>“预测”>“预测选项”打开“预测选项”对话框。

## 预测长度

“预测长度”部分确定预测所跨越的未来时间长度。请选择以下选项之一：

- 自动：Tableau 基于数据确定预测长度。
- 精确：将预测扩展指定数量的单位。
- 直至:将预测扩展到未来的指定时间点。

## 源数据

使用“源数据”部分可以进行指定。

- 聚合方式：指定时间系列的时间粒度。使用默认值（“自动”）时，Tableau 将选择最佳粒度进行估算。此粒度通常与可视化项的时间粒度（即预测所采用的日期维度）匹配。但是，当可视化项中的时间系列太短而无法进行估算时，有时可能并且需要使用比可视化项更精细的粒度来估算预测模型。
    
    **注意**： 当您使用整数维度（而不是日期维度）进行预测时，“聚合方式”值始终为“周期”。请参见[在视图中没有日期时进行预测](https://help.tableau.com/current/public/desktop/zh-cn/forecast_no_date.htm)。
- 忽略最后：指定实际数据末尾的周期数，这些周期在估算预测模型时应忽略。对于这些时间周期，将使用预测数据而非实际数据。使用这一功能可以修剪掉可能会误导预测的不可靠或部分末端周期。如果在**“源数据”**部分中指定的估算粒度要小于图形中的粒度，则修剪的周期为估算周期。因此，尾端实际可视化周期可能成为预测周期，它是估算粒度的实际和预测周期的聚合。但 Null 值不会用零填充，而是必须经过筛选才允许预测。
- 用零填充缺少值: 如果尝试预测的度量缺少值，您可以指定 Tableau 使用零来填充这些缺少的值。

## 预测模型

预测模型部分指定如何生成预测模型。

使用下拉菜单指定 Tableau 是选择它认为最佳的模型（自动）、不带季节性组件的最佳模型（自动不带季节性）还是您指定的模型（自定义）。

如果选择“自定义”选项，“预测选项”对话框中将会出现两个新字段，可使用这两个字段指定模型的趋势和季节特征：

![“预测模型”下拉菜单，其中包含趋势和季节选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/forecast_custom.png)

两个字段的选项相同：

- 无： 如果为“趋势”选择“无”，该模型将不针对趋势评估数据。如果为“季节”选择“无”，该模型将不针对季节性评估数据。
- 累加：累加模型是指多个独立因素的组合影响是每个因素的孤立影响的总和。可以评估视图中的数据以获得累加趋势和/或累加季节性。
- 累乘：累乘模型是指多个独立因素的组合影响是每个因素的孤立影响的乘积。可以评估视图中的数据以获得累乘趋势和/或累乘季节性。

如果可视化项中存在多个时间系列，“自定义”选项将强制使用同一自定义模型预测所有这些系列。以这种方式约束模型通常会导致比选择自动模型生成更低质量的模型。

### 累乘模型约束

- 如果要预测的度量的一个或多个值小于或等于零，或者甚至是其中一些数据点相对于其他数据点过于接近零，则不能使用累乘模型。
- 不能指定带累乘趋势和累加季节的模型，因为其结果的数值可能不稳定。

## 预测区间

可以将预测区间设置为 90%、95% 或 99%，或者输入自定义值。该值用于以下两个位置：

- 在随预测显示的预测区间中。
- 对于可用作视图中度量的预测结果类型的预测区间选项（“上预测区间”和“下预测区间”）：
    
    ![带有用于编辑预测结果类型的选项的下拉菜单。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/forecast_results_type.png)

## 预测摘要

“预测选项”对话框底部的文本框提供了当前预测的描述。每次更改上面的任一预测选项时，预测摘要都会更新。如果预测有问题，则该文本框会提供错误消息，该消息可能有助于您解决问题。请参见[解决预测错误](https://help.tableau.com/current/public/desktop/zh-cn/forecast_resolve_errors.htm)。
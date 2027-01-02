---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 897c424a038d25f5e10af088b99afe55f9d0b0b4bde30a7a66e61ca883afb611
title: 使用动态轴标题
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/dynamic_axis_titles.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/dynamic_axis_titles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6f7735b05e542571874c5f67452f4763d0408795dce034fd34801ac27e9b9eeb
description: Use dynamic axis titles that update based on a parameter or field to communicate units accurately.
products:
  - Tableau Server
  - Tableau Cloud
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 使用动态轴标题

Tableau 的灵活性使作者能够快速分析不同的数据集，并以不同方式可视化数据以进行更深入的分析。但有了这种灵活性，就有责任准确地传达可视化项中使用的数据。例如，传达根据参数值而变化的度量单位至关重要。想象一下，您正在查看显示 25 度预报的天气可视化项。在华氏温度下，该预报可能意味着一次很棒的滑雪旅行。但在摄氏温度下，该预测可能意味着需要去海滩旅行。

作为作者，您可以使用动态轴标题根据参数值或单值字段（例如，LOD 计算）更新轴标题。如果您使用[交换参数](https://help.tableau.com/current/pro/desktop/zh-cn/parameters_swap.htm)，轴标题将更新以匹配正在使用的数据。

## 支持的字段类型

若要用作动态轴标题，字段必须是：

- 单值和 [固定 LOD 计算](https://help.tableau.com/current/pro/desktop/zh-cn/calculations_calculatedfields_lod_fixed.htm)
- 参数
- 计算字段
- 排名前 1 位的集

## 配置动态轴标题

1. 从 Tableau 工作表中，将一个连续字段拖到功能区上。
2. 双击标题打开“编辑轴”对话框。
3. 在“轴标题”部分下，从列表中选择要用于轴标题的字段。
4. 关闭“编辑轴”对话框：

对于更复杂的用例，首先按照[示例：使用参数交换度量](https://help.tableau.com/current/pro/desktop/zh-cn/parameters_swap.htm)中的步骤操作。然后，执行以下步骤：

1. 双击 X 轴打开“编辑轴”对话框。
2. 在“轴标题”部分下，选择“参数”，然后选择“占位符 2”选择器。
3. 关闭“编辑轴”对话框：
4. 为使用“占位符 1”的 Y 轴重复这些步骤。

现在，当参数更改时，轴标题会更新以反映所显示的数据。

## 了解限制和极端情况

使用“智能显示”更改可视化项类型时，动态轴标题会被清除。此外，如果您使用子标题，则子标题会出现在动态轴标题之后，就像自定义标题一样。只有当您有一个连续的日期值轴被筛选到至少有两个时间段的一年时，才会填充自动子标题。在[故事](https://help.tableau.com/current/pro/desktop/zh-cn/stories.htm)（一系列协同工作以传达信息的可视化项）中使用工作表时，动态轴标题功能不起作用。
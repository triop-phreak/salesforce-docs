---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5193a9b63d40b4e5e24eda81b696930dea4ae45b69e5097c97aecb64e49c5971
title: 摘要卡
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/inspectdata_summary.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/inspectdata_summary.htm
source_site: help.tableau.com
content_type: documentation
content_hash: adb67a7b9bb9e847d648e3b3ef70654f9e87d4bab136fc200f446b2af481cd2a
description: Use the Summary Card to see quick statistics about a selection or data source.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 摘要卡

“显示/隐藏卡”工具栏菜单 ![“显示/隐藏卡”图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/worksheet_windows.png) 上的“摘要卡”提供了一种快速视图，其中包含有关选择的某一项或整个数据源的信息。

在选择视图中的数据时，“摘要卡”会更新以仅显示与选定范围的数据有关的信息：

![显示了散点图及其摘要，并选择了五个标记。该散点图的第二个版本仅显示这 5 个标记的摘要。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/viewmarks_11.png)

默认情况下，“摘要卡”显示视图中的数据的总和、平均值、最小值、最大值和中间值。摘要卡值将更新以显示当前所选数据点的这些值。（平均值是通过对所有相关值进行求和，然后除以值的总个数得出的。中间值是通过将值按从最低到最高的顺序进行排序然后选择中间值得出的。）卡顶部的计数值指示视图或所选内容中的标记数。

可使用“摘要卡”的下拉菜单来显示其他统计数据：

- **标准差**
    
    分布在平均值周围的数据的一种度量，使用数据本身的单位进行测量。样本标准差是总体标准差的一个无偏估计值，略微对其进行了修正。此标准差包含修正。
- **第一个四分位点**
    
    一种位置度量，通常用于其他四分位点以提供可靠的分布度量。此处的可靠是指对离群点不像对标准差那么敏感。第一个四分位点是第 25 个百分位，通常是箱线图中下面的直线。
- **第三个四分位点**
    
    一种位置度量，通常用于其他四分位点以提供可靠的分布度量。此处的可靠是指对离群点不像对标准差那么敏感。第三个四分位点是第 75 个百分位，通常是箱线图中上面的直线。
- **偏度**
    
    数据的一侧具有极值的趋势的度量。正的偏度值表示极值出现在右侧，而负的偏度值表示极值出现在左侧。
- **超值峰度**
    
    数据比正态分布具有更多极值或无关值的趋势的度量。正态分布的峰值为 3，因此该值是峰值减 3。
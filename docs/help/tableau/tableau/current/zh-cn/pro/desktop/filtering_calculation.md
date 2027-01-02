---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c194e82347884889bb49572aa81940e91cb0ae787573229073e6bcd7721062c2
title: 创建切片筛选器
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/filtering_calculation.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/filtering_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d951ac8a28a40228c4850e36d71f973e8bc2ca584f5ca2f7672ec95c4b127f2c
description: Create slicing filters for multidimensional data sources in Tableau.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 创建切片筛选器

切片筛选器也称为切片器或计算筛选器，是针对多维数据源的行为方式不同于针对关系数据源的行为方式的维度筛选器。

在 Tableau 中，只支持 Windows 中的多维数据源。

以下情况下存在切片筛选器：

- 放在“筛选器”功能区上的维度还不在视图中的任何其他功能区上。
- 筛选器被定义为包含多个值。例如：
    
    ![计算筛选器对话框，其中选择了“常规”选项卡并从类别列表中选择了家具和办公用品类别。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/caclfilter_1.png)

对于关系数据源，切片筛选器没有什么值得注意的。Tableau 会使用配置的聚合重新计算视图中每个度量的值。

但是，由于多维数据源包含数据源中聚合的数据，因此无法通过单个度量值为维度筛选器切下的“切片”定义聚合。因此，Tableau 会自动执行汇总。并且因为定义了多个值，所以结果是一组总和的总和。

例如，请考虑下面显示的视图，该视图按地区和省/市/自治区来显示利润。

![显示按州和地区划分的利润的条形图。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/hve_calcfilter1.png)

然后向这些数据应用一个包括“Quarter”维度的“Q3”和“Q4”成员的切片筛选器。

![电子表格的筛选器菜单，显示选项“常规”、“条件”、“顶部”、“全部”、“0”、“1”、“第 1 季度”、“第 2 季度”、“第 3 季度”和“第 4 季度”。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/hve_calcfilter2.png)

在生成的视图中，西部区域中“Oregon”的利润现在为 2,567。此数字是通过对“Qtr3”和“Qtr4”的数据值进行求和而计算出的。

![显示各州利润的条形图，其中俄勒冈州西部的利润最高。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/hve_calcfilter3.png)

您在以上视图中“筛选器”功能区上看到的求和符号 (Σ) 表明这是一个切片过滤器。如果字段的原始聚合未相加（例如“不重复计数”），则您在应用切片筛选器后看到的值可能会出乎意料。
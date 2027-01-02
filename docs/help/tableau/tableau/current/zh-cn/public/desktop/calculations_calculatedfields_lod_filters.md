---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4e1d587c9d52178e80332c7ed621850ef2f7e5a1311432e975fc3fdecb6815ee
title: 筛选器和详细级别表达式
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/calculations_calculatedfields_lod_filters.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/calculations_calculatedfields_lod_filters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eab776a64856d56f64b6d95ada3c7d9fef6bd4aa2dc47a63cf91743508a22ed7
description: Understand where Level of Detail expressions are evaluated in Tableau's order of filters.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[跳转到主要内容](#main-content)

# 筛选器和详细级别表达式

Tableau 中有几种不同种类的筛选器，它们将按以下顺序从上至下执行。

![筛选器类型列表包括数据提取、数据源、上下文、维度、度量和表计算筛选器。 ](/tableau/current/zh-cn/public/desktop/zh-cn/Img/calculations_lod_filters.png)

右侧的文本显示在此序列中的何处执行详细级别表达式。

如果要依据数据源创建 Tableau 数据提取，则数据提取筛选器（显示为橙色）是唯一相关的筛选器。表计算筛选器（深蓝色）在计算执行之后应用，因此会隐藏标记，而不筛选掉计算中使用的基础数据。

如果您熟悉 SQL，您可以将度量筛选器想像为相当于查询中的 HAVING 子句，并将维度筛选器想像为相当于 WHERE 子句。

FIXED 计算在维度筛选器之前应用，因此，除非您将“筛选器”功能区上的字段提升到[使用上下文筛选器](https://help.tableau.com/current/public/desktop/zh-cn/filtering_context.htm)，否则将会忽略这些计算。例如，假设您在视图中的一个功能区上有以下计算，并在其他功能区上有 \[State\]：

`SUM([Sales]) / ATTR({FIXED : SUM([Sales])})`

此计算将为您提供州/省/市/自治区的销售额与总销售额的比率。

如果随后将 \[State\] 放在“筛选器”功能区上以隐藏某些州/省/市/自治区，则筛选器将只会影响计算中的分子。由于分母是 FIXED 详细级别表达式，因此它仍然会将仍在视图中的州/省/市/自治区的销售额与所有州/省/市/自治区（包括已从视图中筛选掉的州/省/市/自治区）的总销售额相除。

INCLUDE 和 EXCLUDE 详细级别表达式在维度筛选器之后考虑。因此，如果您想将筛选器应用于 FIXED 详细级别表达式但不想使用上下文筛选器，请考虑将它们改写为 INCLUDE 或 EXCLUDE 表达式。
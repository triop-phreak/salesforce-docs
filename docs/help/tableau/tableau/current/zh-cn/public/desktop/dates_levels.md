---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d48cea986361e1ec32878df4b8116e185be4b74825aa413fd9b0a1849dacdba
title: 更改日期级别
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/dates_levels.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/dates_levels.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2027afc58cae760c9f1a206a3f90f5a7a7de56349b474f1985b1d5a3d4f84dce
description: Change the date level of a field-such as year, quarter, or month-on shelves in a view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 更改日期级别

若要更改字段的日期级别，请将其拖动到“行”或“列”（或另一个功能区），单击其上下文菜单，然后选择一个级别。

每个级别都有一个预览，用于指明设置的效果。

![选择数据级别。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/date_level_selection.gif)

**了解更多信息：**有关日期的相关概念，请参见 Tableau 传道大使 Josh Milligan 的 [VizPainter](https://vizpainter.com/) 博客中的 [Dates in Tableau make me want to tear my hair out!（Tableau 中的日期令我抓狂！）](https://vizpainter.com/dates-in-tableau-make-me-want-to-tear-my-hair-out/)。有关日期部分和日期值工作方式的深入演示，请参见免费视频演示文稿 [Greatest of All Time Analytics: Conquering Date Calculations（所有时间分析的最精彩之处：攻克日期计算）](https://tc19.tableau.com/learn/sessions/greatest-all-time-analytics-conquering-date-calculations)（58 分钟）。

在 Tableau Desktop 中，只支持 Windows 中的多维数据集（多维）数据源。对于多维数据集（多维）日期，上下文菜单中可用的级别由在日期分层结构中定义的级别确定。

## 日期级别设置

日期级别设置按日期部分和日期值的小节进行组织。

日期部分为您提供聚合到日期特定部分级别的数据。例如，任何一年的五月或任何一个月的第八天。

![突出显示以下日期选项的下拉菜单：年、季度、月、日等。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/date_level_date_part.png)

_日期部分_

日期值为您提供截断到特定级别的实际日期，例如 2015 年 5 月 或 2015 年 5 月 8 日。

![突出显示以下日期值的下拉菜单：年、季度、月、周数、日等。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/date_level_date_value.png)

日期值（也称为截断的日期或日期截断）

若要获取最精细的详细级别（也称为行级别或记录级别数据），您可以选择“确切日期”。

![突出显示了精确的日期选项的下拉菜单。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/date_level_exact.png)

确切日期

在选择特定级别后，Tableau 会对日期字段执行计算。假设数据源中的特定行具有日期条目“01/23/16”。年度为 2016，季度为 1（因为 1 月在第 1 季度中），周数为 4（因为 1 月 23 日在第 4 周中）。

如何计算日期级别取决于为数据源配置日期属性的方式。有关详细信息，请参见[数据源的日期属性](https://help.tableau.com/current/public/desktop/zh-cn/date_properties.htm)。

**注意：**并非所有日期级别都始终相关。举例来说，如果日期格式不包含小时、分钟、秒等时间信息，则这些选项不会向视图中添加任何数据。

## 在同一可视化项中使用多个日期级别

您可以在不同的详细级别上同时使用日期。为此，请单击视图中日期字段上的 ![一个加号。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/symbol_plusminus.png) 控件。这称为下钻到日期。举例来说，如果您下钻到离散日期“YEAR(Order Date)”中，Tableau 会在初始日期的右侧添加另一个字段“QUARTER(Order Date)”。您可以继续下钻，直至达到该日期字段的最精细粒度为止。

也可以将日期字段拖到“行”或“列”功能区中多次，以便将它们进行嵌套并在各个不同的详细级别下钻到这些日期字段中。

例如，此视图下钻到年度级别中以便也显示季度级别。

![显示 2012 年至 2015 年按季度划分的利润和销售额的折线图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/dates_3.png)

通过移除一个日期字段，然后从剩余日期字段的上下文菜单中选择“月份”，您可以显示所有年份中的每个月。

![按月显示利润和销售额的折线图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/dates_4.png)

若要显示更精细的粒度，请从字段上下文菜单的下方连续部分中选择“月份”。

![字段上下文菜单，具有按月、季度、年等筛选数据的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/dates_4point5.png)

然后 Tableau 会按逐月粒度级别显示可用年份范围内的日期。

![显示利润和销售趋势的折线图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/dates_5.png)
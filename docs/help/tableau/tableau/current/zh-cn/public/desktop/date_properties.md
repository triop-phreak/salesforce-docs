---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 644f3d5f9a04bdff98e9cde014fd877c895a256189ae48f79f1e02a869739079
title: 日期属性
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/date_properties.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/date_properties.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 94ab7a15b6a3beb9766b9946f9b862f225fe1cabba96eea47068a6816e07d550
description: Set date properties for a data source, including calendar, week start, and fiscal year start.
products:
  - Tableau Desktop
  - Tableau Public
---
[跳转到主要内容](#main-content)

# 数据源的日期属性

可以设置数据源的日期属性。为此，请右键单击（在 Mac 上按住 Control 单击）“数据”窗格中的数据源，并选择“日期属性”。该

## 日期属性选项

### 默认日历

指定要使用哪个日历系统：“标准公历”或“ISO-8601 基于周”。设置默认日历可确定默认情况下如何在视图中使用日期。请参见[日期函数](https://help.tableau.com/current/public/desktop/zh-cn/functions_functions_date.htm)。

![日期属性窗口，显示配置日期的选项，例如默认日历类型、周开始日、会计年度开始月份和日期格式。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/date_properties.png)

### 周开始

指定将哪一天视为一周的第一天。您可以通过包含一个 `start_of_week` 参数来覆盖某些日期函数的数据源级别周开始。请参见[日期函数](https://help.tableau.com/current/public/desktop/zh-cn/functions_functions_date.htm)。

有时，此设置的初始值由数据源确定。如果数据源未初始化周开始日，Tableau 将查阅系统的区域设置。被视为一周第一天的日期因区域而异。例如，周日是美国一个星期中的第一天，而周一是欧盟一个星期中的第一天。

此设置对于多维数据源不可用，因为此信息是在多维数据集设计器创建日期时间维度时定义的。

创建数据源后，周开始值不会自动更新以与主机操作系统保持同步（例如，如果在其他国家/地区使用已发布的数据源）。日历控件反映工作簿的区域设置而不是数据源的“周开始”设置。

**注意**：例外情况是显示周数的周截断。此函数使用数据源的周开始设置在日历中提供一致的周数值。

### 会计年度开始

指定将哪个月视为会计年度的第一个月。此设置应用于整个数据源。

#### 特定日期字段

若要指定特定字段是使用标准日历（1 月 1 日 - 12 月 31 日）还是会计日历： 

1. 在“数据”窗格中右键单击字段
2. 选择“默认属性”\>“会计年度开始”

然后对于视图中的任何日期字段，您可以指定是使用标准日历还是财政日历。有关详细信息，请参见[会计日期](https://help.tableau.com/current/public/desktop/zh-cn/dates_fiscal.htm)。

### 日期格式

指定工具提示或标签等位置中日期字段的默认格式。若要覆盖默认日期格式，请右键单击数据窗格中的字段，并选择“默认属性”\>“日期格式”，然后设置格式。

## 周日排序

如果 Tableau 按字母顺序对一周中的日期名称进行排序，请检查您的工作簿区域设置。本地设置告知 Tableau 如何按正确的时间顺序对一周中的日期进行排序。有关设置区域设置的信息，请参见[语言和区域设置](https://help.tableau.com/current/public/desktop/zh-cn/workbook_language.htm)。

如果支持的区域设置均不适合，您可以手动对周日进行排序。请参阅[在可视化项中对数据进行排序](https://help.tableau.com/current/public/desktop/zh-cn/sortgroup_sorting_computed_howto.htm)。

## 支持的日期格式

在处理日期时，Tableau 将自动从数据源中检索日期格式。

有关支持的日期格式的列表，请参见[自定义日期格式](https://help.tableau.com/current/public/desktop/zh-cn/dates_custom_date_formats.htm)中支持的日期格式符号的表格。
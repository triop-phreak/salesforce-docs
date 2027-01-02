---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 68327fdb227a95072ccf2153be8e86c5868d5c0f60f4ec78fda4c5599a68e4c0
title: 创建相对日期筛选器
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/qs_relative_dates.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/qs_relative_dates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a068becd9db7df45daddb8e0a3eecbfc032e832e13dc35254b6f716b86104a6
description: Create relative date filters that dynamically show recent time periods.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 创建相对日期筛选器

相对日期筛选器会动态更新，以显示相对于视图打开时间的时间周期，例如当前周、年初至今或过去 10 天。相对日期筛选器便于创建始终显示最新数据的视图。

### 步骤 1：将日期字段拖到“筛选器”功能区

将日期字段从“数据”窗格拖到“筛选器”功能区上。在“筛选器字段”对话框中，选择“相对日期”，然后选择“下一步”。

![“筛选器字段”对话框，带有按相对日期或日期范围进行筛选的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/qs_relative_dates1.png)

### 步骤 2：选择时间单位

在“筛选器”对话框中，选择“相对日期”，然后为筛选器选择时间单位。例如，若要仅显示前三周，请选择“周”。

![带有用于筛选日期的选项的对话框。您可以按特定日期或相对日期进行筛选，例如本周、上周或下周。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/qs_relative_dates2.png)

### 步骤 3：定义日期时间段

使用“筛选器”对话框下半部分中的选项来指定要在视图中包括哪个日期时间段例如，若要显示最近三周，请选择“前”，然后输入数字 3。

![一个下拉菜单，包含按相对日期进行筛选的选项，包括上一个、即将到来或当前周。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/qs_relative_dates3.png)

所选的特定时间范围显示在“筛选器”对话框的右上方。

![可视化项筛选为从 2015 年 4 月 26 日至 2015 年 5 月 2 日的相对日期。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/qs_relative_dates4.png)

**注意：**“前”日期时间段包括完整的当前时间单位，即使某些日期尚未发生。举例来说，如果选择前一个月，且当前日期为 1 月 7 日，则 Tableau 将显示 1 月 1 日至 1 月 31 日的日期。

### 步骤 4：观察视图更新

视图现在将更新，始终显示您选择的相对日期范围。

![显示订单日期内的利润趋势的折线图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/qs_relative_dates5.png)

创建后，您可以在视图中将相对日期筛选器显示为卡片。请参见[在视图中显示交互式筛选器](https://help.tableau.com/current/public/desktop/zh-cn/filtering.htm#ShowFilter)。若要确认特定日期范围，用户可以选择筛选器卡上的菜单：

![可视化项筛选为从 2018 年 1 月 1 日到 2020 年 12 月 31 日的相对日期。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/qs_relative_dates6.png)
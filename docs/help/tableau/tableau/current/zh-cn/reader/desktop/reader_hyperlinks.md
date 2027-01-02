---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ae75c9b71a1d39d3ec54874480716f17047f53f0d437287b19972c634a69455
title: 使用动作来访问链接的数据
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/reader/desktop/reader_hyperlinks.md
canonical_url: https://help.tableau.com/current/reader/desktop/zh-cn/reader_hyperlinks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1cbe1776e06d3bb5e7ba5ddcfa7b10b2c56992d07f5d4fbf0ebdda29c797b029
description: 某些视图可能包含动作，这些动作将一个视图中的信息与其他视图关联，或链接到外部信息。这些动作可为数据添加上下文并且可以将分析结果连接到网页、文件和其他工作表。例如，一个显示特定街区房屋销售情况的视图可能包含指向以下各项的链接：街区的人口普查数据、房屋的卫星图像，以及显示该区域中类似房屋的其他工作表。
---
[跳转到主要内容](#main-content)

# 使用动作来访问链接的数据

某些视图可能包含_动作_，这些动作将一个视图中的信息与其他视图关联，或链接到外部信息。这些动作可为数据添加上下文并且可以将分析结果连接到网页、文件和其他工作表。例如，一个显示特定街区房屋销售情况的视图可能包含指向以下各项的链接：街区的人口普查数据、房屋的卫星图像，以及显示该区域中类似房屋的其他工作表。

在 Reader 中，您可能会看到三种动作：

- 筛选器动作 - 筛选器动作使用一个视图中的选定内容来筛选其他视图中显示的数据。
- 突出显示动作 - 突出显示动作使用一个视图中的选定内容来突出显示其他视图中的相关数据。
- URL 动作。- URL 动作指向网页、文件或其他 Web 资源。

只需将鼠标悬停在标记上方、选择标记或者右键单击标记并选择菜单选项，便可以设置动作以运行。

注意： 超链接不是对每个工作表和标记都始终可见。因为超链接映射到数据源中的特定字段，所以链接只在使用包含必要参数的映射字段和标记的工作表中才可见。

例如，以下视图显示了从 Reader 中的地图视图链接到特定位置的卫星图像的 URL 链接。

![](/tableau/current/zh-cn/reader/desktop/zh-cn/Img/links3_522x470.png)
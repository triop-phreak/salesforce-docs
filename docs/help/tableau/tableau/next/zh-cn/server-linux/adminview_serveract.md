---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 75104cafb0419a664f437f257e2544d65594e9c50b51223cef5955633700652f
title: 到视图的流量
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server-linux/adminview_serveract.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-cn/adminview_serveract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08034355164f1ecbe74fe93e63972db3297966fe2aa357241f9b19fcd4e5d42d
description: Use the Traffic to Views admin view to see how much user traffic individual views receive.
---
[跳转到主要内容](#main-content)

# 到视图的流量

“到视图的流量”视图使您能够查看有多少用户流量进入了视图。

可通过选择视图、工作簿和时间范围来筛选显示的信息以及信息所在的时间范围。服务器管理员可指定站点。

![两个折线图显示两个不同用户按天和时间的总浏览次数。](/tableau/next/zh-cn/server-linux/zh-cn/Img/adminview_user_traffic_views.png)

视图顶部的时间表显示在指定时间范围内（默认值为过去 7 天）视图的使用情况：

- 视图总计数(按天)是多少 — 此图基于设置的筛选器显示按天列出的视图总计数。将鼠标指针悬停在折线的一个点上以查看视图计数。选择点以根据所选的内容更新视图上的其他部分。
- 视图总计数(按时间)是多少 — 此图按一天中的时间显示视图计数。筛选器和任何所选内容影响此图形。

视图底部的两个条形图显示视图顶部的“最小视图计数”筛选器所筛选出的结果。这些条形图显示最经常访问的视图以及最经常访问视图的用户。只会显示计数大于或等于最小视图计数值的那些视图和用户：

- 查看次数最多的是哪些视图 — 此图列出最经常访问的视图。与视图的其他部分类似，信息由筛选器和您所选的任何内容限制。
- 谁最经常访问视图 — 此图显示最常访问视图的用户，由筛选器和您选择的任何内容限制。
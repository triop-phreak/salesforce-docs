---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5d26ce504a601aff6a74b64ee255f7d395166595f94c6fc93f0dec0b7c696e6
title: 到数据源的流量
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/adminview_datasources.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/adminview_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b98cacaa24ab1d1aee4eb1e22b29248eb5a7c0895e1adac9b45673ee265a7d07
description: Use the Traffic to Data Sources view to see which published data sources are most heavily used.
---
[跳转到主要内容](#main-content)

# 到数据源的流量

“到数据源的流量”视图使您能够查看 Tableau Server 安装上数据源的使用情况。这可帮助您确定使用量最大的数据源以及较少使用的数据源。可通过选择数据源、对该数据源执行的动作以及时间范围来筛选看到的信息。服务器管理员可指定站点。

![折线图展示的是过去七天数据源的每日总使用量，在 1 月 30 日达到峰值 35。](/tableau/current/zh-cn/server-linux/zh-cn/Img/adminview_datasource.png)

视图顶部的时间表显示在指定时间范围内（默认值为过去 7 天）数据源的使用情况：

- 数据源总用量(按天)是多少 — 此图基于设置的筛选器显示按天列出的数据源总用量。将鼠标指针悬停在折线上以查看计数。选择点以根据所选的内容更新视图上的其他部分。

视图底部的两个条形图显示视图顶部的“最少交互”筛选器所筛选出的结果。这些条形图显示使用量最大的数据源，以及最经常使用数据源的用户。只会显示交互计数大于或等于最小交互值的那些数据源和用户：

- 使用次数最多的是哪些数据源 — 此图列出使用次数最多的数据源。与视图的其他部分类似，信息由筛选器和您所选的任何内容限制。
- 谁最经常使用数据源 — 此图显示最经常使用数据源的用户。此项受筛选器和您所选的任何内容影响。
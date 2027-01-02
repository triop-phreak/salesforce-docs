---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 67eb5fffe730adc7c4a3327b5e84a923666e2c112fd21391f5c7d848f567f7c2
title: 到 Bridge 连接数据源的流量
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/adminview_bridge_datasources.md
canonical_url: https://help.tableau.com/current/online/zh-cn/adminview_bridge_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d6d746dafb27e666e72b76b7ad220ca8559679ced3ca3106a7db1d78672b6b2f
description: Use the Traffic to Bridge Connected Data Sources view to monitor usage of live Bridge data sources.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 到 Bridge 连接数据源的流量

“到 Bridge 连接数据源的流量”管理视图使站点管理员能够查看包含实时连接的数据源的使用情况。此视图可帮助您确定使用量最大的数据源以及较少使用的数据源。可通过选择 Bridge 客户端名称、数据源以及时间范围来筛选看到的信息。

此视图显示过去 30 天内 Tableau Cloud 活动的快照。

![显示过去七天 Bridge 数据源使用情况和用户活动的仪表板。](/tableau/current/zh-cn/online/zh-cn/Img/adminview_bridge_datasources.png)

视图顶部显示在指定时间范围内（默认值为过去 7 天）数据源的使用情况：

- 项目使用的数据源用量是多少 — 此视图基于设置的筛选器显示项目的数据源总用量。将光标悬停在标记上以查看数据源的使用次数。选择标记以根据所选的内容更新视图上的其他部分。
- 数据源总用量(按天)是多少 — 此视图基于设置的筛选器显示按天列出的数据源总用量。将光标指针悬停在折线上以查看计数。选择点以根据所选的内容更新视图上的其他部分。

视图底部的两个条形图显示按“最少交互”筛选出的结果。这些条形图显示使用量最大的数据源，以及最经常使用数据源的用户。只会显示交互计数大于或等于最小交互值的那些数据源和用户：

- 使用次数最多的是哪些数据源 — 此视图列出使用次数最多的数据源。与视图的其他部分类似，信息由筛选器和您所选的任何内容限制。
- 谁最经常使用数据源 — 此视图显示最经常使用数据源的用户。此项受筛选器和您所选的任何内容影响。
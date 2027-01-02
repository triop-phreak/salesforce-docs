---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 083ea9abda3092e66167240710e16af8ad28978b997f6d64f32180a058855aff
title: 加载时间统计数据
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1568f6fb0f1c2c365015d453004222f98e5048d1001b0d538d0b94828d1a14a7
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[跳转到主要内容](#main-content)

# 加载时间统计数据

“加载时间统计数据”视图显示在服务器性能方面哪些视图开销最大。可按视图和时间范围进行筛选。服务器管理员可按站点进行筛选。也可以使用“加载时间”滑动筛选器根据以秒为单位的加载时间来限制视图。加载时间适用于服务器。根据您的客户端浏览器和网络，实际加载时间可能略有不同。

“平均加载时间”图形根据您设置的筛选器显示视图的平均加载时间。将鼠标悬停在某个点上可查看详细信息。选择线上的一个点以针对所选内容更新视图的其余部分：

![折线图显示过去一小时内视图的加载时间，而散点图显示单个视图的加载时间。](/tableau/current/zh-cn/server-linux/zh-cn/Img/adminview_loadtime.png)

“确切加载时间”视图显示所列视图的确切加载时间。垂直线显示每个视图的平均加载时间。选择一个标记可查看特定视图加载实例的详细信息：

![包含视图及其加载时间列表的表。](/tableau/current/zh-cn/server-linux/zh-cn/Img/adminview_load_time_exact.png)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4314b6abb413449e3e26321e02479bc3f8ee8ef7aa56db83a3b8318e4d93afa
title: 加载时间统计数据
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server-linux/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-cn/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ddcfd290caf3dc6ff9ee1a2f700f6b7c8f58c1ebb7534f3e15e1b12ce9314ffb
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[跳转到主要内容](#main-content)

# 加载时间统计数据

“加载时间统计数据”视图显示在服务器性能方面哪些视图开销最大。可按视图和时间范围进行筛选。服务器管理员可按站点进行筛选。也可以使用“加载时间”滑动筛选器根据以秒为单位的加载时间来限制视图。加载时间适用于服务器。根据您的客户端浏览器和网络，实际加载时间可能略有不同。

“平均加载时间”图形根据您设置的筛选器显示视图的平均加载时间。将鼠标悬停在某个点上可查看详细信息。选择线上的一个点以针对所选内容更新视图的其余部分：

![折线图显示过去一小时内视图的加载时间，而散点图显示单个视图的加载时间。](/tableau/next/zh-cn/server-linux/zh-cn/Img/adminview_loadtime.png)

“确切加载时间”视图显示所列视图的确切加载时间。垂直线显示每个视图的平均加载时间。选择一个标记可查看特定视图加载实例的详细信息：

![包含视图及其加载时间列表的表。](/tableau/next/zh-cn/server-linux/zh-cn/Img/adminview_load_time_exact.png)
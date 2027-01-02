---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 866f7c87fc907f7074ca2e0430a788c7d80025d16c80080c6f79e3de05268beb
title: Bridge 数据提取
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/adminview_bridge_extract.md
canonical_url: https://help.tableau.com/current/online/zh-cn/adminview_bridge_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28427237da1c7af1a02d3037bd08291302cfe3d2c0a908e243e3341f19051e08
description: Use the Bridge Extracts view to monitor 30 days of extract refresh activity by Tableau Bridge clients.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# Bridge 数据提取

“Bridge 数据提取”管理视图捕获 Tableau Bridge 最近 30 天进行的刷新活动。

![折线图显示数据提取随时间推移的刷新情况，第二个图表则按原因显示数据提取失败的次数。](/tableau/current/zh-cn/online/zh-cn/Img/adminview_bridge_extracts.png)

这个预构建的管理视图可帮助回答站点管理员对一个或全部注册到站点的 Bridge 客户端执行的刷新可能具有的疑问：

- **错误率：**刷新成功和失败的频率如何？如果刷新失败，原因是什么？
- **进行的请求数：**安排了多少次刷新？
- **经过的时间：**刷新花费了多长时间？
- **饱和性：**每个客户端的忙碌程度如何？

您可以按客户端名称、数据提取数据源的创建时间、数据提取数据源名称和刷新持续时间筛选视图。

### 有关此视图的注意事项

- 如果在管理视图中看不到任何数据，请验证是否有与您的站点关联的 Bridge 客户端。或者，更改视图右上角的“已创建数据提取”筛选器的值。
- 如果您没有在视图中看到您期望的基于持续时间的数据，请通过单击“显示所有值”(![带有红色 X 标记的筛选器图标。](/tableau/current/zh-cn/online/zh-cn/Img/adminview_show_all_values.png)) 图标清除“刷新的平均持续时间(秒)”筛选器。
- 在“常见数据提取刷新失败”表中，将鼠标指针悬停在每个条形上以查看错误和错误详细信息。如果存在多个与错误关联的数据源，则改为显示星号(\*)。
- 在某些情况下，_“数据提取的 Bridge 任务”_视图上的数据缺失或不完整。这是因为该视图不包含某些作业，例如已取消或失败的作业。使用_“数据提取后台任务”_查看特定于数据提取的任务。
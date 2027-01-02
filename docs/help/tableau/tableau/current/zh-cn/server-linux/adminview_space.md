---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 225ac875450b733dddf2feb3e556701e5c937b8732c126068bc863777ca99ccf
title: 空间使用情况统计数据
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/adminview_space.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/adminview_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8684dce56fe30d360d767d945d5daede9cb2191186c76c1ba1c70116da2b91fa
description: Use the Stats for Space Usage view to identify which content uses the most disk space by user and project.
---
[跳转到主要内容](#main-content)

# 空间使用情况统计数据

通过“空间使用情况统计数据”视图，可以确定哪些 Tableau 内容占用的服务器磁盘空间最多。磁盘空间使用情况按用户、项目以及 Tableau 内容（工作簿、数据源、流程输出或虚拟连接）的大小显示，并舍入为最接近的数字。

请注意，虚拟连接需要 Data Management。有关详细信息，请参见[关于 Data Management](https://help.tableau.com/current/server-linux/zh-cn/dm_overview.htm)。

若要打开此视图，请单击左侧导航中的“站点状态”，然后在“仪表板”下，单击“空间使用情况统计数据”。

![管理视图中的条形图显示站点的空间利用率，按用户、项目、工作簿和数据源分类。](/tableau/current/zh-cn/server-linux/zh-cn/Img/adminview_space.png)

使用“最小大小”筛选器，根据流程输出的空间占用量来控制显示哪些 Tableau 内容。

三个条形图为您提供有关 Tableau Server 上的空间使用情况的信息：

- 哪些用户使用最多空间 — 此图显示其拥有的数据源和工作簿占用最多空间的用户。单击用户名以筛选该用户接下来的两个图形。单击用户的数据源条形或工作簿条形以针对该用户筛选该对象类型接下来的两个图形。单击所选用户或条形以清除选择。
- 哪些项目使用最多空间 — 此图显示所含数据源和工作簿使用最多空间的项目。如果在“哪些用户使用最多空间”中选择了用户或对象类型，此图将显示特定于所选内容的信息。
- 哪些工作簿、数据源、流程和虚拟连接使用的空间最多 — 这显示了哪些 Tableau 内容占用的空间最多。条形将根据自上次刷新以来的时间长度进行颜色编码。

将光标移到任何条形上可显示使用情况详细信息：

![用户按站点组织，并在管理视图中以条形图显示各自的空间利用率。](/tableau/current/zh-cn/server-linux/zh-cn/Img/adminview_space_usage02.png)

单击某个条形将其选定，并根据该选择更新视图的其他区域。
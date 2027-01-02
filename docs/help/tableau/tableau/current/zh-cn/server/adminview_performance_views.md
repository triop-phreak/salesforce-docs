---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cf5b9797cd0e6444cdd7aef56d4fb76cc8dd6313ea8c4acba5e57524b195a0d9
title: 视图性能
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/adminview_performance_views.md
canonical_url: https://help.tableau.com/current/server/zh-cn/adminview_performance_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b854ede8030bfad50e4040295b4a3fde9465307bdd4c78be593bf9a97f0ec45
description: Use the Performance of Views admin view to see view load times and concurrent session counts.
---
[跳转到主要内容](#main-content)

# 视图性能

**注意：** 只有服务器管理员才能使用此视图。若要访问多站点部署上的服务器页面，请单击站点菜单，然后选择**“管理所有站点”**。有关如何导航到管理视图的信息，请参见[管理视图](https://help.tableau.com/current/server/zh-cn/adminview.htm) 。

“视图性能”管理视图显示视图加载所花费的时间，以及服务器上一次运行的会话数。

**重要信息：**如果要从旧版本的 Tableau Server 升级到版本 2025.1.x 或更高版本，请注意，视图显示的计算方式会使加载时间看起来会显着增加。这并不反映视图性能的实际变化。这是由于图形显示方式发生了变化。

![时间序列图显示过去一周的视图加载时间，条形图显示会话计数，水平条形图描绘单个视图。](/tableau/current/zh-cn/server/zh-cn/Img/adminview_performance_of_views.png)

您可以将会话数中的峰值与缓慢加载时间中的峰值进行比较，确定一天中高用户流量拖慢服务器性能的时段。您也可以按加载时间查看单独的视图，了解哪些视图的加载时间最长。有关如何优化服务器的信息，请参见[针对用户流量进行优化](https://help.tableau.com/current/server/zh-cn/perf_optimize_user_traffic.htm)。

某些视图不管什么时候查看都会花费很长时间加载。可以使用“加载时间统计数据”管理视图来确定哪些工作簿需要优化。可以通过下面的一些简单方式来优化工作簿：

- 在每个视图中显示较少的信息。
- 分解视图。
- 减少筛选器的数量。
- 使用数据提取。
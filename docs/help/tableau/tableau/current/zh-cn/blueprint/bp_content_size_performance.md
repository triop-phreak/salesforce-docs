---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 33b798aa448ae3d92aa0649ff67c49ffffe5212a5bd07c542019004df6f052b1
title: 内容大小和性能
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/blueprint/bp_content_size_performance.md
canonical_url: https://help.tableau.com/current/blueprint/zh-cn/bp_content_size_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4af9f1eeca15dcff5916ee5a413d17571f55e77e470634f5d30f3889f32632e
description: Blueprint guidance on managing workbook and data source size to protect Tableau performance.
---
[跳转到主要内容](#main-content)

# 内容大小和性能

> [!TIP]
> 
> 此内容是T ableau Blueprint 的一部分，这是一个成熟度框架，允许您放大并改进组织使用数据来推动影响的方式。若要开始您的旅程，请参加我们的[评估](https://www.tableau.com/zh-cn/learn/webinars/tableaus-blueprint-self-assessment)。

在 Tableau Server 和 Tableau Cloud 中，性能是一项共同责任，因为缓慢的仪表板和运行时间过长的数据提取刷新可能会对整个系统产生累积效应。您应该根据自己制定的性能阈值，与用户协力提高性能，使其达到期望的水平。下面的仪表板可以在 Tableau Server 和 Tableau Cloud 上的[默认管理视图](https://help.tableau.com/current/blueprint/zh-cn/bp_administrative_views.htm#default-administrative-views)中找到。要在 Tableau Server 或 Tableau Cloud 中访问管理视图，您的[站点角色](https://help.tableau.com/current/server/zh-cn/users_site_roles.htm)必须设置为 Server 管理员或站点管理员 Creator。  

1. 工作簿和数据源的大小分布情况如何？（每周）

![https://help.tableau.com/current/server/zh-cn/Img/adminview\_space.png](/tableau/current/zh-cn/blueprint/zh-cn/Img/bp_content_size_performance.png)

1. 仅适用于 Tableau Server：视图的加载时间是多长？（每周）- 您是否设置了预期加载时间，以鉴别出工作簿加载速度太慢的情况？你是否有例外情况处理程序？

![https://help.tableau.com/current/server/zh-cn/Img/adminview\_loadtime.png](/tableau/current/zh-cn/blueprint/zh-cn/Img/bp_content_size_performance_1.png)

1. 数据提取的性能如何？（每周）- 查看数据提取的成功和失败情况，并确定您当前的数据提取刷新时间是否太长。

![https://help.tableau.com/current/server/zh-cn/Img/adminview\_extract.png](/tableau/current/zh-cn/blueprint/zh-cn/Img/bp_content_size_performance_2.png)

1. 仅适用于 Tableau Cloud：Bridge 客户端当前的性能如何？（每周）

![https://help.tableau.com/current/online/zh-cn/Img/adminview\_bridge\_extracts.png](/tableau/current/zh-cn/blueprint/zh-cn/Img/adminview_bridge_extracts.png)

1. 订阅的内容是否及时交付了？（每周）

![https://help.tableau.com/current/server/zh-cn/Img/adminview\_nonextract.png](/tableau/current/zh-cn/blueprint/zh-cn/Img/bp_content_size_performance_3.png)

## Tableau 加速器

[Tableau 加速器](https://help.tableau.com/current/pro/desktop/zh-cn/accelerators.htm)是预先构建的仪表板，旨在帮助您快速启动数据分析。我们的加速器集合包括两个仪表板，管理员可以使用它们来大规模缩短仪表板加载时间；请阅读 [Tableau 博客](https://www.tableau.com/zh-cn/blog/how-improve-dashboard-load-times-people-and-processes)了解更多信息。  
  
完整的加速器集合可以在 [Tableau Exchange](https://exchange.tableau.com/) 上和 Tableau Desktop 中访问。此外，当您在 Tableau Cloud 中创建工作簿时，也可以使用部分加速器。
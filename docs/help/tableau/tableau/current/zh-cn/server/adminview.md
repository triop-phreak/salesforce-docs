---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e620a6298df6aae48d4e75184779c6a7ede4f061cc7a08228b54d4cc27b3324b
title: 管理视图
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/adminview.md
canonical_url: https://help.tableau.com/current/server/zh-cn/adminview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c16c4af216226894e757474c2ae5a89a890a337e518713a988435354b0c7297c
description: Find and navigate to pre-built admin views and Admin Insights to monitor Tableau Cloud site activity.
---
[跳转到主要内容](#main-content)

# 管理视图

“状态”页面包含一个带各种管理视图的嵌入式 Tableau 工作簿。这些视图帮助您监控不同类型的服务器或站点活动。

**重要信息：**从版本 2023.1.0 开始，如果要使用内置的管理视图，则必须安装 PostgreSQL 驱动程序。您可以在[驱动程序下载页面](https://www.tableau.com/zh-cn/support/drivers)上找到驱动程序和安装说明。  
  
**升级：**如果您是就地升级，现有的驱动程序将继续工作，您不需要安装新的驱动程序，但下载并安装驱动程序将提供最新版本。如果您通过安装新的 Tableau Server 实例进行升级，则需要下载驱动程序。

## 导航到管理视图

若要查看管理视图，请单击“状态”。站点管理员可以看到适用于其站点的管理视图。多个站点的管理员可以看到适用于当前站点的视图。

在多站点服务器上，服务器管理员可以看到整个服务器的视图。单击站点菜单，然后单击“管理所有站点”以访问服务器菜单。

![包含“主页”、“探索”、“收藏夹”、“最近”、“用户”、“组”、“计划”、“任务”、“服务器状态”和“设置”选项的菜单。](/tableau/current/zh-cn/server/zh-cn/Img/nav_status_multi_site_serveradmin.png)

若要在多站点服务器上查看单独站点的视图，请单击站点菜单，选择站点名称，然后单击“站点状态”。

![包含“主页”、“探索”、“收藏夹”、“最近”、“用户”、“组”、“计划”、“任务”、“服务器状态”和“设置”选项的菜单。](/tableau/current/zh-cn/server/zh-cn/Img/nav_status_multi_site_serveradmin01.png)

## 此部分中的其他文章
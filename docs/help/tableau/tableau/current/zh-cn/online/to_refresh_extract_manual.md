---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f8080166d9e0a11a24920874c10b82c4f21e2574e77d0a254bf06cbb6c400857
title: 手动启动刷新任务
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/to_refresh_extract_manual.md
canonical_url: https://help.tableau.com/current/online/zh-cn/to_refresh_extract_manual.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7660ce34078ecf75d2c80cb68979627b52b85b8eb7cef51660e307b7041dd0f5
description: Manually start an extract refresh task on Tableau Cloud or Bridge.
---
[跳转到主要内容](#main-content)

# 手动启动刷新任务

您可以直接在 Tableau Cloud 上刷新使用大部分云数据提供程序托管的数据的数据提取。您可以从 Tableau Bridge 中为在该处设置的数据源运行刷新。

如果数据源计划了刷新，则运行手动刷新不会影响计划。

## 在 Tableau Cloud 上运行刷新

1. 登录到向其发布数据源的 Tableau Cloud 站点。
2. 在“数据源”页面上，选择要刷新的数据源旁边的“更多操作”图标 (…)，然后从菜单中选择“立即刷新数据提取”。
    
    ![](/tableau/current/zh-cn/online/zh-cn/Img/data_source_refresh_manual_221x707.png)
3. 在“立即刷新数据提取”下，单击“增量刷新”或“完全刷新”。
    
    ![](/tableau/current/zh-cn/online/zh-cn/Img/data_source_refresh_now_617x132.png)

增量刷新

此选项仅获取新数据并将其附加到数据提取，从而缩短了下载时间。

完全刷新

此选项从头开始重建整个数据提取，这可能需要更长的时间，并且对数据库来说代价高昂。

**注意：** 对于已计划了刷新的数据源，站点管理员也可以通过“任务”\>“数据提取刷新”页面上的“动作”菜单启动刷新。

## 在 Tableau Bridge 客户端上运行刷新

从 Windows 系统托盘中打开 Tableau Bridge，并为数据源选择“立即运行”图标 (![](/tableau/current/zh-cn/online/zh-cn/Img/to_sync_runnow_icon.png))。
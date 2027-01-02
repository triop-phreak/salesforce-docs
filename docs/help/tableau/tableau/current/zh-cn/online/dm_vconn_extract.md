---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7383c144f07dff5429a93d7a4b8ab92256773a3ac843b8e50a156163983cef83
title: 为虚拟连接计划数据提取刷新
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/dm_vconn_extract.md
canonical_url: https://help.tableau.com/current/online/zh-cn/dm_vconn_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5647f14846a464cddfb3098f8c2fcde38d94cd7b065a7b4a6dc8869bd7292ba0
description: Schedule extract refreshes for the tables in a virtual connection to keep data fresh.
products:
  - Tableau Data Management
---
[跳转到主要内容](#main-content)

# 为虚拟连接计划数据提取刷新

虚拟连接的好处之一是您可以多次重用同一个数据提取，从而减少数据扩散并移除冗余数据提取刷新作业。为确保使用虚拟连接的任何内容的数据提取数据都是最新的，您可以在发布连接后为连接中的表创建数据提取刷新计划。

您还可以计划使用虚拟连接的数据源和工作簿的数据提取刷新。请参见[在 Tableau Cloud 上计划刷新](https://help.tableau.com/current/online/zh-cn/schedule_add.htm)和[按计划刷新数据](https://help.tableau.com/current/server/zh-cn/schedule_add.htm) (Tableau Server)。

## 数据提取表

请参见[提取表数据](https://help.tableau.com/current/online/zh-cn/dm_vconn_create_conn.htm#vconn_extract_table_data)。

## 在 Tableau Cloud 上计划数据提取刷新

1. 导航到虚拟连接页面。（从主页或“浏览”页面的下拉菜单中单击“虚拟连接”，然后选择您的虚拟连接。）
2. 在页面顶部，标题应该显示“数据为数据提取”。如果显示“数据为实时”，请刷新您的浏览器。
3. 选择“计划任务”选项卡，然后单击“+新建任务”。
4. “创建计划任务”对话框将打开。Tableau Server 和 Tableau Cloud 中的“创建计划任务”对话框看起来有所不同。如果您使用 Tableau Server，请参见 Tableau Server 产品帮助中的[为虚拟连接计划数据提取刷新](https://help.tableau.com/current/server/zh-cn/dm_vconn_extract.htm#schedule-extract-refreshes-on-tableau-server)。
5. 使用“重复”、“间隔”和“于”下拉列表选择刷新频率。使用“于”下的按钮选择一周中的某几天。
6. 对于多个表使用数据提取的情况，请选择“从属”或“独立”。
    - “从属”意味着如果一个或多个表的数据提取刷新作业失败，则不会更新任何数据提取。
    - “独立”意味着一个表的数据提取作业的成功或失败不会影响其他表的数据提取是否更新。
7. 选择“刷新类型”。您可以在虚拟连接编辑器中配置数据提取的类型。有关详细信息，请参见[“创建虚拟连接”页面](https://help.tableau.com/current/online/zh-cn/dm_vconn_create_conn.htm#incremental-extract)的“增量数据提取”部分。
    - “完整”意味着完整的提取刷新作业将在虚拟连接中的所有数据提取上运行，无论它们是配置为完整数据提取刷新还是增量数据提取刷新。
    - “增量”意味着增量数据提取刷新作业将在虚拟连接中的所有增量数据提取上运行。对于虚拟连接中的所有其他数据提取，将运行完整数据提取刷新作业。
8. 选择“添加或编辑表”以选择要刷新的表。
9. 选择“确定”。
10. 选择“应用”。
![](/tableau/current/zh-cn/online/zh-cn/Img/dm_vconn_online_extract_sched.png)

连接到私有网络数据的虚拟连接使用 Bridge 来使数据保持最新。有关详细信息，请参见[“配置和管理 Bridge 客户端池”](https://help.tableau.com/current/online/zh-cn/to_enable_bridge_live_connections.htm)。

## 数据提取刷新的时间限制

为了确保长时间运行的刷新任务不会占用所有系统资源，并且不会阻止站点上其他数据提取的刷新，虚拟连接的数据提取刷新有两个小时的时间限制。有关刷新任务的超时限制以及解决这些错误的建议的详细信息，请参见[数据提取刷新的时间限制](https://help.tableau.com/current/online/zh-cn/schedule_add.htm#timeout)。注意：从 Tableau Cloud 2024 年 6 月版和 Tableau Server 2024.2 开始，虚拟连接支持表数据提取的增量刷新。在该版本之前，虚拟连接仅支持完全刷新。

## 谁可以执行此操作

若要发布虚拟连接或设置权限，您必须

- 拥有虚拟连接所连接到的数据库的凭据，并且
- 是服务器或站点管理员，或是 Creator。

## 后续步骤

为虚拟连接计划数据提取刷新后，您可以[使用虚拟连接](https://help.tableau.com/current/online/zh-cn/dm_vconn_use.htm)
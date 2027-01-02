---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 85f8594db696e4626168cfe5fce09bd9f642f25f6ae47876194bd57d1c151c5e
title: 管理任务
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/task.md
canonical_url: https://help.tableau.com/current/online/zh-cn/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7d7a56a8a92eb5ff33f6e6a8ab4602641e3a6af267a1ccc2f80568d40afeb273
description: Manage scheduled extract refreshes and flow tasks on a site.
---
[跳转到主要内容](#main-content)

# 管理任务

管理员可以手动刷新数据提取或删除其计划。对于 Tableau Prep 流程，管理员可以手动运行流程、编辑和删除计划。

1. 登录到具有您想要管理的计划的站点，然后单击“任务”。
2. 选择一个或多个计划数据提取刷新。
3. 从“动作”菜单中，执行以下任意操作：
    
    - 选择“更改计划”，并从列表中选择一个新计划。
    - 选择“立即运行”以手动刷新。
        
        **注意：** 如果数据提取没有计划刷新，则您可以通过“数据连接”页根据需求刷新数据提取。
    - 选择“删除”以完全删除所选数据源的计划。

## 管理流程任务

管理员可以更改流程计划的频率、更改优先级以及编辑流程计划或手动运行流程，所以这些都可以通过“任务”页面完成。

1. 登录到具有您想要管理的计划的站点，然后单击“任务”。
2. 在“流程”选项卡上，选择要管理的一个或多个流程。
3. 从“操作”菜单中，执行以下任意操作：
    
    - 选择“立即运行”以手动运行流程。
    - 选择“编辑任务”以编辑流程任务。
    - 选择“更改计划”，从列表中选择一个新计划，然后选择“更改频率”。
    - 选择“删除”以完全移除所选流程的计划。

## 另请参见

[数据提取刷新失败时通知所有者](https://help.tableau.com/current/online/zh-cn/to_refresh_enable_emails.htm)
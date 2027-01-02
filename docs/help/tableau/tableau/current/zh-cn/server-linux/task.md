---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b33a8f1b4c7076bf7b64d67bf7b7547cd5f5ff1a18ac83015174f8a7c1433b24
title: 管理任务
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/task.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6ebb3cfb14bed81a53ddbc76a49293e8a270143805c70b8cfb227e8de1f84ce
description: Manage scheduled extract refreshes and flow tasks on a site.
---
[跳转到主要内容](#main-content)

# 管理任务

管理员可以更改与其他服务器任务相关的计划数据提取刷新的优先级、手动刷新数据提取或者删除其计划。他们还可以更改流程计划的优先级。

## 管理刷新任务

1. 登录到具有您想要管理的计划的站点，然后单击“任务”。
2. 选择一个或多个计划数据提取刷新。
3. 从“动作”菜单中，执行以下任意操作：
    
    - 选择“更改计划”，并从列表中选择一个新计划。
    - 选择“立即运行”以手动刷新。
        
        **注意：** 如果数据提取没有计划刷新，则您可以通过“数据连接”页根据需求刷新数据提取。
    - 选择“更改优先级”，并输入介于 1 到 100 之间的一个数字，以在优先级列表中上移或下移数据提取。
        
        ![用于更改所选数据提取刷新优先级的对话框。](/tableau/current/zh-cn/server-linux/zh-cn/Img/sched5.png)
    - 选择“删除”以完全删除所选数据源的计划。

## 管理流程任务

管理员可以更改流程计划的频率、更改优先级以及编辑流程计划或手动运行流程，所以这些都可以通过“任务”页面完成。

1. 登录到具有您想要管理的计划的站点，然后单击“任务”。
2. 在“流程”选项卡上，选择要管理的一个或多个流程。
3. 从“操作”菜单中，执行以下任意操作：
    
    - 选择“立即运行”以手动运行流程。
    - 选择“编辑任务”以编辑流程任务。
    - 选择“更改计划”，从列表中选择一个新计划，然后选择“更改频率”。
    - 选择“更改优先级”，并输入介于 1 和 100 之间的一个数字，以在优先级列表中将流程运行上移或下移。
        
        ![“更改优先级”对话框。](/tableau/current/zh-cn/server-linux/zh-cn/Img/prep_schedule_tasks_change_priority.png)
    - 选择“删除”以完全移除所选流程的计划。

## 另请参见

[启用数据提取刷新计划和失败通知](https://help.tableau.com/current/server-linux/zh-cn/schedule_enable.htm)
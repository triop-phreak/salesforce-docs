---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 92e6cea0ccc453bbeb8500b0ff3cb560fd7037f4d3211884559e9726b2bda2b2
title: 步骤 3：为流程任务创建计划
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server-linux/prep_conductor_create_schedule_definitions.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-cn/prep_conductor_create_schedule_definitions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2608581db22aed1f08a8f362fe135a4ed45d0f12020e50957bbdc4efde8ab28a
description: Create schedules for flow tasks on Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[跳转到主要内容](#main-content)

# 步骤 3：为流程任务创建计划

## 创建新计划：

1. 在“**计划**”选项卡上，单击“**新建计划**”。
    
    ![Tableau Server 或 Tableau Cloud 中的“计划”选项卡，显示了“新建计划”按钮。](/tableau/next/zh-cn/server-linux/zh-cn/Img/prep_conductor_schedules.png)
2. 在“**新建计划**”对话框中输入以下信息，然后单击“**创建**”。
    
    - **名称：**输入计划的描述性名称。通常，这包括计划频率的说明。
    - **类型：**选择“流程”作为任务类型。
    - **优先级：**您可以定义从 1 到 100 的默认优先级，其中 1 为最高优先级。默认情况下，将为任何分配此值。如果队列中有两个任务待定，则优先运行具有较高优先级的任务。如果没有分配任务优先级，则默认为 0，即最高优先级。只有管理员才能更改任务优先级。有关详细信息，请参见[如何划分计划服务器作业的优先级](https://help.tableau.com/current/server/zh-cn/task_prioritization.htm)。
    - **执行：**选择计划是并行运行还是按顺序运行。并行运行的计划在所有可用后台程序进程上运行，因此可以更快地完成。
    - 链接的任务（版本 2021.3 及更高版本）：如果计划可用于安排流程逐个地运行，请选中此复选框。链接任务需要并行执行方法。
        
        从版本 2022.1 开始，此选项默认情况下已启用。在以前的版本中，服务器管理员必须先为服务器启用链接任务，然后您才能配置计划以支持链接任务。有关详细信息，请参见[步骤 2：配置 Tableau Server 的流程设置](https://help.tableau.com/v0.0/server-linux/zh-cn/prep_conductor_configure_server_site_settings.htm)。
    - **频率：**您可以定义每小时、每日、每周或每月计划。
        
        ![Tableau Server 上的“创建计划”对话框。](/tableau/next/zh-cn/server-linux/zh-cn/Img/prep_conductor_new_schedule.png)

## 后续步骤

[步骤 4：安全列表输入和输出位置](https://help.tableau.com/v0.0/server-linux/zh-cn/prep_conductor_configure_network_shares.htm)

### 谁可以执行此操作

Tableau Server 管理员可以创建和修改计划。计划在服务器级别创建的，并应用于服务器上的所有站点。
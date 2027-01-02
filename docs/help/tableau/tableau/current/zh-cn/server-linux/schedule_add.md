---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b9cc0a63ab34ed407492bdaee77caa983607223eff59772695b64bb07536379
title: 按计划刷新数据
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/schedule_add.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/schedule_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db678a4a644f535c56a2f4a0c184460d0adde799ebca7e2da8ec3bedac9d22c1
description: Schedule extract refresh tasks for cloud-hosted data on Tableau Cloud.
---
[跳转到主要内容](#main-content)

# 按计划刷新数据

您可以为发布的数据提取数据源或连接到该数据提取的已发布工作簿计划刷新任务。Tableau Server 管理员可以在“计划”页面上创建新计划。有关详细信息，请参见[创建或修改计划](https://help.tableau.com/current/server-linux/zh-cn/schedule_manage_create.htm)。

有关如何刷新流程输出的信息，请参见[](https://help.tableau.com/current/server/zh-cn/prep_conductor_schedule_flow_task.htm)[计划流程任务](https://help.tableau.com/current/server-linux/zh-cn/prep_conductor_schedule_flow_task.htm)。

为了避免不必要的计划刷新，请考虑为用户提供按需刷新数据提取的权限能力。有关详细信息，请参见适用于工作簿或数据源的[刷新数据提取](https://help.tableau.com/current/server/zh-cn/permissions_capabilities.htm)。

1. 登录到 Tableau Server 时，从左侧的导航窗格中选择“浏览”，然后，根据想要刷新的内容的类型，从下拉菜单中选择“所有工作簿”或“所有数据源”。
2. 选中要刷新的工作簿或数据源的复选框，然后选择“操作”\>“刷新数据提取”。
3. 在“创建数据提取”对话框中，选择“推荐”选项卡，然后完成以下步骤：
    
    1. 选择所需的计划。
    2. 如果可用，请指定需要完全刷新还是增量刷新。
        
        默认情况下执行完全刷新。只有在发布数据提取之前，在 Tableau Desktop 或 Tableau Server 的 Web 制作中为其配置了增量刷新，增量刷新才可用。有关详细信息，请参见 Tableau 帮助中的[刷新数据提取](https://help.tableau.com/current/pro/desktop/zh-cn/extracting_refresh.htm)。
    3. 单击“计划刷新”按钮。
        
        ![用于计划数据提取刷新的对话框。](/tableau/current/zh-cn/server-linux/zh-cn/Img/schedule_add1.png)
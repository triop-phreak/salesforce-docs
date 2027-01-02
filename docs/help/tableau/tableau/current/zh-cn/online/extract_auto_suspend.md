---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 54e51d0e3f2c0bb7a6f1c252f1cf53a97f01ea1a7b50c047e7d09e1d2e2ff605
title: 自动挂起非活动工作簿和数据源的数据提取刷新
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/extract_auto_suspend.md
canonical_url: https://help.tableau.com/current/online/zh-cn/extract_auto_suspend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2dcdf764548bef6ab6f77f4f727792657da22a03da7cfc841f907495f3f92c4e
description: Automatically suspend extract refreshes for inactive workbooks and data sources to save resources.
---
[跳转到主要内容](#main-content)

# 自动挂起非活动工作簿和数据源的数据提取刷新

为了节省资源，Tableau 可以自动挂起非活动工作簿和已发布数据源的数据提取刷新任务。此功能仅适用于完全数据提取刷新，并且仅适用于运行频率高于每周的刷新任务。

它不适用于：

- 增量数据提取刷新
- 每周一次或频率低于每周一次的刷新任务
- Bridge 正在更新的已发布数据源。

在工作簿处于非活动状态 32 天后，将会暂停非活动工作簿的数据提取刷新任务。

**注意：**从 Tableau Cloud 2023 年 7 月版开始，支持自动挂起数据源的数据提取刷新。

对于工作簿，如果发生以下任何事件，则会重置工作簿非活动定时器:

- 查看工作簿工作表
- 在工作簿上设置任何数据驱动型通知或订阅
- 下载工作簿
- 移动工作簿的位置或更改所有者

对于已发布数据源，任何从数据源获取数据的事件都会导致其不活动倒数计时器被重置。这些事件包括：

- 加载连接到数据源的工作簿视图
- 访问数据源的“数据问答”页面
- Tableau Desktop 连接到数据源
- 在 Web 制作中，打开使用已发布数据源的工作簿，即使未发布工作簿
- 使用数据源作为流程输入的 Tableau Prep 流程运行（包括计划的 Prep Conductor 运行）
- 使用已发布数据源的 Tableau Pulse 指标摘要或用户视图
- 用户触发的数据源“立即运行”刷新

## 通知

电子邮件通知会在以下时间发送给工作簿或数据源的所有者：

- 在挂起数据提取刷新计划前三天
- 数据提取刷新计划挂起时

## 恢复挂起的数据提取刷新

如果有人使用工作簿，挂起的数据提取刷新不会自动恢复。它必须由站点管理员手动完成。

若要查看和恢复挂起的数据提取刷新，请执行以下操作：

1. 以管理员身份登录到站点，然后单击**“任务”**。
2. 单击“**数据提取刷新**”选项卡。
3. 选择一个或多个项。
4. 从**“操作”**菜单中，选择**“恢复”**。
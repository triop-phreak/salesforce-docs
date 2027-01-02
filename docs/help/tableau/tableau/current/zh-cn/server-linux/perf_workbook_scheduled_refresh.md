---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cdf1eaaa3a4fce21561b25b6663ac3d94068e0cb3f33e077c05bf7741ad7630a
title: 在计划刷新后配置工作簿性能
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/perf_workbook_scheduled_refresh.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/perf_workbook_scheduled_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f5bbe60d1e00c76fa160f71ff3323a0f29334bb8c0d9bcd7e99f30cf8ba78c1
description: Configure workbook caching to improve load times after a scheduled extract refresh.
---
[跳转到主要内容](#main-content)

# 在计划刷新后配置工作簿性能

为了改善工作簿的加载时间，Tableau Server 会缓存工作簿中包括的查询结果。对于大多数工作簿，当用户在 Tableau Server 上首次查看工作簿时，会对查询结果进行计算和缓存。但是，对于连接到数据提取的工作簿，Tableau Server 可能会在相应的数据提取刷新任务运行时重新计算查询结果。这会减少首次查看这些工作簿时加载工作簿的时间，因此对于最近查看的工作簿，此选项默认情况下处于打开状态。

> [!IMPORTANT]
> 
> **非常重要！**在版本 2023.1 中，外部查询缓存预热将被弃用。为了缩短 Tableau Server 工作簿的视图加载时间，您应该改为在站点上允许视图加速。有关详细信息，请参见[“视图加速”](https://help.tableau.com/current/server/zh-cn/data_acceleration.htm)。

## 确定性能影响

虽然此选项可以减少工作簿的初始加载时间，但是重新计算查询结果也会增加 Tableau Server 的负荷。如果您的 Tableau Server 安装已经受到性能限制，您可能需要关闭此选项或降低工作簿缓存的阈值。

以下是您可能希望关闭此选项或降低阈值的一些可能的原因：

- [非数据提取后台任务](https://help.tableau.com/current/server-linux/zh-cn/adminview_backgrnd_nonextract.htm)管理视图显示了“对数据更改启动外部查询缓存”类别中许多长时间运行的作业。
- [后台任务延迟](https://help.tableau.com/current/server-linux/zh-cn/adminview_background_task_delay.htm)管理视图显示了长时间延迟。
- 后台进程的 CPU 和内存消耗一直很高。

但是，请注意，这只是影响后台任务性能的其中一个选项。有关性能的详细信息，请参见[性能](https://help.tableau.com/current/server-linux/zh-cn/perf_toc.htm)。

## 针对服务器关闭工作簿缓存

为了减少 Tableau Server 的负荷，您可以在服务器级别的计划刷新后关闭工作簿缓存。如果关闭此选项，则在首次查看工作簿时，Tableau Server 会缓存工作簿的查询结果。

使用以下 tsm configuration set 选项在计划刷新后关闭工作簿缓存：

backgrounder.externalquerycachewarmup.enabled

有关如何使用和应用 tsm set 选项的详细信息，请参见[tsm configuration set 选项](https://help.tableau.com/current/server-linux/zh-cn/cli_configuration-set_tsm.htm)。

## 针对站点关闭工作簿缓存

您也可以针对单个站点在计划刷新后关闭工作簿缓存。例如，如果有一个站点包含特别多的缓慢工作簿从而导致服务器上的负荷增加，则可以执行此操作。

1. 在站点下拉列表中选择关闭工作簿缓存所要针对的站点。
2. 单击“设置”。
3. 在“计划刷新后的工作簿性能”部分，清除复选框。

**注意**： 虽然此选项在单个站点的设置中可用，但是您必须具有服务器管理员权限才能查看它。

## 配置工作簿缓存阈值

Tableau Server 仅重新计算具有计划刷新任务并且最近被查看过的工作簿的查询结果。

您可以使用以下 tsm configuration set 选项增加或减少计划刷新后缓存的工作簿数量：

backgrounder.externalquerycachewarmup.view\_threshold

默认情况下，此阈值设置为 2.0。此阈值等于工作簿在过去七天内收到的视图数除以未来七天内计划的刷新次数。（如果工作簿在过去七天内没有被查看，则不太可能会很快被查看，所以 Tableau Server 不会花费资源重新计算工作簿的查询。）
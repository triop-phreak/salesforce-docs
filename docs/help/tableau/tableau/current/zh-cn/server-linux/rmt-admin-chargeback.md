---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d5675e5ec0e5d319a99df72c04526e16f2e7c5dd2d4d07965e7457a30987e77c
title: 按存储容量使用计费报告
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/rmt-admin-chargeback.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/rmt-admin-chargeback.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 860866e29c0e61c79b91d40c6cf9d55315ebe7270539f6321acbbdc6c27be6a1
description: Use chargeback reports to show Tableau usage per project or site in RMT.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 按存储容量使用计费报告

按存储容量使用计费报告按项目或按站点显示使用情况，得到允许的用户可通过“_管理_”菜单获得。该报告使用生成的数据提取生成，允许您根据需要修改报告或重用数据提取。

“按存储容量使用计费_概况_”工作表基于站点和/或项目显示各种指标的细分：

![概述](/tableau/current/zh-cn/server-linux/zh-cn/Img/rmt-rpts-chgback_overview.png)

概述

可以使用总成本字段来自定义美元金额，也可以通过调整每个指标的成本加权来进行自定义。

单击项目或站点将导航到该项目/站点的自定义发票样式详细报告。

![详细信息](/tableau/current/zh-cn/server-linux/zh-cn/Img/rmt-rpts-chgback_detail.png)

详细信息

## 安全性

用户访问权限通过“_生成按存储容量使用计费报告_”服务器角色控制。

## 数据生成

按存储容量使用计费报告的数据是在每日级别聚合的，数据集中包括以下指标：

| 指标 | 描述 |
| --- | --- |
| 数据提取文件使用情况 | 每天收集一次的数据提取文件的大小（以 KB 为单位）。对于默认报告，这是项目/站点之间出于比率/比较目的在一段时间内的简单合计。 |
| 数据提取查询持续时间 | 针对数据提取查询运行的查询的运行时长（以毫秒为单位），每天汇总一次。 |
| 数据提取刷新任务优先级 | 数据提取刷新后台任务的运行时长（以毫秒为单位），每天汇总一次。 |
| 查询持续时间 | 查询运行的时长（以毫秒为单位），每天汇总一次。这包括数据提取查询和非数据提取查询。 |
| 查看请求持续时间 | 呈现视图请求的运行时长（以毫秒为单位），每天汇总一次。这包括阻止视图呈现的任何数据查询的持续时间。 |

### 谁可以执行此操作

具有**服务器/环境管理**角色的Resource Monitoring Tool管理员或Resource Monitoring Tool用户。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21cdb21ce3f1a7053b89283c0cd73efd3f4f8d2969aa0699a21b3013d265bbfc
title: 为 Tableau Cloud 重新创建刷新计划
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/guides/migration/cloud_migration_part4.md
canonical_url: https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46a3164665c953e14a27ff11a2530ad45bbc592bcf0d0a4dca9eb6fec4af9515
description: 您正在阅读 Tableau Cloud 手动迁移指南。本指南介绍如何将用户少于 100 人的 Tableau Server 部署手动迁移到 Tableau Cloud。
---
[跳转到主要内容](#main-content)

# 为 Tableau Cloud 重新创建刷新计划

您正在阅读 [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)。本指南介绍如何将用户少于 100 人的 Tableau Server 部署手动迁移到 Tableau Cloud。

## 为数据提取数据源建立新的刷新计划

- 对于数据提取数据源，导航到 Tableau Cloud 中的已发布或嵌入式数据源。选择“数据提取刷新”>“新建数据提取刷新”>“选择数据提取计划”。
    
    对于需要 Tableau Bridge 的数据源，请确保在建立数据提取刷新之前为连接配置了 Bridge。请参见[使用 Bridge 处理私有云数据](https://help.tableau.com/current/online/zh-cn/to_bridge_vpc.htm)。

## 为 Tableau Prep 流程建立新的刷新计划

计划流程仅适用于 Data Management 客户。

- 若要为 Tableau Prep 流程建立新的刷新计划，请导航到 Tableau Cloud 中的流程。选择“计划任务”\>“新建任务”\> 选择并配置计划。对任何链接的任务执行相同的操作。有关详细信息，请参见[计划流程任务](https://help.tableau.com/current/online/zh-cn/prep_conductor_schedule_flow_task.htm)。

Tableau Cloud 不支持流程的自定义计划。

## 迁移工作流程

本指南根据迁移到 Tableau Cloud 的分步过程进行组织：

1. [规划您的迁移](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part1.htm)
2. [创建和配置 Tableau Cloud 站点](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part2.htm)
3. [迁移虚拟连接](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part2-5.htm)
4. [将数据源、工作簿和 Prep 流程迁移到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part3.htm)
5. **您在此处**：为 Tableau Cloud 重新创建刷新计划
6. [为迁移的用户配置权限和内容访问](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part5.htm)
7. [将剩余用户添加到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part6.htm)
8. [最终用户迁移检查清单](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part7.htm)
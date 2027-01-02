---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9305afd635ffe25c4636ed57becb89469b4ca7864dba33eee118eb50ba0a9e08
title: 为迁移的用户配置权限和内容访问
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/guides/migration/cloud_migration_part5.md
canonical_url: https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 54bbd8cc61d15d71d69fc87f0b2cb4c235001355e0ab3be727d4eca2327c4e4c
description: 您正在阅读 Tableau Cloud 手动迁移指南。本指南介绍如何将用户少于 100 人的 Tableau Server 部署手动迁移到 Tableau Cloud。
---
[跳转到主要内容](#main-content)

# 为迁移的用户配置权限和内容访问

您正在阅读 [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)。本指南介绍如何将用户少于 100 人的 Tableau Server 部署手动迁移到 Tableau Cloud。

既然您已将数据源、工作簿和 Prep 流程添加到 Tableau Cloud，您就可以添加用户了。在我们这样做之前，了解 Tableau 如何确定谁有权访问哪些数据非常重要。Tableau Cloud 允许您指定谁有权访问内容，并允许您限制数据源内的数据访问。

我们将使用内容访问工具来限制谁有权访问内容项，并使用行级安全工具来限制用户可以在数据源中看到的数据。

## 内容访问

项目、嵌套项目和单个内容项均受权限规则约束。您可以查看这些规则如何在您的 Tableau Server 环境中使用，然后在 Tableau Cloud 中重新创建它们。请参见[权限](https://help.tableau.com/current/online/zh-cn/permissions.htm)。

## 行级安全性

如果您有任何具有行级安全性的数据源或工作簿，您的行级安全权限和计算将需要针对 Tableau Cloud 进行更新，因为用户名和组名可能会在转换期间发生变化。请参见[在数据行级别限制访问权限](https://help.tableau.com/current/pro/desktop/zh-cn/publish_userfilters.htm)和[为行级安全性创建数据策略](https://help.tableau.com/current/online/zh-cn/dm_vconn_create_rlspolicy.htm)。

## 迁移工作流程

本指南根据迁移到 Tableau Cloud 的分步过程进行组织：

1. [规划您的迁移](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part1.htm)
2. [创建和配置 Tableau Cloud 站点](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part2.htm)
3. [迁移虚拟连接](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part2-5.htm)
4. [将数据源、工作簿和 Prep 流程迁移到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part3.htm)
5. [为 Tableau Cloud 重新创建刷新计划](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part4.htm)
6. **您在此处**：为迁移的用户配置权限和内容访问
7. [将剩余用户添加到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part6.htm)
8. [最终用户迁移检查清单](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part7.htm)
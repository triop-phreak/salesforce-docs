---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 05833e8bdbd9bcd7e36ce82700ae0fab2e9f8774cf2c0a0bf190e0561e8618d1
title: 最终用户迁移检查清单
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/guides/migration/cloud_migration_part7.md
canonical_url: https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part7.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 67d96f3fe79a480a79cc67ad91f6fce20f09a3bf41c39cf7e35872504d2196e7
description: 您正在阅读 Tableau Cloud 手动迁移指南。本指南介绍如何将用户少于 100 人的 Tableau Server 部署手动迁移到 Tableau Cloud。
---
[跳转到主要内容](#main-content)

# 最终用户迁移检查清单

您正在阅读 [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)。本指南介绍如何将用户少于 100 人的 Tableau Server 部署手动迁移到 Tableau Cloud。

欢迎使用 Tableau Cloud！

您来到这里是因为您的 Tableau 管理员最近将您的 Tableau Server 环境迁移到了 [Tableau Cloud](https://online.tableau.com/)，这是 Tableau 的完全托管分析平台。

在迁移过程中，您需要花费几分钟时间完成以下任务，以确保顺利过渡到 Tableau Cloud。如果您在 Tableau Server 上使用以下任何功能，则需要在 Tableau Cloud 上重新创建它们。查看此列表以了解需要重新创建哪些功能并按照提供的步骤进行操作！

在您迁移这些项目时，请与您的 Tableau 管理员一起访问 Tableau Server 和 Tableau Cloud。

- **URL 动作**：您需要更新源自 Tableau Server 的 URL 动作，以便它们指向 Tableau Cloud URL，或者您可以使用更新的字段变量。请参见 [URL动作](https://help.tableau.com/current/pro/desktop/zh-cn/actions_url.htm)。
- **订阅**：您需要在 Tableau Cloud 站点上重新订阅视图、工作簿和流程。请参见[创建视图或工作簿订阅](https://help.tableau.com/current/online/zh-cn/subscribe_user.htm)。
- **自定义视图**：自定义视图是应用了所选内容和筛选器的视图的副本。您需要在 Tableau Cloud 站点上重新应用自定义视图。请参见[使用自定义视图](https://help.tableau.com/current/pro/desktop/zh-cn/customview.htm)。
- **行级安全性**：用户和组名称可以在迁移中更改。如果您在 Tableau 数据策略、数据源或工作簿内的行级安全解决方案中使用了组和用户名，则需要在迁移后更新它们。
- **“数据问答”(Ask Data) 功能镜头**：您需要在 Tableau Cloud 上重新配置“数据问答”(Ask Data) 功能镜头。请参见[创建针对特定受众聚焦“数据问答”(Ask Data) 功能的镜头](https://help.tableau.com/current/pro/desktop/zh-cn/ask_data_lenses.htm)。
- **收藏夹**：您必须重新创建您的收藏夹。您可以将除嵌入数据源之外的任何类型的内容添加到收藏夹。请参见[标记收藏夹](https://help.tableau.com/current/pro/desktop/zh-cn/favorites.htm)。
- **集合**：用户需要在 Tableau Cloud 中重新创建集合。
- **用户帐户设置**：更新您的电子邮件设置和用户界面选项。请参见[管理您的帐户设置](https://help.tableau.com/current/pro/desktop/zh-cn/useracct.htm)。
- **数据源的已保存凭据**：您必须更新之前包含已保存凭据的所有数据源。请参见[为数据连接管理保存的凭据](https://help.tableau.com/current/pro/desktop/zh-cn/manage_stored_credentials.htm)。
- **Webhook**：您必须在 Tableau Cloud 上重新创建 Webhook。请参见 [Tableau Webhook](https://help.tableau.com/current/developer/webhooks/zh-cn/index.html)。
- **嵌入解决方案**：如果 Tableau Server 视图嵌入到任何其他应用程序中，则需要更新这些解决方案以使用 Tableau Cloud 配置。这包括但不限于内容项的 URL、网页如何与项交互以及对可视化项的身份验证。
- **仪表板扩展程序**：根据用例，仪表板扩展程序可能需要适应新的 Tableau Cloud 环境。请参见[仪表板扩展程序](https://help.tableau.com/current/pro/desktop/zh-cn/dashboard_extensions.htm)。您的 Tableau 管理员可能需要[在 Cloud 站点上设置仪表板扩展程序](https://help.tableau.com/current/online/zh-cn/dashboard_extensions_server.htm)。
- **Data Management**：如果您的组织具有 Data Management 功能（通过之前购买的 Data Management，或通过购买 Tableau Enterprise），那么您必须更新数据质量警告和字段描述。请参见[虚拟连接和数据策略](https://help.tableau.com/current/online/zh-cn/dm_vconn_overview.htm)。

## 迁移工作流程

本指南根据迁移到 Tableau Cloud 的分步过程进行组织：

1. [规划您的迁移](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part1.htm)
2. [创建和配置 Tableau Cloud 站点](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part2.htm)
3. [迁移虚拟连接](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part2-5.htm)
4. [将数据源、工作簿和 Prep 流程迁移到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part3.htm)
5. [为 Tableau Cloud 重新创建刷新计划](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part4.htm)
6. [为迁移的用户配置权限和内容访问](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part5.htm)
7. [将剩余用户添加到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part6.htm)
8. **您在此处**：用户迁移清单
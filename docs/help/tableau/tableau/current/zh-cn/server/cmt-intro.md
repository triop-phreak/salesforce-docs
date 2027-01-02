---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0ba0b58502df9a5029edf3059bc9b0e4b99b909699d92c3972e507277e7e1f21
title: 关于 Tableau Content Migration Tool
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/cmt-intro.md
canonical_url: https://help.tableau.com/current/server/zh-cn/cmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d339618bd735296e89dc4b266820432c7afbac06014cb79c854df0a632ec8a9e
description: Introduction to the Content Migration Tool for setting up and maintaining content migrations.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 关于 Tableau Content Migration Tool

这一组文章将引导您完成设置、使用和维护 Tableau Content Migration Tool 的过程。

**注意**：从 Tableau Server 迁移到 Tableau Cloud 时，不建议使用 Tableau Content Migration Tool。若要从 Tableau Server 迁移到 Tableau Cloud，请使用 [Tableau 迁移 SDK](https://help.tableau.com/current/api/migration_sdk/zh-cn/index.html)。有关 Tableau Content Migration Tool 推荐用例，请参见[Tableau Content Migration Tool 用例](https://help.tableau.com/current/server/zh-cn/cmt-use-cases.htm#cmt-use-cases)

## 什么是 Content Migration Tool？

Content Migration Tool 提供了一种在 Tableau Server 站点之间复制或迁移内容的简便方式。可以在单一 Tableau Server 安装上的站点之间，或者，如果您有基于用户的许可，则在单独安装上的站点之间（例如，Tableau Server 的开发安装和生产安装之间）执行此操作。Content Migration Tool 用户界面将引导您完成构建一个“迁移计划”所必需的步骤，您可以只使用该计划一次，或作为多次部署的模板使用。

在迁移内容之前，我们建议查看 Tableau 蓝图中的[内容管控](https://help.tableau.com/current/blueprint/zh-cn/bp_governance_in_tableau.htm#content-governance-in-tableau)部分。

## 帮助和支持

如果有无法使用此文档解决的问题，请与 [Tableau 技术支持](http://www.tableau.com/zh-cn/support/request)联系。

## 此部分中的其他文章
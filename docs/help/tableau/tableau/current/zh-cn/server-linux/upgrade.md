---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d024d040ccbcbec6c488b0213a49fa77e7f5cd18f9342bbd3c95ba88bc5c888
title: 升级 Tableau Server 概述
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d399e262ad5133dfc08df71fdfd06175746650ad08894383864ff9be7a2b85d7
description: Overview of upgrading Tableau Server on Windows.
---
[跳转到主要内容](#main-content)

# 升级 Tableau Server 概述

此部分中的主题可帮助您升级 Linux 版 Tableau Server 的现有安装。这些文章描述在实际执行升级之前进行规划和测试的建议步骤。有一些最佳做法的相关信息，并在您准备好实际执行升级时提供用于升级单节点服务器和多节点安装的步骤。我们会尽可能列出可能的缺陷，并帮助您避免这些缺陷。

**注意：**使用 [Tableau 版本导览](https://public.tableau.com/shared/T46XNHDFX?:display_count=n&:origin=viz_share_link) 搜索 Tableau Desktop、Server 和 Prep 中的功能，或者在将当前版本的 Tableau 与更高版本进行比较时查看功能的完整列表。

期望使用 Windows 版 Tableau Server？请参见[升级 Tableau Server 概述](https://help.tableau.com/current/server/zh-cn/upgrade.htm "在新浏览器选项卡中打开主题")。

### 升级计算机操作系统

**重要信息：**任何主要版本的操作系统或 Linux 系统内核升级（例如：RHEL 7.x 至 RHEL 8.x）必须遵循蓝/绿指南。**不要直接在已经运行 Tableau Server 的计算机上进行主要版本升级。**即使您按照以下步骤操作，Tableau Server 在启动时也会处于不稳定状态。  
  
**在运行 Tableau Server 的计算机上直接执行主要作系统版本升级将导致您的 Tableau Server 安装不受支持。**  
  
有关蓝/绿升级的详细信息s，请参见[使用蓝/绿方法升级 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/server-upgrade-blue-green.htm)。

如果要升级 Tableau Server 计算机或群集中的节点的操作系统，请务必查看并遵循升级的最佳做法。**重大升级（例如：** **RHEL 7.x 升级至 RHEL 8.x****）必须遵循蓝/绿指南。**有关详细信息，请参见[更新 Tableau Server 计算机的最佳做法](https://help.tableau.com/current/server-linux/zh-cn/upgrade_best_practices_server.htm)和[使用蓝/绿方法升级 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/server-upgrade-blue-green.htm)。

**重要信息：**从版本 2026.3 开始，Tableau Server 会安装需要 PostgreSQL（存储库）数据库中 pgvector 扩展程序的服务。自 Tableau Server 版本 2026.2 起已安装此项，但如果您使用外部存储库，则可能需要单独安装和配置 pgvector 扩展程序。有关详细信息，请参见[关于 Tableau Server 和 PostgreSQL 中的 pgvector 扩展程序](https://help.tableau.com/current/server-linux/zh-cn/server_repository_pgvector.htm)。

## 选择升级途径

### 蓝/绿升级

蓝/绿升级是一种特殊类型的升级方法，可将停机时间降至最低，但需要知识渊博的 IT 团队和资源来实施。这些并不适合每个组织，但对于那些拥有适当技术知识和员工的组织来说，它们可能是正确的升级解决方案。有关详细信息，请参见[使用蓝/绿方法升级 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/server-upgrade-blue-green.htm)。

### 就地升级

有关升级 Linux 版 Tableau Server 的步骤，请参见[升级 Tableau Server (Linux)](https://help.tableau.com/current/server-linux/zh-cn/sug_plan.htm)。

## 此部分中的其他文章
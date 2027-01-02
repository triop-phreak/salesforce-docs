---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f221680e1ca97a8b64133abf09e3b0dd4473137ef2900f0dba59814ad0aecaed
title: 在 Microsoft Azure 上安装 Tableau Server 的最佳做法
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/ts_azure_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/ts_azure_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 78376c8475b6c392be6cf3d27d2385231ff71e8e89cc3b46c38684dd88c22f75
description: 继续支持公有云部署，但不再更新第三方公有云部署的内容。
---
[跳转到主要内容](#main-content)

# 在 Microsoft Azure 上安装 Tableau Server 的最佳做法

## 这是存档内容

继续支持公有云部署，但不再更新第三方公有云部署的内容。

有关最新的 Tableau Server 部署内容，请参见 Tableau Server 帮助的[](https://help.tableau.com/current/server-linux/zh-cn/install.htm)部分。

对于那些有权访问的客户，我们建议使用 Tableau Cloud。有关更多详细信息，请参见：

- [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)
- [适用于管理员的 Tableau Cloud 试用版](https://help.tableau.com/current/server-linux/zh-cn/install.htm)
- [Tableau Cloud：管理员入门](https://www.tableau.com/zh-cn/learn/get-started/online-admin)

## 简介

以下最佳做法能够改善在云端安装 Tableau Server 的体验。

- 阅读 Tableau Server 的[规划您的部署](https://help.tableau.com/current/server-linux/zh-cn/plan.htm)部分。
- 阅读[开始之前需要的内容](https://help.tableau.com/current/server-linux/zh-cn/ts_azure_prerequisites.htm)。
- 阅读 Tableau Server [安全强化检查表](https://help.tableau.com/current/server-linux/zh-cn/security_harden.htm)。
- 如果您不熟悉该云环境，请使用 [AWS Free Tier](https://azure.microsoft.com/zh-cn/free/) 熟悉该云环境中的操作，然后再在 Microsoft Azure 上部署 Tableau Server。
- 阅读并了解 Microsoft Azure 上的[网络拓扑](https://docs.microsoft.com/zh-cn/azure/architecture/reference-architectures/hybrid-networking/)，以及如何构建该拓扑。

## 降低成本

Microsoft Azure 以即付即用方式提供云端服务。成本由您运行的服务以及您使用服务的时长确定。不同实例类型和规模组合的成本不同。有关服务定价的详细信息，请参见 [Azure 定价](https://azure.microsoft.com/zh-cn/pricing/calculator/)。可以使用 [Microsoft Azure 定价计算器](https://azure.microsoft.com/zh-cn/pricing/calculator/)来估计您的每月总成本。您也可以使用 [Microsoft Azure 总拥有成本 (TCO) 计算器](http://tco.microsoft.com/)来比较本地成本和云端成本。

为了帮助持续监控和控制使用成本，您可以使用针对 Microsoft Azure 设置计费通知，以便在您的每月 Microsoft Azure 成本达到预定义支出阈值时提醒您。有关详细信息，请参见 Microsoft Azure 网站上的[为 Microsoft Azure 订阅设置计费或信用额度警报](https://docs.microsoft.com/zh-cn/azure/billing/billing-set-up-alerts)。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee7c08548c83aaa3bc9636be338486f446c3a117be415c3fe62f95a4bf290bf0
title: 在 Google 云平台上安装 Tableau Server 的最佳做法
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server-linux/ts_gcp_best_practices.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-cn/ts_gcp_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c46c9353622900313bb2ded8b1903cbee9ffd5d1832cb51e34bc0f39ad25079
description: 继续支持公有云部署，但不再更新第三方公有云部署的内容。
---
[跳转到主要内容](#main-content)

# 在 Google 云平台上安装 Tableau Server 的最佳做法

## 这是存档内容

继续支持公有云部署，但不再更新第三方公有云部署的内容。

有关最新的 Tableau Server 部署内容，请参见 Tableau Server 帮助的[](https://help.tableau.com/current/server-linux/zh-cn/install.htm)部分。

对于那些有权访问的客户，我们建议使用 Tableau Cloud。有关更多详细信息，请参见：

- [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)
- [适用于管理员的 Tableau Cloud 试用版](https://help.tableau.com/current/server-linux/zh-cn/install.htm)
- [Tableau Cloud：管理员入门](https://www.tableau.com/zh-cn/learn/get-started/online-admin)

## 简介

以下最佳做法能够改善在云端安装 Tableau Server 的体验。

- 阅读 Tableau Server 的[规划您的部署](https://help.tableau.com/v0.0/server-linux/zh-cn/plan.htm)部分。
- 阅读[在 Google 云平台上安装 Tableau Server 的先决条件](https://help.tableau.com/v0.0/server-linux/zh-cn/ts_gcp_prerequisites.htm)。
- 阅读 Tableau Server [安全强化检查表](https://help.tableau.com/v0.0/server-linux/zh-cn/security_harden.htm)。
- 如果您不熟悉该云环境，请使用 [Google 云平台 Free Tier](https://cloud.google.com/free/) 熟悉该云环境中的操作，然后再在 Google 云平台上部署 Tableau Server。
- 阅读 Google 云平台[针对企业组织的最佳实践](https://cloud.google.com/docs/enterprise/best-practices-for-enterprise-organizations)。
- 阅读并了解 Google 云平台上的[网络拓扑](https://cloud.google.com/vpc/docs/vpc)，以及如何构建该拓扑。

## 降低成本

Google 云平台以即付即用方式提供云端服务。成本由您运行的服务以及您使用服务的时长确定。不同实例类型和规模组合的成本不同。有关服务定价的详细信息，请参见 [Google 云平台定价](https://cloud.google.com/pricing/)。可以使用 [Google 云平台定价计算器](https://cloud.google.com/products/calculator/)来估计您的每月总成本。您也可以使用 [Google 云平台 TCO 计算器](https://cloud.google.com/pricing?authuser=0&hl=fi#calculators)来比较本地成本和云端成本。

为了帮助持续监控和控制使用成本，您可以使用针对 Google 云平台设置计费通知，以便在您的每月 Google 云平台成本达到预定义支出阈值时提醒您。有关详细信息，请参阅 Google 网站上的 [设置预算和通知](https://support.google.com/cloud/answer/6293540?visit_id=0-636416330629139015-862362861&rd=1)。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d98be9d00c01e2acb250e657b88abe8144dc908a89d0c79074defa0f4f829ac
title: 在阿里云中安装 Tableau Server 的最佳做法
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/ts_alibaba_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/ts_alibaba_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b7b97c72c6d7ea47bc6e72e34f82d1aa0944530905c00cd2881106e07f5b43e3
description: This feature is retired.
---
[跳转到主要内容](#main-content)

# 在阿里云中安装 Tableau Server 的最佳做法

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
- 阅读[在阿里云上安装 Tableau Server 的先决条件](https://help.tableau.com/current/server-linux/zh-cn/ts_alibaba_prerequisites.htm)。
- 阅读 Tableau Server [安全强化检查表](https://help.tableau.com/current/server-linux/zh-cn/security_harden.htm)。
- 如果您不熟悉该云环境，请使用[阿里云免费试用版](https://www.alibabacloud.com/campaign/free-trial)熟悉该云环境中的操作，然后再在阿里云上部署 Tableau Server。
- 阅读并了解阿里云上的[网络拓扑](https://www.alibabacloud.com/help/doc-detail/34217.htm)，以及如何构建该拓扑。

## 降低成本

阿里云以即付即用方式提供云端服务。成本由您运行的服务以及您使用服务的时长确定。不同实例类型和规模组合的成本不同。有关服务定价的详细信息，请参见[阿里云定价](https://www.alibabacloud.com/pricing)。可以使用[阿里云定价计算器](https://www.alibabacloud.com/pricing-calculator#/)来估计您的每月总成本。

为了帮助持续监控和控制使用成本，您可以使用针对阿里云设置计费通知，以便在您的每月阿里云成本达到预定义支出阈值时提醒您。

1. 在阿里云控制台中，单击“Billing Management”（账单管理）。
2. 在“Account Overview”（帐户概述）页面上的“Monthly Spending Alert”（每月支出提醒）旁边，单击“Setting”（设置）。
3. 在“Monthly Spending Alert”（每月支出提醒）对话框中，启用每月支出提醒，输入支出阈值，并设置在支出达到所设置的阈值时应收到通知的电子邮件收件人。
4. 单击“Save”（保存）。

有关如何跟踪支出的详细信息，请参见阿里巴巴网站上的[如何查看实例支出](https://www.alibabacloud.com/help/doc-detail/106929.htm)。
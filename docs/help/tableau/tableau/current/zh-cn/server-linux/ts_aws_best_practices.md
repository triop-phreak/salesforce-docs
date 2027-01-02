---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a61b78748ac44454ce236187d0618965a95fa808f4740030c680e227b0182bbf
title: 在 Amazon Web Services 上安装 Tableau Server 的最佳做法
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/ts_aws_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/ts_aws_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68079f891c2840c35f0f0a1bee0a28cc1486c58a699e868e9c8de244d8a577e7
description: 继续支持公有云部署，但不再更新第三方公有云部署的内容。
---
[跳转到主要内容](#main-content)

# 在 Amazon Web Services 上安装 Tableau Server 的最佳做法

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
- 阅读[开始之前需要的内容](https://help.tableau.com/current/server-linux/zh-cn/ts_aws_prerequisites.htm)。
- 阅读 Tableau Server [安全强化检查表](https://help.tableau.com/current/server-linux/zh-cn/security_harden.htm)。
- 如果您不熟悉该云环境，请使用 [AWS Free Tier](https://aws.amazon.com/free/) 熟悉该云环境中的操作，然后再在 AWS 上部署 Tableau Server。
- 阅读并了解 [AWS 上的网络拓扑](http://docs.aws.amazon.com/gettingstarted/latest/awsgsg-intro/gsg-aws-compute-network.html)，以及如何构建该拓扑。
- 使用 [Amazon 弹性网络接口](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ElasticNetworkInterfaces.html)来为 Amazon EC2 实例提供静态 MAC 地址。

## 降低成本

AWS 以即付即用方式提供云端服务。成本由您运行的服务以及您使用服务的时长确定。不同实例类型和规模组合的成本不同。有关服务定价的详细信息，请参见 AWS 网站上的 [AWS 定价](https://aws.amazon.com/pricing/)。可以在 AWS 网站中使用 [AWS 每月费用简单计算器](http://calculator.s3.amazonaws.com/index.html)来估计您的每月总成本。您也可以在 AWS 网站中使用 [AWS 总拥有成本 (TCO) 计算器](https://aws.amazon.com/tco-calculator/)来比较本地成本和云端成本。

为了帮助持续监控和控制使用成本，您可以使用 Amazon CloudWatch，以便 在您的每月 AWS 成本达到预定义支出阈值时提醒您。有关详细信息，请参见 AWS 网站上《Amazon CloudWatch 用户指南》中的[使用 Cloudwatch 监控您的估算费用](http://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/gs_monitor_estimated_charges_with_cloudwatch.html)。
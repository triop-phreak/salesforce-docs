---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e1f7a0d27075cf24ef2686e14f16ddd49e67ef58f78494725b37c2c72975613
title: 在 Amazon Web 服务上安装 Tableau Server
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/ts_aws_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/ts_aws_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ae89492fbcbf1b2871592709aa7ff6e7b063376458bfbab08a9f650220fbd256
description: 继续支持公有云部署，但不再更新第三方公有云部署的内容。
---
[跳转到主要内容](#main-content)

# 在 Amazon Web 服务上安装 Tableau Server

## 这是存档内容

继续支持公有云部署，但不再更新第三方公有云部署的内容。

有关最新的 Tableau Server 部署内容，请参见 Tableau Server 帮助的[](https://help.tableau.com/current/server-linux/zh-cn/install.htm)部分。

对于那些有权访问的客户，我们建议使用 Tableau Cloud。有关更多详细信息，请参见：

- [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)
- [适用于管理员的 Tableau Cloud 试用版](https://help.tableau.com/current/server-linux/zh-cn/install.htm)
- [Tableau Cloud：管理员入门](https://www.tableau.com/zh-cn/learn/get-started/online-admin)

## 简介

在 Amazon Web 服务 (AWS) 虚拟机 (VM) 上安装 Tableau Server 时，您仍然拥有本地环境中 Tableau Server 的高级功能。如果您想要灵活地纵向和横向扩展，而不必购买和维护昂贵的服务器集群，则在 AWS VM 上运行 Tableau Server 是绝佳之选。例如，您可以将 Tableau Server 配置为具备高可用性，并与许多组织所依赖的全部常用企业应用程序（例如，Active Directory）集成。

期望使用 Windows 版 Tableau Server？请参见[在 Amazon Web 服务上安装 Tableau Server](https://help.tableau.com/current/server/zh-cn/ts_aws_welcome.htm "在新浏览器选项卡中打开主题")。

Tableau Server 可以利用许多原生 AWS 服务：

- [Amazon CloudWatch](https://aws.amazon.com/cloudwatch)：监视基于 AWS 的解决方案的组件。
- [Amazon Route53](https://aws.amazon.com/route53)：用于将用户请求连接到 AWS 基础架构的 DNS Web 服务。
- [AWS Certificate Manager](https://aws.amazon.com/certificate-manager)：帮助您部署 SSL 和 TLS 证书以用于 AWS。
- [AWS CloudFormation](https://aws.amazon.com/cloudformation)：帮助您使用预定义的模板以受控方式创建和管理相关 AWS 资源。
- [Elastic Load Balancing](https://aws.amazon.com/elasticloadbalancing)：您可以使用 Elastic Load Balancing 跨多个 Tableau 网关分配 Tableau 请求。

此外，您可以使用任何以下 AWS 功能存储用于 Tableau Server 的数据。Tableau 提供了原生数据[连接器](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#exampleconnections_overview.htm)，使您能将数据连接到以下 AWS 数据源中的数据：

- [Amazon Athena](https://help.tableau.com/current/pro/desktop/zh-cn/examples_amazonathena.htm)：交互式查询服务，您可以通过该服务使用 SQL 对 Amazon S3 中的数据进行分析。
- [Amazon Aurora for MySQL](https://help.tableau.com/current/pro/desktop/zh-cn/examples_amazonaurora.htm)：与 MySQL 兼容的高性能数据库。
- [Amazon EMR Hadoop Hive](https://help.tableau.com/current/pro/desktop/zh-cn/examples_amazonemr.htm)：用于处理大量数据的托管 Hadoop 框架。
- [Amazon Redshift](https://help.tableau.com/current/pro/desktop/zh-cn/examples_amazonredshift.htm)：用于存储和挖掘大量数据的数据仓库解决方案。
- Amazon Relational Database Service (Amazon RDS)：关系数据库解决方案支持 [Amazon Aurora for MySQL](https://help.tableau.com/current/pro/desktop/zh-cn/examples_amazonaurora.htm)、[PostgreSQL](https://help.tableau.com/current/pro/desktop/zh-cn/examples_postgresql.htm)、[MySQL](https://help.tableau.com/current/pro/desktop/zh-cn/examples_mysql.htm)、 [MariaDB](https://help.tableau.com/current/pro/desktop/zh-cn/examples_mariadb.htm)、[Oracle](https://help.tableau.com/current/pro/desktop/zh-cn/examples_oracle.htm) 和 [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/zh-cn/examples_sqlserver.htm)。
- Amazon Simple Storage Service (Amazon S3)：云端存储解决方案。

## 此部分中的其他文章
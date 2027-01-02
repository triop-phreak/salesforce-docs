---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 021af5a215bab26d052dc535291d62c266fe33b6f66cea69eed1c26ae0610fe0
title: 适用于 Athena 的出站私人连接
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/online/private_connect_setup_aws_athena.md
canonical_url: https://help.tableau.com/v0.0/online/zh-cn/private_connect_setup_aws_athena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7726c79e133de7cb84ed30b3cbe6737edf6d3abbe955bc730af284065be4c748
description: Set up a private connection for Amazon Athena in Tableau Cloud.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 适用于 Athena 的出站私人连接

本主题介绍特定于数据提供程序的设置信息。有关设置专用连接的一般信息，请参见[出站私人连接](https://help.tableau.com/v0.0/online/zh-cn/private_connect_setup_overview.htm)；有关设置 Tableau Cloud 端点的信息，请参见[出站专用连接设置：Tableau Cloud](https://help.tableau.com/v0.0/online/zh-cn/private_connect_setup_tableau_cloud.htm)。

## 先决条件

- 您的 Tableau Cloud 站点和 AWS 托管的数据提供程序必须位于同一 AWS 区域。有关包含 Tableau Cloud pod 和关联区域的表，请参见 [Tableau Cloud 的 IP 地址](https://help.tableau.com/v0.0/online/zh-cn/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud)。

## 数据提供程序的 Tableau Cloud 信息

不适用。Amazon Athena 不需要端点服务配置。这意味着不必从 Tableau Cloud 获取身份和访问管理 (IAM) Amazon 资源名称 (ARN) 并将其添加到端点服务。

## Tableau Cloud 的数据提供程序信息

Tableau Cloud 需要 Amazon Athena 提供的端点服务名称。从 [Amazon Athena 端点和配额](https://docs.aws.amazon.com/general/latest/gr/athena.html)中的列表中选择站点区域的端点服务名称。（使用“endpoint”（端点）列。）

注意：反转域名元素，以使其符合 Tableau Cloud 的“创建专用连接”对话框中的预期“端点服务名称”格式。

**示例**

- **从 [Amazon Athena 端点和配额](https://docs.aws.amazon.com/general/latest/gr/athena.html)页面中：**  
    端点：athena.us-east-2.amazonaws.com
- **在“创建专用连接”对话框中：**  
    端点服务名称：com.amazonaws.us-east-2.athena
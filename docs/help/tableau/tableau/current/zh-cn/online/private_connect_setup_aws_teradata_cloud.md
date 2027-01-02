---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 674604b117125c30aafe4ab0bb6fe4723bdb866d374ba38e12f0c2242efe3ce6
title: 适用于 Teradata Vantage Cloud 的出站私人连接
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/private_connect_setup_aws_teradata_cloud.md
canonical_url: https://help.tableau.com/current/online/zh-cn/private_connect_setup_aws_teradata_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7d02a4bc4337ad473e8340c32f142f968268fa87636891d17490ba8cbe305d3
description: Set up a private connection for Teradata Vantage Cloud in Tableau Cloud.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 适用于 Teradata Vantage Cloud 的出站私人连接

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名为 Data 360。在此过渡期间，您可能会在我们的应用程序和文档中看到对 Data Cloud 的引用。虽然名称是新的，但功能和内容保持不变。

本主题介绍特定于数据提供程序的设置信息。有关设置专用连接的一般信息，请参见[出站私人连接](https://help.tableau.com/current/online/zh-cn/private_connect_setup_overview.htm)；有关设置 Tableau Cloud 端点的信息，请参见[出站专用连接设置：Tableau Cloud](https://help.tableau.com/current/online/zh-cn/private_connect_setup_tableau_cloud.htm)。

## 先决条件

1. 您可以访问 Teradata Vantage Cloud 数据库。
2. 您可以联系 Teradata 管理员。
3. 您的 Tableau Cloud 站点和 Teradata Vantage Cloud 数据库位于同一 AWS 区域。有关包含 Tableau Cloud pod 和关联区域的表，请参见 [Tableau Cloud 的 IP 地址](https://help.tableau.com/current/online/zh-cn/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud)。
4. 您的 Teradata Cloud 管理员已执行 Teradata 文档的以下部分中的步骤：

- [为 AWS 设置 PrivateLink](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS)（若要获取要添加到 “允许列表帐户”的帐号，请参见[数据提供程序的 Tableau Cloud 信息](#Tableau)。）
- [为 AWS 创建端点](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS/Create-Endpoints-for-AWS)

## 数据提供程序的 Tableau Cloud 信息

需要将 IAM ARN 添加为 AWS 中端点服务上允许的主体。您的 Teradata 管理员还需要适用于 AWS 区域的 Tableau 帐号。

若要获取 IAM ARN，请执行以下操作：

1. 登录 Tableau Cloud Manager (TCM)。
2. 转到“设置”。
3. 选择“私人连接”选项卡。
4. 展开“IAM 区域和 ARN”。
5. 查找您的 Tableau Cloud 站点的区域。
6. 在“操作”菜单 (...) 中，选择“复制 IAM ARN”。

复制 Tableau Cloud 的 IAM ARN 后，按照[配置端点服务](https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions)中的说明允许它作为端点服务上的允许主体。

若要获取帐号，请执行以下操作：

1. 将 IAM ARN 粘贴到您可以看到所有内容的位置（如文本编辑器）。
2. 在 IAM ARN 中查找帐号。它是中间的一串数字。例如：

- ARN：`arn:aws:iam::012345678910:role/tab-private-connect`
- 帐号：`012345678910`

将帐号提供给 Teradata 管理员。

## Tableau Cloud 的数据提供程序信息

在您的 Teradata Cloud 管理员执行“先决条件”部分中的步骤后，他们可以为您提供端点地址。使用端点地址作为 Tableau Cloud 的“创建专用连接”对话框中的“端点服务名称”。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 03da5f232a19bb34f47dbba1c2de8f7df814ff3129e7a1d145576789187ef7ba
title: 适用于 Snowflake 的出站私人连接
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/private_connect_setup_aws_snowflake.md
canonical_url: https://help.tableau.com/current/online/zh-cn/private_connect_setup_aws_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d2bf6dd1df0c661e2184484d615aaa3d562cefc0feded3351697ed98108f0d4b
description: Set up a private connection for Snowflake in Tableau Cloud.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 适用于 Snowflake 的出站私人连接

本主题介绍特定于数据提供程序的设置信息。有关设置专用连接的一般信息，请参见[出站私人连接](https://help.tableau.com/current/online/zh-cn/private_connect_setup_overview.htm)；有关设置 Tableau Cloud 端点的信息，请参见[出站专用连接设置：Tableau Cloud](https://help.tableau.com/current/online/zh-cn/private_connect_setup_tableau_cloud.htm)。

## 先决条件

- 您的 Snowflake 版本是 Business Critical Edition。
- 您的 Snowflake 帐户至少有一个仓库。
- 如果使用 OAuth，请使用外部 OAuth 提供程序，而不是 Snowflake OAuth。有关将外部 OAuth 提供程序与 Snowflake 结合使用的详细信息，请参见 [Snowflake 的外部 OAuth](https://help.tableau.com/current/pro/desktop/zh-cn/snowflake_oauth_idp.htm)。
- 可选但方便：您可以访问 Snowflake 帐户管理员用户来执行 Snowflake [SYSTEM$GET\_PRIVATELINK\_CONFIG 函数](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config)。如果没有，您可以在需要时从 Snowflake 支持部门获取相关信息。

## 数据提供程序的 Tableau Cloud 信息

Snowflake 支持需要 IAM ARN 来启用 PrivateLink。

若要获取 IAM ARN，请执行以下操作：

1. 登录 Tableau Cloud Manager (TCM)。
2. 转到“设置”。
3. 选择“私人连接”选项卡。
4. 展开“IAM 区域和 ARN”。
5. 查找您的 Tableau Cloud 站点的区域。
6. 在“操作”菜单 (...) 中，选择“复制 IAM ARN”。

获得 IAM ARN 后，开立一个 Snowflake 支持案例。要求启用 PrivateLink，并向他们提供 IAM ARN 以允许通过其进行连接。

## Tableau Cloud 的数据提供程序信息

以 Snowflake 帐户管理员身份调用 [SYSTEM$GET\_PRIVATELINK\_CONFIG 函数](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config)，并从输出中获取以下值：

- privatelink-vpce-id
- privatelink-account-url

如果您无权访问 Snowflake 帐户管理员帐户，请使用您的 Snowflake 支持案例并询问 **privatelink-vpce-id** 和 **privatelink-account-url** 的值。

获得值后，在 Tableau Cloud 的“创建专用连接”对话框中输入它们：

- 在“端点服务名称”字段中输入 **privatelink-vpce-id** 的值。
- 在“自定义地址”字段中输入 **privatelink-account-url** 的值。
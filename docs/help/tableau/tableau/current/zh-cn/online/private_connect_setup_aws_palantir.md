---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 971e6c26355dfd901b1115f5b160e6b4061b5a9f83cca3b47d60bb1cbdf2d59d
title: 适用于 Palantir 的出站私人连接
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/private_connect_setup_aws_palantir.md
canonical_url: https://help.tableau.com/current/online/zh-cn/private_connect_setup_aws_palantir.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ec452f5ad4df15a98eb8888bff0b5819d0f0b6d632fd388385affd6ad49eabe
description: Set up a private connection for Palantir in Tableau Cloud.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 适用于 Palantir 的出站私人连接

本主题介绍特定于数据提供程序的设置信息。有关设置专用连接的一般信息，请参见[出站私人连接](https://help.tableau.com/current/online/zh-cn/private_connect_setup_overview.htm)；有关设置 Tableau Cloud 端点的信息，请参见[出站专用连接设置：Tableau Cloud](https://help.tableau.com/current/online/zh-cn/private_connect_setup_tableau_cloud.htm)。

## 先决条件

- **您可以联系 Palantir 代表**来了解 Palantir 配置任务。
- **您有一个 Palantir 的自定义域。**有关详细信息，请联系您的 Palantir 代表了解有关获取自定义域的信息，并参见 Palantir 的文档：[配置域和证书](https://www.palantir.com/docs/foundry/administration/configure-domains-and-certificates)。
- **自定义域路由在 Tableau Cloud 中配置。**若要启动自定义域路由，请将上一个先决条件中的自定义域提供给您的 Tableau 客户成功经理。Tableau 端设置取决于产品发布计划，需要 2 到 8 周时间，具体取决于距离下一次发布还有多长时间。

## 数据提供程序的 Tableau Cloud 信息

您的 Palantir 代表在 Palantir 这边处理专用连接设置。您需要知道 IAM ARN 和 Palantir 应添加到允许列表中的 Tableau AWS 帐号。您还需要在先决条件中建立的自定义域。

### IAM ARN

若要获取 IAM ARN，请执行以下操作：

1. 登录 Tableau Cloud Manager (TCM)。
2. 转到“设置”。
3. 选择“私人连接”选项卡。
4. 展开“IAM 区域和 ARN”。
5. 查找您的 Tableau Cloud 站点的区域。
6. 在“操作”菜单 (...) 中，选择“复制 IAM ARN”。

### 帐号

Palantir 需要允许特定的 AWS 帐号进行连接。（这不是 IAM ARN 中的账号。）请与您的 Tableau 客户成功经理联系以获取此帐号。

## Tableau Cloud 的数据提供程序信息

在 Palantir 这边完成设置后，您的 Palantir 代表将为您提供端点地址。使用端点地址作为 Tableau Cloud 的“创建专用连接”对话框中的“端点服务名称”。有关详细信息，请参见[出站专用连接设置：Tableau Cloud](https://help.tableau.com/current/online/zh-cn/private_connect_setup_tableau_cloud.htm)。
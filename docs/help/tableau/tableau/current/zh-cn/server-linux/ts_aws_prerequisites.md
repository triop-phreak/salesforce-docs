---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0be9cd1ce0250f30fef5093e68fa3b0e76df76735010504c6a052affbe23cf98
title: 开始之前需要的内容：
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/ts_aws_prerequisites.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/ts_aws_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c16a690a9c1bd1456efb8f3b7745992ebc78776217fcfb0fa809ceba3b87e80
description: 继续支持公有云部署，但不再更新第三方公有云部署的内容。
---
[跳转到主要内容](#main-content)

# 开始之前需要的内容：

## 这是存档内容

继续支持公有云部署，但不再更新第三方公有云部署的内容。

有关最新的 Tableau Server 部署内容，请参见 Tableau Server 帮助的[](https://help.tableau.com/current/server-linux/zh-cn/install.htm)部分。

对于那些有权访问的客户，我们建议使用 Tableau Cloud。有关更多详细信息，请参见：

- [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)
- [适用于管理员的 Tableau Cloud 试用版](https://help.tableau.com/current/server-linux/zh-cn/install.htm)
- [Tableau Cloud：管理员入门](https://www.tableau.com/zh-cn/learn/get-started/online-admin)

## 简介

在 AWS 上部署 Tableau Server 之前，您必须具有以下内容：

- AWS 帐户。
- Amazon EC2 密钥对。
    
    有关详细信息，请参见 AWS 网站上《_适用于 Linux 实例的 Amazon EC2 用户指南_》中的 [Amazon EC2 密钥对](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html)。
- Tableau Server 许可证。
    
    - 对于独立 Tableau Server 部署，您必须[联系销售人员](https://www.tableau.com/zh-cn/about/contact#contact_sales)获取产品密钥。
    - 对于基于群集的部署，您需要基于用户的许可证（其涵盖 Tableau Server 的所有授权用户）、基于内核的许可证（至少 16 个内核）或 Tableau Server 订阅许可证。若要获得产品密钥，请[联系销售人员](https://www.tableau.com/zh-cn/about/contact#contact_sales)。
    
    有关 Tableau Server 许可选项的详细信息，请参见[许可概述](https://help.tableau.com/current/server-linux/zh-cn/license_server_overview.htm)。
- （可选）由 Amazon Route 53 管理的域。
- （可选）在您要部署 Tableau Server 的区域中由 AWS 证书管理器管理的 SSL 证书。
- Amazon EC2 实例上的存储（推荐使用通用的 SSD (gp2)）。
- （可选）如果您不使用 ELB 或 Amazon Route53，则为弹性 IP 地址。
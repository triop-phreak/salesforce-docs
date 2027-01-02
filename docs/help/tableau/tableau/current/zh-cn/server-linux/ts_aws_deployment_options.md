---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d398ca59714643cd88ec2cc3217e538acf190257991fb7a3f227075dcd01e438
title: AWS 上的 Tableau Server 部署选项
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/ts_aws_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/ts_aws_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da1d47a1207c6fa12b1efd54b2d74d41aa5ea5fd7718baaf89482bbc9747100b
description: 继续支持公有云部署，但不再更新第三方公有云部署的内容。
---
[跳转到主要内容](#main-content)

# AWS 上的 Tableau Server 部署选项

## 这是存档内容

继续支持公有云部署，但不再更新第三方公有云部署的内容。

有关最新的 Tableau Server 部署内容，请参见 Tableau Server 帮助的[](https://help.tableau.com/current/server-linux/zh-cn/install.htm)部分。

对于那些有权访问的客户，我们建议使用 Tableau Cloud。有关更多详细信息，请参见：

- [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)
- [适用于管理员的 Tableau Cloud 试用版](https://help.tableau.com/current/server-linux/zh-cn/install.htm)
- [Tableau Cloud：管理员入门](https://www.tableau.com/zh-cn/learn/get-started/online-admin)

## 简介

您可以在您配置的 Amazon EC2 实例上自行部署 Tableau Server，使用“在 AWS 上快速开始部署 Tableau Server”中的 AWS CloudFormation 模板部署 Tableau Server，或者使用 AWS Marketplace 中的 AWS CloudFormation 模板在 AWS 上部署 Tableau Server。下表显示了每个选项之间的差异。

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">AWS 自行部署</th><th style="text-align: center;">AWS 快速入门</th><th style="text-align: center;">AWS Marketplace</th></tr><tr><td>生产准备就绪</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/redx.png" alt="红色 X 图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/redx.png" alt="红色 X 图标。"></td></tr><tr><td>可升级</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td></tr><tr><td>在 Linux 上安装</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td></tr><tr><td>在 Windows 上安装</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td></tr><tr><td>纵向扩展</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td></tr><tr><td>横向扩展（添加节点）</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/redx.png" alt="红色 X 图标。"></td></tr><tr><td>Active Directory 支持</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/redx.png" alt="红色 X 图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/redx.png" alt="红色 X 图标。"></td></tr><tr><td>BYOL 许可证</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td></tr><tr><td>支持最新版本的 Tableau
</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td></tr></tbody></table>

下面详细介绍了每个部署选项：

- **自行部署到 Amazon EC2 实例** – 提供最大的灵活性和多种选项以根据您的环境自定义 Tableau Server。如果要快速启动系统，请改用“在 AWS 上快速开始部署 Tableau Server”或 AWS Marketplace 中的 Tableau Server (BYOL) 产品。
    
    对于开始简单但以后可能需要纵向扩展或横向扩展的开发、测试和生产环境，建议将 Tableau Server 自行部署到 Amazon EC2 实例。您可以升级 Tableau Server 而不必替换 VM。
    
    有关自行部署的详细信息，请参见[在 AWS 上自行部署单个 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/ts_aws_single_server.htm)。有关在分布式环境中进行部署的详细信息，请参见[在分布式环境中向 AWS 自行部署 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/ts_aws_multiple_server.htm)。
- **在 AWS 上快速开始部署 Tableau Server** – 使用 AWS CloudFormation 模板在独立的 Amazon EC2 实例上或在运行 Microsoft Windows Server、CentOS 或 Ubuntu Server 的独立的 Amazon EC2 实例群集上安装 Tableau Server。此部署策略可让您快速上手并限制整体成本。
    
    对于开始简单但以后可能需要纵向扩展或横向扩展的开发、测试和生产环境，建议使用“在 AWS 上快速开始部署 Tableau Server”。您可以使用自己的许可证 (BYOL) 或[联系销售人员](https://www.tableau.com/zh-cn/about/contact#contact_sales)获取产品密钥。您可以升级 Tableau Server 而不必替换 VM。有关使用“快速开始”安装 Tableau Server 的详细信息，请参见[在 AWS 上快速开始部署 Tableau Server](https://aws.amazon.com/quickstart/architecture/tableau-server/)。
    
    有关其他专业的 Tableau Server on AWS 快速入门指南，请参见：
    
    - [AWS 上的云分析现代化快速入门指南：使用 Tableau Server 实现端到端云分析](https://aws.amazon.com/quickstart/architecture/informatica-tableau-analytics/)
    - [适用于医疗保健行业的 Tableau Server on AWS 快速入门指南：适用于 HIPAA 工作负载的 Tableau Server on AWS](https://aws.amazon.com/quickstart/architecture/tableau-server-healthcare/)
- **AWS Marketplace 中的 Tableau Server (BYOL)** – 只需单击几下，即可在 AWS 上安装 Tableau Server (BYOL) 的单节点实例。此解决方案使用 AWS CloudFormation 脚本，这些脚本用于在启动时部署 Tableau Server，与 AWS 快速入门目前的工作方式更加相符，以及确保统一的客户体验。
    
    您可以[联系销售人员](https://www.tableau.com/zh-cn/about/contact#contact_sales)获取产品密钥，或者在 Amazon EC2 实例上启动并运行 Tableau Server 之后，您可以购买 Tableau Server 许可证并激活关联的产品密钥。有关 AWS Marketplace 的详细信息，请参见 [AWS Marketplace](https://aws.amazon.com/marketplace/seller-profile?id=0ef849c5-c2fa-4699-9f67-c47555e148a5)。Tableau Server AWS Marketplace 产品具有以下限制：
    
    - 单一计算机，仅纵向扩展。
    - 无 Active Directory。仅本地身份验证。如果您需要 Active Directory 身份验证，请参见[在 AWS 上自行部署单个 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/ts_aws_single_server.htm)。
    - 可以部署到一组特定类型和大小的最佳 Amazon EC2 实例上。
    - 支持 Windows 和 Linux。
    - 支持最新版本的 Tableau。
    - 升级 Tableau Server 而不必替换虚拟机。

有关 Tableau Server 的许可选项的详细信息，请参见[许可概述](https://help.tableau.com/current/server-linux/zh-cn/license_server_overview.htm)。
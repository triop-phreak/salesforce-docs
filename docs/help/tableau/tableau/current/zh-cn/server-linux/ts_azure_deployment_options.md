---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 120f16f330c7ac19346aae61502e3a61c33c1da98819ab55f75c5ed4c6e412ff
title: Microsoft Azure 上的 Tableau Server 部署选项
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/ts_azure_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/ts_azure_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7db104517c5b6a3815c6e6a607ad935242d0c9f84731b1c2fc4eb49abf156f7
description: 继续支持公有云部署，但不再更新第三方公有云部署的内容。
---
[跳转到主要内容](#main-content)

# Microsoft Azure 上的 Tableau Server 部署选项

## 这是存档内容

继续支持公有云部署，但不再更新第三方公有云部署的内容。

有关最新的 Tableau Server 部署内容，请参见 Tableau Server 帮助的[](https://help.tableau.com/current/server-linux/zh-cn/install.htm)部分。

对于那些有权访问的客户，我们建议使用 Tableau Cloud。有关更多详细信息，请参见：

- [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)
- [适用于管理员的 Tableau Cloud 试用版](https://help.tableau.com/current/server-linux/zh-cn/install.htm)
- [Tableau Cloud：管理员入门](https://www.tableau.com/zh-cn/learn/get-started/online-admin)

## 简介

您可以通过以下方式在 Microsoft Azure 上部署 Tableau Server：通过自行部署、使用 Azure 快速启动在运行 Linux 的单个 VM 上部署，或通过 Azure Marketplace VM 上预先配置的部署进行部署。下表显示了每个选项之间的差异。

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Azure VM 自行部署</th><th style="text-align: center;">Azure 快速启动</th><th style="text-align: center;">Azure Marketplace VM</th></tr><tr><td>生产准备就绪</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/redx.png" alt="红色 X 图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/redx.png" alt="红色 X 图标。"></td></tr><tr><td>在不替换 VM 的情况下升级 Tableau</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/redx.png" alt="红色 X 图标。"></td></tr><tr><td>在 Linux 上安装</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/redx.png" alt="红色 X 图标。"></td></tr><tr><td>在 Windows 上安装</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/redx.png" alt="红色 X 图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td></tr><tr><td>纵向扩展</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td></tr><tr><td>横向扩展（添加节点）</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/redx.png" alt="红色 X 图标。"></td></tr><tr><td>Active Directory 支持</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/redx.png" alt="红色 X 图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td></tr><tr><td>BYOL 许可证</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td></tr></tbody></table>

下面详细介绍了每个部署选项：

- **自行部署到 Azure VM** – 提供最大的灵活性和多种选项以根据您的环境自定义 Tableau Server。如果您启动的系统将仅在短时间内运行（即用于测试或评估用途），请改用“Azure Marketplace VM 上的 Tableau Server”。
    
    对于开始简单但以后可能需要扩展的开发、测试和生产环境，建议将 Tableau Server 自行部署到 Azure VM。
    
    有关自行部署的详细信息，请参见[在 Microsoft Azure 上自行部署单个 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/ts_azure_single_server.htm)。有关在分布式环境中进行部署的详细信息，请参见[在分布式环境中向 Microsoft Azure 自行部署 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/ts_azure_multiple_server.htm)。
- **Azure 快速启动上的 Tableau Server** – 使用 Azure 资源管理器模板在运行 CentOS、Redhat Enterprise Linux (RHEL) 或 buntu Server 的独立 Azure VM 上安装 Tableau Server，并包含所有必需的基础结构元素。此部署策略可让您快速上手并限制整体成本。
    
    对于开始简单但以后可能需要纵向扩展或横向扩展的开发、测试和生产环境，建议使用“Azure 快速启动上的 Tableau Server”。您可以使用自己的许可证 (BYOL) 或[联系销售人员](https://www.tableau.com/zh-cn/about/contact#contact_sales)获取产品密钥。您可以升级 Tableau Server 而不必替换 VM。有关使用“快速启动”安装 Tableau Server 的详细信息，请参见 Microsoft 网站上的 [Tableau Server Linux 单节点](https://azure.microsoft.com/en-us/resources/templates/tableau-server-single-node/)。
- **Azure Marketplace VM** – 基于预先配置的服务器映像在 Microsoft Azure 上设置并运行 Tableau Server 的最快方式是通过 Azure Marketplace。此选项会在运行 Windows 的 Azure VM 上安装 Tableau Server。Azure Marketplace 中的 Tableau Server 仅通过自带许可证 (BYOL) 模型提供。在 Azure VM 上启动并运行 Tableau Server 后，您可以购买 Tableau Server 许可证并激活关联的产品密钥。建议将 Tableau Server Azure Marketplace VM 仅用于快速测试和概念验证环境。
    
    安装 Azure Marketplace VM
    
    1. 转到 Azure 门户 Marketplace 并搜索“Tableau Server”。
    2. 选择“Tableau Server”并“创建”映像。
    3. 输入您的订阅信息，并选择资源组和部署位置。
    4. 选择虚拟机大小。
    5. 配置可选功能，例如磁盘类型、存储帐户、子网等。
    6. 验证服务器配置。
    7. 部署 Tableau Server。

有关 Tableau Server 许可选项的详细信息，请参见[许可概述](https://help.tableau.com/current/server-linux/zh-cn/license_server_overview.htm)。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ef8e786203450998440f8740475d63e844a0bb77250eb2afdfd10bfe17411967
title: 在阿里云上部署 Tableau Server 的选项
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/ts_alibaba_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/ts_alibaba_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 56860ed81839f8f381cfcf9d535fe4707014d031c90ce613ca1c9801239a05a6
description: 继续支持公有云部署，但不再更新第三方公有云部署的内容。
---
[跳转到主要内容](#main-content)

# 在阿里云上部署 Tableau Server 的选项

## 这是存档内容

继续支持公有云部署，但不再更新第三方公有云部署的内容。

有关最新的 Tableau Server 部署内容，请参见 Tableau Server 帮助的[](https://help.tableau.com/current/server-linux/zh-cn/install.htm)部分。

对于那些有权访问的客户，我们建议使用 Tableau Cloud。有关更多详细信息，请参见：

- [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)
- [适用于管理员的 Tableau Cloud 试用版](https://help.tableau.com/current/server-linux/zh-cn/install.htm)
- [Tableau Cloud：管理员入门](https://www.tableau.com/zh-cn/learn/get-started/online-admin)

## 简介

您可以在阿里云弹性计算服务 (ECS) 实例上部署 Tableau Server。阿里云上的 Tableau Server 部署支持以下各项：

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">阿里云 ECS 自行部署</th></tr><tr><td>生产准备就绪</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td></tr><tr><td>在不替换实例的情况下升级 Tableau</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td></tr><tr><td>在 Linux 上安装</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td></tr><tr><td>在 Windows 上安装</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td></tr><tr><td>纵向扩展</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td></tr><tr><td>横向扩展（添加节点）</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td></tr><tr><td>Active Directory 支持</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td></tr><tr><td>BYOL 许可证</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td></tr></tbody></table>

下面详细介绍了自行部署选项：

- **自行部署到阿里云弹性计算服务 (ECS) 实例** – 提供最大的灵活性和多种选项以根据您的环境自定义 Tableau Server。
    
    对于开始简单但以后可能需要扩展的开发、测试和生产环境，建议在 ECS 实例上自行部署 Tableau Server。
    
    有关自行部署的详细信息，请参见[在阿里云上自行部署单个 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/ts_alibaba_single_server.htm)。有关在分布式环境中进行部署的详细信息，请参见[在分布式环境中向阿里云自行部署 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/ts_alibaba_multiple_server.htm)。

有关 Tableau Server 许可选项的详细信息，请参见[许可概述](https://help.tableau.com/current/server-linux/zh-cn/license_server_overview.htm)。
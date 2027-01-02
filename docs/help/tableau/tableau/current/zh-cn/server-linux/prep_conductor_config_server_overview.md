---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 240b74f123eda577f4571ba322dbc7cfa0f3fd2952b0f94018f94b4701fba5f5
title: 在 Tableau Server 上启用和配置 Tableau Prep Conductor
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/prep_conductor_config_server_overview.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/prep_conductor_config_server_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d2268eaf51048f68ec4688b6c6d3bef918874135fe7c633b695f1ccf5c59a6e
description: Enable and configure Tableau Prep Conductor on Tableau Server with Data Management.
products:
  - Tableau Prep
  - Tableau Data Management
---
[跳转到主要内容](#main-content)

# 在 Tableau Server 上启用和配置 Tableau Prep Conductor

_Tableau Server 版本 2019.1 及更高版本中支持。_

Tableau Prep Conductor 通过 Data Management 在每次部署时获得许可，采用基于用户或基于内核的形式。部署包括许可的生产 Tableau Server 安装和许可的非生产 Tableau Server 安装（支持生产安装）。有关部署的详细信息，请参见 [Tableau 部署指南](https://help.tableau.com/current/desktopdeploy/zh-cn/desktop_deploy_welcome.htm)。

有关 Tableau Prep Conductor 许可的工作方式的详细信息，请参见[许可 Data Management](https://help.tableau.com/current/server-linux/zh-cn/dm_license.htm)。

### 服务器拓扑

使用 Data Management 产品密钥安装 Tableau Server 并启用 Tableau Prep Conductor 时，默认情况下安装程序会自动启用 Tableau Prep Conductor。

对于多节点安装，默认情况下，会在安装了后台程序的任何节点上启用 Tableau Prep Conductor 的一个实例。在下面的示例中，已在节点 2 和 3（其中也启用了后台程序）上启用了 Tableau Prep Conductor，但未在节点 1、4 和 5 上启用。

![Tableau Server 的“状态”页面，显示已在节点 2 和 3（其中也启用了后台程序）上启用，但未在节点 1、4 和 5 上启用的 Tableau Prep Conductor。](/tableau/current/zh-cn/server-linux/zh-cn/Img/prep_conductor_multinode.png)

下面是工作流的直观表示形式：

![一个流程图，引导您完成安装和配置新 Tableau Server 以及升级现有 Tableau Server 的过程。](/tableau/current/zh-cn/server-linux/zh-cn/Img/prep_conductor_config_server_workflow.png)

## 后续步骤：

新 Tableau Server 安装：[步骤 1（新安装）：安装包含 Tableau Prep Conductor 的 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/prep_conductor_new_install.htm)

现有 Tableau Server 安装：[步骤 1（现有安装）：启用 Tableau Prep Conductor](https://help.tableau.com/current/server-linux/zh-cn/prep_conductor_add_to_existing_install.htm)

### 谁可以执行此操作

服务器管理员可以安装 Tableau Server 并启用 Tableau Prep Conductor。

服务器级别设置可由 Tableau Server 管理员配置，而站点级别设置可由 Tableau Server 和站点管理员配置。

## 此部分中的其他文章
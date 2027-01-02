---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 798e39667c551d7fc2065ce37ea0187a94dd28d8d21279cd061ed41f645af6b8
title: 配置 Einstein Discovery 集成
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/config_einstein_extensions.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/config_einstein_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 197eed959c3f8625b2b7d49c12246f1c3fd6b7982be49d604f66484b946f667e
description: Configure Einstein Discovery integration for dashboards, analytics, and Prep flows in Tableau Cloud.
---
[跳转到主要内容](#main-content)

# 配置 Einstein Discovery 集成

从版本 2021.1.0 开始，Tableau Server 支持与 Einstein Discovery 集成，使 Einstein Discovery 的预测可供工作簿和仪表板的作者和查看者使用。从版本 2021.2.0 开始，现在在 Web 上制作流程时也可以使用 Einstein Discovery 预测。

Tableau 中的 Einstein Discovery 由 [salesforce.com](http://salesforce.com/) 提供技术支持。有关适用条款，请查阅与 [salesforce.com](http://salesforce.com/) 的协议。

若要将 Einstein Discovery 与 Tableau Server 集成，您需要采取几个必要的配置步骤，其中一些步骤在 Tableau Server 中执行，一些步骤在运行 Einstein Discovery 的 Salesforce org 中执行。此概述介绍了适用于仪表板扩展程序、分析扩展程序和 Tableau Prep 扩展程序的这些步骤，并提供了特定主题的链接以及完成服务器配置的步骤。

有关如何在 Tableau 中使用 Einstein Discovery 预测的详细信息，包括许可和权限要求，请参见 Tableau Desktop 和 Web 制作帮助中的[在 Tableau 中集成 Einstein Discovery 预测](https://help.tableau.com/current/pro/desktop/zh-cn/einstein_discovery_predictions.htm)。有关在流程中添加预测的信息，请参见[将 Einstein Discovery 预测添加到流程](https://help.tableau.com/current/prep/zh-cn/prep_predictions.htm)。

## Einstein Discovery 仪表板扩展程序

Einstein Discovery 仪表板扩展程序允许工作簿作者在 Tableau 中显示实时预测。仪表板扩展使用 Tableau 工作簿中的源数据和 Salesforce 中部署的基于 Einstein Discovery 的模型，按需交互地提供预测。

若要为 Einstein Discovery 仪表板扩展程序配置 Tableau Server，您需要执行以下操作：

1. 在 Tableau Server 中：
    1. 为 Tableau Server 中的数据连接和扩展程序启用保存的 Oauth 令牌。[允许已保存访问令牌](https://help.tableau.com/current/server-linux/zh-cn/allow_saved_tokens.htm)
    2. 为服务器启用仪表板扩展程序。请参见[在 Tableau Server 中管理仪表板扩展程序和可视化项扩展程序](https://help.tableau.com/current/server-linux/zh-cn/dashboard_extensions_server.htm)
2. 在 Salesforce 运行 Einstein Discovery 的组织中：
    1. [在 Salesforce.com 中为 Tableau Server 中的 Einstein Discovery 集成配置 CORS](https://help.tableau.com/current/server-linux/zh-cn/config_cors_sfdc.htm)。
    2. 在 Salesforce 运行 Tableau CRM 的组织中，创建已连接应用：请参见[步骤 1：在 Salesforce 中配置应用集成](https://help.tableau.com/current/server-linux/zh-cn/config_oauth_sfdc.htm#createSF-connectedApp).
3. 在 Tableau Server 中，使用已连接应用中的信息为保存的 SF Oauth 凭据配置服务器。[步骤 2：针对 Salesforce.com OAuth 配置 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Einstein Discovery 分析扩展程序

Einstein Discovery 分析扩展程序使您的用户能够将预测直接嵌入到 Tableau 计算字段中。表计算脚本通过传递与其关联的预测 ID 和模型所需的输入数据，向 Salesforce 中部署的模型请求预测。使用 Salesforce 中的 Model Manager 自动生成 Tableau 表计算脚本，然后将该脚本粘贴到计算字段中，以供在 Tableau 工作簿中使用。

若要为 Einstein Discovery 分析扩展程序配置 Tableau Server，您需要执行以下操作：

1. 在 Tableau Server 中：
    1. 为 Tableau Server 中的数据连接和扩展程序启用保存的 Oauth 令牌。[允许已保存访问令牌](https://help.tableau.com/current/server-linux/zh-cn/allow_saved_tokens.htm)
    2. 为服务器启用分析扩展程序并配置连接类型。请参见[配置与分析扩展程序的连接](https://help.tableau.com/current/server-linux/zh-cn/config_r_tabpy.htm)
2. 在 Salesforce 运行 Einstein Discovery 的组织中，创建已连接应用。请参见[步骤 1：在 Salesforce 中配置应用集成](https://help.tableau.com/current/server-linux/zh-cn/config_oauth_sfdc.htm#createSF-connectedApp).
3. 在 Tableau Server 中，使用已连接应用中的信息为保存的 SF Oauth 凭据配置服务器。[步骤 2：针对 Salesforce.com OAuth 配置 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Einstein Discovery Tableau Prep 扩展程序

_从版本 2021.2.0 开始在 Tableau Server 和 Tableau Cloud 中受支持_

Einstein Discovery Tableau Prep 扩展程序使用户能够在 Web 上制作流程时将 Einstein 预测直接嵌入到他们的流程中。

若要为 Einstein Discovery Tableau Prep 扩展程序配置 Tableau Server 或 Tableau Cloud，您需要执行以下操作：

1. 在 Tableau Server 中：
    1. 为 Tableau Server 中的数据连接和扩展程序启用保存的 Oauth 令牌。请参见[允许已保存访问令牌](https://help.tableau.com/current/server-linux/zh-cn/allow_saved_tokens.htm)
    2. 为服务器启用 Tableau Prep 扩展程序。请参见[启用 Tableau 扩展程序](https://help.tableau.com/current/server-linux/zh-cn/web_author_flows.htm#prep_extensions)。
2. 在 Salesforce 运行 Einstein Discovery 的组织中，创建已连接应用。请参见[步骤 1：在 Salesforce 中配置应用集成](https://help.tableau.com/current/server-linux/zh-cn/config_oauth_sfdc.htm#createSF-connectedApp).
3. 在 Tableau Server 中，使用已连接应用中的信息为保存的 SF Oauth 凭据配置服务器。[步骤 2：针对 Salesforce.com OAuth 配置 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## 此部分中的其他文章
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7201d12b2fb1678e0e6f4a4029d5c9b5538fea69eebe89498d0616e6af594274
title: 将 Einstein Discovery 预测集成到 Tableau 中
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/einstein_discovery_predictions.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/einstein_discovery_predictions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 04e83acebfb1a64a5b5335fa88e9f5ec9bf7af9dbb6dc7775b63b945916335ed
description: Integrate Einstein Discovery predictions into Tableau views via calculated fields and extensions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 将 Einstein Discovery 预测集成到 Tableau 中

在您的 Tableau 视图和仪表板中显示 Einstein Discovery 的动态预测。在 Tableau 2021.1 及更高版本中，您可以通过以下方式访问 Einstein Discovery 预测的强大功能：

- 连接到 [Einstein Discovery 分析扩展程序](#Analytic)，与 Tableau 中 Einstein Discovery 支持的的预测模型进行交互。
- 通过将 [Einstein Discovery 生成的表计算脚本](#Access)粘贴到 Tableau 计算字段中，将预测嵌入 Tableau 工作簿中。
- 使用 [Einstein Discovery 仪表板扩展程序](#Einstein)，根据用户的 Tableau 数据为其提供动态的按需预测。
- 在 Tableau Prep 中，[将 Einstein Discovery预测步骤添加到流程](https://help.tableau.com/current/prep/zh-cn/prep_predictions.htm)以通过预测以及可选的改进和主要因素来丰富流程输出。

**注意**：有关 Tableau 中的 Einstein Discovery 的简介，请参见 [tableau.com](https://www.tableau.com/zh-cn/) 上的[Tableau 中的 Einstein Discovery](https://www.tableau.com/zh-cn/products/add-ons/einstein-discovery) 页面和[演示](https://www.tableau.com/zh-cn/learn/webinars/einstein-discovery-tableau-demo)。

## 什么是 Einstein Discovery？

Einstein Discovery 是一种分析工具，它利用机器学习模型和综合统计分析，借助人工智能的力量来增强您的数据分析。Einstein Discovery 可迅速筛选了数百万行数据，以找到重要的相关性，预测结果，并推荐改进这些预测结果的方法。

有关 Einstein Discovery 的详细信息，请参见 [Trailhead](https://trailhead.salesforce.com/en/home) 中的 [利用 Einstein Discovery 获得见解](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery)系列文章。

**注意**：Tableau 中的 Einstein Discovery 由 [salesforce.com](https://www.salesforce.com/) 提供技术支持。有关适用条款，请查阅与 [salesforce.com](https://www.salesforce.com/) 的协议。

## 访问要求

若要在 Tableau 中配置和使用 Einstein Discovery 预测，您和任何将在 Tableau 工作簿中查看预测的用户都需要在 Salesforce 和 Tableau 中拥有 某些许可证、访问权限和许可。

#### Salesforce 要求

Tableau 版本 21.1 或更高版本支持 Tableau 与 Einstein Discovery 集成。集成需要：

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">要求</th><th class="table--plain" style="text-align: left;">描述</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Salesforce 许可证</b></p></td><td class="table--plain"><p>以下许可证之一：</p><ul><li>Tableau 中的 Einstein Discovery 许可证</li><li>Tableau CRM Plus 许可证</li><li>Einstein Predictions 许可证</li></ul><p>这些许可证需要额外付费才能获得。</p></td></tr><tr><td class="table--plain"><p><b>Salesforce 用户帐户</b></p></td><td class="table--plain"><p>配置为访问 Einstein Discovery 的帐户。</p><p>如果您使用 Tableau 中的 Einstein Discovery 许可证，则必须为您的用户帐户分配“<b>通过 Connect API 查看 Einstein Discovery 建议</b>”系统权限。</p><p>如果您使用 Tableau CRM Plus 许可证或 Einstein Predictions 许可证：</p><ul><li>若要使用已经部署的 Einstein Discovery 预测获得预测，必须为该帐户分配“<b>查看 Einstein Discovery 建议</b>”系统权限。</li><li>若要在 Einstein Discovery 中构建、部署和管理预测，必须为该帐户分配“<b>管理 Einstein Discovery</b>”权限。</li></ul><p>若要配置用户帐户，请参见 Salesforce 帮助中的<a href="https://help.salesforce.com/articleView?id=sf.bi_edd_help_setup.htm&amp;type=5" target="_blank" title="Salesforce 帮助中“设置 Einstein Discovery”帮助主题的链接。" alt="Link to Set Up Einstein Discovery help topic in Salesforce help.">设置 Einstein Discovery</a>。</p></td></tr><tr><td class="table--plain"><p><b>管理员设置</b></p></td><td class="table--plain"><p>Salesforce 管理员将需要：</p><ul><li><b>分析扩展程序：</b>配置 Salesforce，以便针对 Tableau Server <a href="https://help.salesforce.com/articleView?id=sf.connected_app_create.htm&amp;type=5" target="_blank">创建已连接应用</a>（<a href="https://help.salesforce.com/articleView?id=sf.connected_app_create_basics.htm&amp;type=5" target="_blank">基本</a>）。仅对于 Tableau Server 是必需的。</li><li><b>仪表板扩展程序：</b>将 Tableau Server 或 Tableau Cloud 网站域添加到 Salesforce 跨域资源共享 (CORS) 允许列表中。</li></ul></td></tr></tbody></table>

#### Tableau 要求  
  

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">要求</th><th class="table--plain" style="text-align: left;">描述</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Tableau 许可证和权限</b></p></td><td class="table--plain"><p>需要配置 Einstein Discovery 仪表板扩展程序的作者需要允许他们编辑和保存工作簿的 Creator 或 Explorer 许可证和权限。</p><p>Creator、Explorer 和 Viewer（查看者）需要登录 Salesforce org 帐户才能访问 Tableau 中 Einstein Discovery 仪表板扩展程序中的预测。</p></td></tr><tr><td class="table--plain"><p><b>Tableau 用户帐户</b></p></td><td class="table--plain"><p>在 Tableau Cloud 和 Tableau Server 中，用户可以保存 Salesforce 用户帐户凭据及其 Tableau 用户帐户。</p></td></tr><tr><td class="table--plain"><p><b>管理员设置</b></p></td><td class="table--plain"><p>Tableau Server 管理员需要为 OAuth 配置 Tableau Server（允许从 Tableau 中访问预测）。有关详细信息，请参见 Tableau Server 帮助中的<a href="https://help.tableau.com/current/server/zh-cn/config_einstein_extensions.htm" target="_blank">配置 Einstein Discovery 集成</a>。</p><p>为了让用户在已发布的表计算中看到预测，Tableau Server 管理员需要为站点启用分析扩展程序。有关详细信息，请参见 Tableau Server 帮助中的<a href="https://help.tableau.com/current/server/zh-cn/config_r_tabpy.htm" target="_blank">配置与分析扩展程序的连接</a>。</p><p>有关 Tableau Server 配置的详细信息，请参见<a href="https://help.tableau.com/current/server/zh-cn/config_einstein_extensions.htm" target="_blank">配置 Einstein Discovery 集成 (Tableau Server)</a>。</p><p>有关 Tableau Cloud 配置的详细信息，请参见<a href="https://help.tableau.com/current/online/zh-cn/config_einstein_extensions.htm" target="_blank">配置 Einstein Discovery 集成 (Tableau Cloud)</a>。</p></td></tr></tbody></table>

## 分析扩展程序对 Einstein Discovery 预测的支持

Tableau 中的 Einstein Discovery 将来自 Einstein Discovery 的可信、直观的预测和改进带给您组织中的每个 Tableau 用户。工作簿作者可以构建和共享可视化项和仪表板，动态集成 Salesforce [Einstein Discovery](https://help.salesforce.com/articleView?id=sf.bi_edd_about.htm&type=5) 中部署的预测模型中的预测。

作者将 Einstein Discovery 分析扩展程序设置为可在工作簿中使用，然后可以使用计算字段将 Einstein Discovery 支持的预测直接嵌入到 Tableau 中。

![带有连接到 Einstein Discovery 的消息的对话框。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/external_analytics_05.png)

### 在 Tableau 计算字段中访问 Einstein Discovery 预测

将 Tableau 连接到 Einstein Discovery 分析扩展程序后，您可以将预测直接嵌入到计算字段中。在 Salesforce 中，使用 Model Manager 自动生成 Tableau 表计算脚本，然后将该脚本粘贴到计算字段中，以供在 Tableau 工作簿中使用。表计算脚本通过调用预测 ID 和传递模型所需的数据来访问 Salesforce 中部署的预测模型。

![显示定义按时交付预测模型的脚本的代码片段。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/EDpredictions_calcfieldscript.png)

您可以在 Tableau Desktop、Tableau Cloud 或 Tableau Server 中创建增强预测的可视化项，或将其发布到 Web。

有关详细信息，请参见[使用分析扩展程序传递表达式](https://help.tableau.com/current/pro/desktop/zh-cn/r_connection_manage.htm)中的[Einstein Discovery](https://help.tableau.com/current/pro/desktop/zh-cn/r_connection_manage.htm#Einstein2)。

## Tableau 中的 Einstein Discovery 仪表板扩展程序

在 Tableau 仪表板中集成来自 Einstein Discovery 的按需、可解释的预测。作者创建工作表和仪表板，然后将 Einstein Discovery 仪表板扩展程序配置为使用选定的 Einstein Discovery 预测定义，该定义使用仪表板中提供的源数据来派生预测。仪表板查看者和用户可以单击 Tableau 可视化项中的不同标记来浏览预测。

![带有来自 Einstein Discovery 的预测的仪表板示例](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/EDpredictions_dashext_intro.gif)

有关详细信息，请参见[使用 Einstein Discovery 仪表板扩展程序在 Tableau 中浏览预测](https://help.tableau.com/current/pro/desktop/zh-cn/einstein_discovery_dashboard_extension.htm)。

## 此部分中的其他文章
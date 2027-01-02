---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b071d2e3fe6abd9a148cbb475678d96310302ec24a5bfb469f88c6ac41608a11
title: Tableau Cloud Manager 中管理的容量
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/cloud_manager_capacity.md
canonical_url: https://help.tableau.com/current/online/zh-cn/cloud_manager_capacity.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35b81367800bc3b48c28e06abfec74880c809526f96b71390ce8382474447760
description: Manage site capacity on the tenant, like extract and flow concurrency, in Tableau Cloud Manager.
---
[跳转到主要内容](#main-content)

# Tableau Cloud Manager 中管理的容量

容量管理是 Tableau Cloud Manager (TCM) 的“容量”页面上显示的功能集合。TCM 中的容量管理使云管理员能够更好地查看和控制租户上站点之间的资源分配方式。

![TCM 的“容量”页面的图像。](/tableau/current/zh-cn/online/zh-cn/Img/tcm_ccm_homepage.png)

从 2026 年 5 月 (Tableau 2026.1) 开始，容量是固定站点限制和可在租户级别配置的站点限制的组合。某些容量被整合到租户级别限制（称为云限制）中，形成一个共享容量池。作为云管理员，您可以从此池中提取容量以将容量分配给最需要它的站点。

以下容量类型可通过 TCM 进行管理：

- [数据提取并发](#extracts)
- [数据提取 API](#extract_apis)
- [订阅并发](#subscriptions)
- [发布 API](#publish_apis)
- [流程并发](#flows)
- [VizQL Data Service API](#vds_apis)
- [可视化项](#visualizations)（如果使用基于容量的模型获得许可）
- [Pulse 摘要](#pulse_digests)（如果使用基于容量的模型获得许可）

**注意：**

- 随着我们基础设施的发展，您可以在 TCM 中管理的容量类型可能会发生变化。
- 容量可以通过 Tableau Cloud 版本、Creator 许可证数量来增加；或通过为 Viewer（查看者）启用基于容量的许可证模型来增加。

本主题介绍可配置的租户级别容量，这些容量可以使用 TCM 在租户上跨站点分配。有关具有固定限制的容量、针对这些限制的优化以及故障排除建议，请参见[在站点设置的容量](https://help.tableau.com/current/online/zh-cn/cloud_manager_capacity_site.htm)。

### 在 TCM 中管理容量的好处

TCM 中的容量管理具有以下好处：

- **主动可见性。**查看租户级别和站点容量限制。当站点接近或达到限制时，使用消耗数据和亮点及时采取行动，以减少对用户的影响。
- **重新分配资源的灵活性。**根据使用情况和业务需求在站点之间移动租户级容量。
- **集中管理。**在 TCM 中管理租户级别的分配。您无需是特定站点上的站点管理员即可查看或调整容量。
- **支持增长。**为新站点、季节性高峰或其他需求高峰期预留容量。

## TCM 中的容量

“容量”页面显示三类信息：

- **云限制：**云限制是租户上站点的容量池。容量值表示可用最大容量。
- **默认站点限制：**默认站点限制是分配给所有新站点和限制尚未自定义的站点的容量。
- **资源分配和使用：**用于监控租户上各站点的资源分配和消耗的仪表板。消耗量由并发使用量或速率限制使用量表示，具体取决于容量类型，当限制达到特定阈值时，由可视指示器突出显示。有关详细信息，请参见[Tableau Cloud Manager 中的容量指标](https://help.tableau.com/current/online/zh-cn/cloud_manager_capacity_metrics.htm)。

**注意：**TCM 中的速率限制使用容量是按小时测量的，但 Pulse 摘要（如果可用）除外，它是按天测量的。

### 数据提取并发

租户具有用于数据提取刷新作业的指定容量。数据提取容量是租户上的站点一次可以运行的并发数据提取刷新作业数。

根据可用的系统资源，等待时间（即作业开始之前的时间）会调整为在计划的开始时间后 15 分钟或更短的时间内启动作业。

计入数据提取容量的作业包括：

- 计划刷新
- 手动刷新
- 数据提取创建
- 触发刷新的某些命令行或 API 调用，包括增量追加数据

有关数据提取刷新作业运行时和内存大小限制，请参见[数据提取 - 每日、运行时和内存使用量](https://help.tableau.com/current/online/zh-cn/cloud_manager_capacity_site.htm#extracts)。

**注意：**Tableau Bridge 对嵌入式数据提取和虚拟连接的刷新操作会影响站点的数据提取并发容量。有关 Tableau Bridge 会影响哪些容量类型的详细信息，请参见[Bridge 站点容量](https://help.tableau.com/current/online/zh-cn/to_bridge_site_capacity.htm)

### 数据提取 API

租户具有用于数据提取刷新 API 调用的指定容量。数据提取 API 容量是指一小时内可以在站点上进行的调用次数。

计入数据提取 API 容量的调用包括：

- **Tableau REST API：**[运行数据提取刷新任务](https://help.tableau.com/current/api/rest_api/zh-cn/REST/rest_api_ref.htm#run_extract_refresh_task)、[立即更新数据源](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_data_source_now)和[立即更新工作簿](https://help.tableau.com/current/api/rest_api/zh-cn/REST/rest_api_ref.htm#update_workbook_now)
- **tabcmd：**[refreshextracts](https://help.tableau.com/current/online/zh-cn/tabcmd_cmd.htm#refreshextracts-workbookname-or-datasourcename)
- [Tableau 客户端 (Python) 库](https://tableau.github.io/server-client-python/docs/)**：**用于启动数据提取刷新作业的调用

**注意：**如果调用数超过上述的 API 或命令行调用容量，您会看到以下错误之一：_Unknown 429（未知 429）_或 _ApiCallError: 429000: Too Many Requests – Too many requests for <job type> ‘api.rest.refresh\_extracts’.Please retry after 146 second(s)_.（ApiCallError：429000：请求太多 - 对 <作业类型>“api.rest.refresh\_extracts”的请求太多。请在 146 秒后重试）。

### 订阅并发

租户具有用于订阅作业的指定容量。订阅容量是站点一次可以运行的并发订阅作业数。

根据可用的系统资源，等待时间（即作业开始之前的时间）会调整为在计划的开始时间后 15 分钟或更短的时间内启动作业。

计入订阅容量的作业包括直接依据通过 Tableau Cloud 创建的订阅生成电子邮件，或生成电子邮件订阅的 API 调用。

有关订阅作业运行时间和电子邮件大小限制，请参见[订阅 - 运行时间和电子邮件大小](https://help.tableau.com/current/online/zh-cn/cloud_manager_capacity_site.htm#subscriptions)。

### 发布 API

租户具有用于发布 API 调用以启动发布和更新作业的指定容量。

计入发布 API 容量的调用包括：

- **Tableau REST API：**[发布工作簿](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#publish_workbook)、[发布数据源](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#publish_data_source)、[更新工作簿](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_workbook)、[更新数据源](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_data_source)、[Tableau Prep 流程运行](https://help.tableau.com/current/api/rest_api/zh-cn/REST/rest_api_ref_flow.htm)
- **tabcmd：**[publish](https://help.tableau.com/current/online/zh-cn/tabcmd_cmd.htm#publish-filenametwbx-filenametdsx-or-filenamehyper)
- [Tableau 客户端 (Python) 库](https://tableau.github.io/server-client-python/docs/)：启动工作簿和数据源的发布或更新作业的调用

### 流程并发

流程容量以资源块为单位进行度量。每个资源块表示一次可以运行的并发流程作业数。

站点的默认容量为 1 个并发流程作业，相当于拥有一个资源块。

根据可用的系统资源，等待时间（即作业开始之前的时间）会调整为在计划的开始时间后 15 分钟或更短的时间内启动作业。

**注意：**

- TCM 中的容量管理显示并发使用情况和可配置限制。流程并发使用情况容量包括站点上的_所有_流程作业（既包括站点的默认资源块，也包括为租户购买的资源块）。但是，附加流程并发限制仅包括购买的资源块以及可在站点之间移动的容量。
- 在 TCM 中，站点的默认资源块无法在站点之间查看或移动。

有关用户请求率、流程作业运行时间和内存使用限制，请参见[流程 - 用户请求、每日、运行时和内存使用量](https://help.tableau.com/current/online/zh-cn/cloud_manager_capacity_site.htm#flows)。

### VizQL Data Service API

租户具有对 [VizQL Data Service (VDS) API](https://help.tableau.com/current/api/vizql-data-service/zh-cn/index.html) 进行调用的指定容量。VDS API 容量是指每小时可以在站点上进行的 VDS API 调用次数。

**注意：**

- 如果您的组织使用基于使用情况的许可 (UBL)，此容量将不会出现在 TCM 中。这是因为您的帐户是按使用情况进行管理的，而不是按可配置的容量限制进行管理的。
- 如果您的组织使用基于容量的许可，则 VDS API 容量由可视化项容量确定。

### 可视化项

TCM 中的可视化容量可通过基于容量的许可证模型获得，是指每小时可在站点上运行的租户范围请求数，这些请求用于加载仪表板和视图、刷新视图数据、调用 [VizQL Data Service (VDS) API](https://help.tableau.com/current/api/vizql-data-service/zh-cn/index.html)，浏览 Pulse 指标，并调用 [Pulse API](https://help.tableau.com/current/api/rest_api/zh-cn/REST/rest_api_ref_pulse.htm)。

**注意：**

- 虽然基于容量的许可模型在您的站点中提供了灵活的租户范围请求池，但每个用户仍然面临每小时 600 个请求。用户请求率在站点级别是固定的，无法在 TCM 中配置。
- 如果尚未启用基于容量的许可证模型，则可视化项容量在站点级别是固定的，无法在 TCM 中配置。有关详细信息，请参见[可视化项 - 超时、请求率、内存使用情况](https://help.tableau.com/current/online/zh-cn/cloud_manager_capacity_site.htm#visualizations)。
- 如果尚未启用基于容量的许可证模型，则会将 VDS API 容量作为独立容量类型进行跟踪。有关详细信息，请参见[VizQL Data Service API](#vds_apis)。

### Pulse 摘要

TCM 中的 Pulse 摘要容量可通过基于容量的许可证模型获得，是指 24 小时内可以在站点上生成和发送的计划摘要的数量。

**注意：**Pulse 摘要在基于角色的使用模型中没有容量限制。

## 管理容量

单击下面的下拉箭头按钮展开每个部分。

### 容量管理带来的变化

单击下拉箭头按钮展开该部分，查看 TCM 中容量管理带来的变化。

#### 站点分配更改

在容量管理之前，站点有一组固定的容量限制。

从 2026 年 5 月 (Tableau 2026.1) 开始，某些容量限制将整合到租户级别限制（也称为云限制）中，使云管理员可以灵活地在租户上的站点之间分配容量，或将容量保留至现有或新站点需要时使用。

#### 数据提取并发更改

在容量管理之前，对于使用 Advanced Management 加载项或通过 Tableau+ 或 Enterprise 版获得许可的站点，创建时拥有的并发数据提取刷新次数为 25 次。

从 2026 年 5 月 (Tableau 2026.1) 开始，所有新站点的预置默认限制为 10 次并发数据提取刷新。云管理员可以更改此默认值。

#### 流程并发更改

在容量管理之前，流程资源块会自动预配到站点。

从 2026 年 5 月 (Tableau 2026.1) 开始，流程资源块将在租户级别分配。云管理员可以将购买的资源块分配到需要它们的站点。

**注意：**

- “容量”页面仅允许可配置已购买的资源块限制。
- 每个站点都会收到一个资源块，该资源块无法移动到租户上的其他站点。

#### 许可模式添加

若要增加 Tableau Cloud 的容量，您可以启用 2026 年 7 月 (Tableau 2026.2) 中引入的基于容量的许可证模型。基于容量的许可证模型“基于容量的 Viewer 块”替换了以下容量类型的版本默认容量：数据提取、数据提取 API、发布 API 和订阅。在新模型下，您还可以获得用于计划的 Pulse 摘要的容量和额外的可视化项容量。

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">容量类型</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">基于使用情况</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">基于容量</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">数据提取</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard：</b>每个租户最多 15 个并发作业</p><p><b>Enterprise：</b>每个租户最多 25 个并发作业，每 10 个 Creator 许可证额外增加 1 个作业</p><p><b>Cloud+、Tableau+：</b>每个租户最多 50 个作业，每 5 个 Creator 许可证额外增加 1 个作业</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">每个租户 15 个并发作业</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">数据提取 API</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard：</b>每小时 120 次调用</p><p><b>Enterprise：</b>每个租户每小时 240 次调用，每个 Creator 许可证额外增加 1 次调用</p><p><b>Cloud+、Tableau+：</b>每个租户每小时 480 次调用，每 1 个 Creator 许可证额外增加 2 次调用</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">每个租户每小时 1,000 次调用</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">流程</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard：</b>每个站点 1 个资源块</p><p><b>Enterprise、 Cloud+、Tableau+：</b>取决于每个租户购买的资源块</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">不适用</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">发布 API</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard：</b>每个租户每小时 800 次调用</p><p><b>Enterprise：</b>每个租户每小时 1200 次调用，每 2 个 Creator 许可证额外增加 1 次调用</p><p><b>Cloud+、Tableau+：</b>每个租户每小时 2,400 次调用，每 1 个 Creator 许可证额外增加 1 次调用</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">每个租户每小时 1,000 次调用</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pulse 摘要</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">不适用</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">每个租户每天 1,000 次调用</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">订阅</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard：</b>每个租户最多 20 个并发作业</p><p><b>Enterprise</b>每个租户最多 25 个并发作业，每 10 个 Creator 许可证额外增加 1 个作业</p><p><b>Cloud+、Tableau+：</b>每个租户最多 50 个并发作业，每 5 个 Creator 许可证额外增加 1 个并发作业</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">每个租户 25 个并发作业</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">可视化项</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>每个站点每个用户每小时最多 600 次调用</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>每个站点每个用户最多 600 次调用</p><p>每个租户每小时 300 次调用</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">VizQL Data Service API</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">每个租户每 1 个 Creator 许可证每小时 100 次调用</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">不适用</td></tr></tbody></table>

### 常见问题解答 (FAQ)

单击下拉箭头展开该部分并查看容量管理常见问题。

#### 站点限制是否仍然存在？

是的，“容量”页面上显示的容量在租户级别进行管理。这意味着，站点限制永远无法超过租户的可用容量。“容量”页面上未显示的容量仍然是特定于站点的容量，不能重新分配到租户上的其他站点。

#### 我可以管理哪些容量？

您可以在 TCM 中管理以下容量：

- 数据提取并发
- 订阅并发
- 数据提取 API 调用
- 流程并发
- 发布 API 调用
- VizQL Data Service 调用
- 可视化项（如果使用基于容量的模型获得许可）
- Pulse 摘要（如果使用基于容量的模型获得许可）

#### 我可以在“容量”页面上执行什么操作？

- 查看租户的容量限额
- 查看分配给租户上的站点的容量
- 管理和重新分配租户上站点之间的限制
- 访问有关租户上各个站点的容量使用情况的见解和建议

#### 是否可以将容量分配给我不是站点管理员的站点？

是的，容量分配是在 Tableau Cloud Manager (TCM) 中的租户级别处理的。您必须是云管理员才能查看和分配租户上任何站点的容量，无论您是否是特定站点的站点管理员。

#### 如何确定限值？

容量限额根据您的 Tableau 版本和 Creator 许可证数量计算。从 2026 年 7 月开始，容量限额也可以根据基于容量的许可证模型计算。

#### 如果我没有足够的容量来创建新站点，会发生什么情况？

如果没有足够的容量使用您定义的默认站点限制创建新站点，则将使用 Tableau 定义的最小容量限制创建该站点。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>容量类型</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>最小容量限制</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">数据提取并发</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">数据提取 API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">订阅并发</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">发布 API&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">流程并发</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">VizQL Data Service API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">可视化项（如果使用基于容量的模型获得许可）</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pulse 摘要（如果使用基于容量的模型获得许可）</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

如果租户没有足够的最小容量，您将看到站点创建错误。有关详细信息，请参见下面的[容量管理疑难解答](#troubleshoot)部分。

#### 超出可视化项容量时会发生什么情况？

当站点超过其可视化项容量时，TCM 中将显示指标，在使用量超过警告和严重阈值时通知您。

此外，所有云管理员都将在达到特定阈值时收到电子邮件通知，告知他们自己的限制。对于每个站点，每达到一项阈值上限，您每小时最多只会收到一封相关通知邮件。

指标与电子邮件通知二者的设计初衷，都是为了让用户能够主动、清晰地掌握容量超额的具体程度。这些通知旨在帮助云管理员监控大量使用趋势，同时允许站点保持连续性和用户访问。

### 自定义站点限制

租户上的每个站点都分配有容量限制。您可以根据每个站点的容量需求重新分配或修改容量限制。

1. 以云管理员身份登录到 [Tableau Cloud Manager](https://cloudmanager.tableau.com/)。
2. 在左侧中导航窗格中，转至“容量”页面。
3. 在“容量”页面上，单击“自定义站点限制”按钮。
4. 在特定站点的容量类型下，输入新的容量限制，或者单击向上或向下箭头来调整容量限制。
    
    **注意：**您输入的值不能超过该特定容量类型的可用限制。

![TCM 的“容量”页面中的“自定义站点限制”配置页面的图像。](/tableau/current/zh-cn/online/zh-cn/Img/tcm_ccm_customize_limits.png)

### 更改默认容量限制

将为租户上创建的每个新站点分配默认容量限制。您可以修改这些限制。

**注意：**如果站点没有足够的默认容量，则使用最小容量创建新站点。如果没有最小容量，站点创建将失败并显示错误，直到云管理员通过从现有站点转移容量来提供容量。有关详细信息，请参见[添加、重命名、删除或激活站点](https://help.tableau.com/current/online/zh-cn/cloud_manager_sites.htm)。

1. 以云管理员身份登录到 [Tableau Cloud Manager](https://cloudmanager.tableau.com/)。
2. 在左侧中导航窗格中，转至“容量”页面。
3. 在“容量”页面上，单击“编辑默认站点限制”按钮。
4. 在容量类型下，输入新的容量限制。

![TCM 的“容量”页面中的“编辑默认站点限制”配置页面的图像。](/tableau/current/zh-cn/online/zh-cn/Img/tcm_ccm_default_limits.png)

## 监控容量管理

您可以使用[活动日志](https://help.tableau.com/current/online/zh-cn/activity_log_overview.htm)事件日志监视容量分配变化。例如，您可以查询以下事件类型：

- `[site_capacity_change](https://help.tableau.com/current/online/zh-cn/activity_log_tenant_schema.htm#site-capacity-change)`
- `[site_capacity_default_change](https://help.tableau.com/current/online/zh-cn/activity_log_tenant_schema.htm#site-capacity-default-change)`

## 容量管理疑难解答

使用本部分来帮助解决 TCM 中容量管理可能遇到的问题。

### 无法添加新站点

将站点添加到租户时，您会看到以下错误：

_“无法创建站点，因为没有可用容量。请编辑默认站点限制或自定义云限制，然后重试。”_

当没有足够的最小容量来创建新站点时，可能会出现此问题。租户上的每个站点都需要分配最小容量才能运行。若要解决此问题，请查看表格中的最低容量限制（由 Tableau 定义），并为新站点提供更多可用容量。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>容量类型</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>最小容量限制</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">数据提取并发</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">数据提取 API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">订阅并发</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">发布 API&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">流程并发</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">VizQL Data Service API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">可视化项（如果使用基于容量的模型获得许可）</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pulse 摘要（如果使用基于容量的模型获得许可）</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

若要腾出更多可用容量，请考虑从其他站点转移容量以腾出更多未分配容量。

1. 以云管理员身份登录到 [Tableau Cloud Manager](https://cloudmanager.tableau.com/)。
2. 在左侧中导航窗格中，转至“容量”页面。
3. 在“容量”页面上，单击“自定义站点限制”按钮。
4. 确定具有您可腾出的容量的站点和容量类型。
5. 输入一个值或选择容量类型旁边的向下箭头按钮以减少容量限制。
6. 完成后，单击“保存”。

通过自定义容量限制腾出一些容量后，再次添加新站点。有关添加站点的详细信息，请参见[添加、重命名、删除或激活站点](https://help.tableau.com/current/online/zh-cn/cloud_manager_sites.htm)。

### “减少站点限制”消息

当“容量”页面上的容量管理仪表板显示红色（错误）指示符，并且“建议”列显示“减少站点限制”消息时，站点限制总数超过了租户的限制，也称为云限制。

![](/tableau/current/zh-cn/online/zh-cn/Img/tcm_ccm_troubleshoot_reduce_site_limits_message.png)

此问题的最常见原因是 Creator 许可证数量发生变化，应立即解决以避免合规性问题。若要解决此问题，您可以按照[Tableau Cloud Manager 中管理的容量](#customize)中所述的步骤重新分配容量，从而转移超出限制的站点的容量。

![“自定义站点限制”页面的图像，显示了容量不合规的多个站点。](/tableau/current/zh-cn/online/zh-cn/Img/tcm_ccm_troubleshoot_reduce_limits.png)

**注意：**如果在自定义限制后，站点分配总额仍然超过租户的限制，系统会提示您将容量减少到其最小限制。接受最小限制后，您可以返回“自定义站点限制”页面，在可用的租户级别限制内调整站点的容量。

![“重置为最低站点限制”对话框的图像。](/tableau/current/zh-cn/online/zh-cn/Img/tcm_ccm_troubleshoot_reset_limits.png)

### 更新容量 API 错误

当您使用[更新容量](https://help.tableau.com/current/api/cloud-manager/zh-cn/reference/index.html#tag/Capacity-Methods/operation/updateCapacities) REST API 方法以编程方式重新分配限制时，如果请求尝试分配的容量超过可用容量或少于 Tableau 定义的最小限制，则可能会遇到更新失败情况。

该 API 可能会返回以下错误代码和消息：

- **207**
    - `errorCode: "POLICY_STORE_INVALID_SITE_LIMIT"`, `message: "Site limit for <siteId> <x> is below minimum <y>"`
    - `errorCode: "POLICY_STORE_SITES_LIMIT_OVERFLOW"`, `message: "Total site limits (<x>) exceeds cloud limit (<y>) for capacity: <capacity_name>"`
- **400**
    - `errorCode: "VALIDATION_ERROR"`, `message: "The following site IDs are suspended and cannot be updated: <siteId1>, <siteId2>, ...`

**若要解决 207 更新错误，请执行以下操作：**

1. 查看错误响应以确定哪些容量类型超出了限制。
2. 在进行 API 调用之前，在 TCM 的“容量”页面中验证可用租户级别限制。
3. 确保站点分配不超过租户的限制。

**若要解决 400 更新错误，请执行以下操作：**

- 确保更新活动站点的容量。不支持对处于暂停状态的站点进行容量更新。

### 电子邮件通知太多

您会收到许多“需要执行操作：可视化容量达到 150% 时超出了‘<站点名称>’的限制”电子邮件通知。

如果站点超过其可视化容量，则在使用量超过特定阈值限制时发送电子邮件通知。这些通知按站点、每个达到的阈值、每小时仅限发送一封电子邮件。如果您经常收到这些通知，请考虑在站点之间重新分配容量或购买额外的基于容量的 Viewer（查看者）块，以更好地支持您的可视化项使用。

若要重新分配容量，请参见[自定义站点限制](#custom)。若要购买基于容量的 Viewer（查看者）块，请联系您的 Tableau 客户经理（如果有）。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 514b9ff86691b21a9de62d355d2f9cba756ac96fcdee8d995a40290f7d771e0b
title: 使用 Tableau Agent 探索您的仪表板
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/dashboard-narratives.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/dashboard-narratives.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aae7dd67e867a1598efe27835073090f91734c805b6aff1bef4d4e6a0ad200ff
description: Create AI-generated dashboard narratives and insights with Tableau Agent (beta).
products:
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 使用 Tableau Agent 探索您的仪表板

仪表板中的 Tableau Agent 是一个 AI 助手，可以帮助业务用户：

- 获取仪表板相关内容的摘要
- 获取有关仪表板中的可视化项的见解
- 使用自然语言提出深入的问题

作为仪表板作者，您可以在仪表板级别打开或关闭每个功能。您还可以配置仪表板见解以包括或排除某些工作表，或仅关注某些类型的见解。

目前，仪表板中的 Tableau Agent 无法帮助您构建仪表板

## 入门指南

在开始使用仪表板中的 Tableau Agent 之前，需要进行一些设置。

### 一般要求

- 确保您的数据源和工作簿针对 AI 使用进行了优化。有关详细信息，请参见 [Tableau Agent 最佳实践](https://help.tableau.com/current/online/zh-cn/web_author_einstein_best_practice.htm)。
- 为您的站点启用仪表板中的 Tableau Agent。
    
    - **Tableau Cloud**：需要 Tableau Cloud+、Tableau+ 或 Tableau Cloud 试用站点。有关详细信息，请参见[为您的 Cloud 站点启用 Tableau 中的 AI](https://help.tableau.com/current/online/zh-cn/setup_tabAI_site_setting.htm)。
    - **Tableau Server**（版本 2026.3 及更高版本）：当前为测试版。需要您选择加入并拥有 Tableau Server+。如果使用具有 OAuth 身份验证的自定义网关，则仪表板中的 Tableau Agent 不可用。有关详细信息，请参见[在 Tableau Server 站点中启用 AI](https://help.tableau.com/current/server/zh-cn/sites_gai_server.htm)。
- 为仪表板用户授予“AI 访问”和“完整数据查询”工作簿权限。有关详细信息，请参见[“先决条件”](https://help.tableau.com/current/pro/desktop/zh-cn/dashboard_narratives_overview.htm#prerequisites)。

### 仪表板使用者要求

若要以使用仪表板的用户身份访问仪表板中的 Tableau Agent，必须满足以下条件:

- 您必须在仪表板上。“仪表板中的 Tableau Agent”功能在工作表或故事上不可用。
- 您必须登录已启用 Tableau Cloud+ 或 Tableau+ 的 Tableau Cloud 站点、Tableau Cloud 试用站点，或已启用 Tableau Server+ 的 Tableau Server 站点（版本 2026.3 或更高版本）。必须启用仪表板中的 Tableau Agent。
- 对于要在其中使用仪表板中的 Tableau Agent 的每个工作簿，您必须具有“AI 访问”和“完整数据查询”权限。在 Tableau Cloud 中，从版本 2026.3.1 开始，如果您打开仪表板但没有访问权限，则可以请求访问权限（如果您的管理员已启用）。将直接向工作簿作者发送电子邮件，以授予您访问权限。
- 仪表板必须至少包含一个可视化项，并且该可视化项不能为空。

**注意**：每个功能（仪表板概述, 仪表板见解和仪表板问答）可由仪表板作者打开或关闭。启用哪些功能确定您可以在仪表板上访问哪些内容。

## 仪表板使用者

作为仪表板使用者，您可以使用这些功能来获取有关仪表板的摘要、获得见解，并通过提出自己的问题来更深入地了解数据。

### 仪表板概述

“仪表板概述”功能可帮助您了解仪表板的相关内容。从本质上讲，此功能回答了“这个仪表板是我的分析问题所需要的吗？”的问题。

一般来说，此功能对于仪表板的新用户或想要详细了解仪表板所包含内容的高级摘要的用户更有用。每当基础数据刷新时，摘要可能会更改。

![Tableau Agent 打开并显示仪表板摘要的 Tableau 仪表板](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_overview_264.1.png)

#### 获取仪表板概述

1. 在仪表板中，单击 Tableau Agent ![Tableau Agent 图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_desktop_agent_icon.png) 图标打开 Tableau Agent 窗格，然后单击“知道了”。
2. 在该 Tableau Agent 窗格中，选择“获取仪表板概述”。从版本 2026.3.1 开始，您还可以通过在文本框中键入内容来请求概述。
    
    ![仪表板使用者的 Tableau Agent 欢迎屏幕。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboards_consumer_welcome_screen_264.1.png)
3. 若要刷新仪表板概述，请在文本框中单击“+”按钮，然后从“操作”菜单中选择“获取仪表板概述”，或者在文本框中键入内容以请求新概述。
    
    ![显示“操作”菜单的 Tableau Agent 窗格。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_actions_menu_264.1.png)

### 仪表板见解

“仪表板见解”可帮助您了解仪表板上的分析。此功能查看仪表板中的特定可视化项，并从数据中逐个可视化项提供自然语言见解。对于那些希望更深入地了解仪表板中的分析故事的人来说，仪表板见解非常有用。每当基础数据刷新时，见解可能会发生变化。

**注意**：“仪表板见解”只能访问仪表板中使用的数据（下载仪表板时可用的数据）。Tableau Agent 无法访问数据源中任何未使用的字段，并且不会在其创建的见解中包含这些字段

![已打开 Tableau Agent 的仪表板，显示见解列表。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_insights_264.1.png)

#### 获取仪表板见解

1. 如果是第一次打开 Tableau Agent 窗格，请在仪表板中单击 Tableau Agent ![Tableau Agent 图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_desktop_agent_icon.png) 图标。然后单击“知道了”。
2. 选择“获取仪表板见解”。从版本 2026.3.1 开始，您还可以通过在文本框中键入内容来请求见解。
    
    ![仪表板使用者的 Tableau Agent 欢迎屏幕。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboards_consumer_welcome_screen_264.1.png)
3. 如果您在现有仪表板上，并且已请求仪表板概述，请执行以下操作之一：
    
    - 单击“+”按钮，然后从“操作”菜单中选择“获取仪表板见解”。
    - 在文本框中键入内容以获取仪表板见解。
        
        ![显示“操作”菜单的 Tableau Agent 窗格。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_actions_menu_264.1.png)

### 仪表板问答

“仪表板问答”可让您更深入地了解仪表板上的数据以及基础数据源。通过文本框，您可以使用自然语言提出有关数据的问题。

#### 支持的问题类型

Tableau Agent 可以通过几种主要操作来支持用户请求和问题，其中包括：

- **使用维度进行切片和切块**：“显示按专科和分诊严重程度划分的急诊科入院明细。”
- **对维度或度量进行筛选**：“其中有多少次就诊是针对最终入院的 18 岁以下患者？”
- **使用日期**：“2025 年 6 月第一周的平均等待时间是多少？”
- **比较多个度量和维度**：“按地点划分，与去年相比，今年 5 月、6 月和 7 月的 CSAT 分数和等待时间相比如何？”
- **获取数据支持的假设，了解发生某事的原因**：“是什么影响了 Meadowbrook 5 月份 CSAT 分数的提高？”
- **下钻查询至详细信息**：“有多少高 CSAT 评分是在治疗犬在场的班次中获得的？”

避免询问常识或仪表板之外的因素。例如，除非数据源中有股票数据，否则 Tableau Agent 将无法准确回答“我的利润是否受到股票市场的影响？”。

![打开了 Tableau Agent 的 Tableau 仪表板，显示文本和表格结果以回答有关数据的问题。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_Q_A_264.1.png)

#### 数据值采样

为了改善响应，Tableau Agent 不仅需要了解您数据集的字段名称，还需要了解这些字段中包含的特定文本值。从版本 2026.3.1 开始，当您启动 Tableau Agent 时，它会自动对您的数据进行采样。

**采样的工作原理**

1. **自动后台扫描**：当您在仪表板会话中打开 Tableau Agent 时，Tableau Agent 开始在后台对文本字段进行采样。采样后，数据值会缓存并在后续会话中重用以优化性能，并在 24 小时后（或数据源结构更改时）自动重新扫描。
2. **状态通知**：扫描正在进行时，Tableau Agent 会显示内联指示器。完成后，此指示器会自动关闭。
3. **即时交互**：您无需等待采样完成后再提出问题。但是，如果您等到扫描完成，响应可能会有所改善。

**对哪些数据进行采样？**

- **文本维度**：每个数据源最多 50 个分类/文本维度。
- **值限制**：每个文本字段最多 100 个不同的样本值。
- **排除的字段**：将排除隐藏字段、ID/键列（例如：以 \_id 或 \_uuid 结尾的字段）、数值度量和日期。
- **安全性与行级别安全性 (RLS)**：采样严格在您的活动用户凭据下运行，确保保留 RLS。未授权的值决不会被采样或公开。

#### 筛选器

从版本 2026.3 开始，当您在文本框中提出问题时，Tableau Agent 可能会以筛选器标签的形式建议相关的仪表板筛选器，作为附加上下文。

**筛选器标签包含的内容**：

- **包含**：仪表板上具有可见控件的筛选器（包括影响或驱动可视化项筛选器的参数控件）或在仪表板工作表之间共享的筛选器。
- **已排除**：没有可见用户界面控件或跨工作表共享的可视化项本地筛选器。但是，可视化项本地筛选器仍会在后台作为上下文传递给 AI 引擎。

**注意**：Tableau Agent 在创建仪表板概述或见解时，会使用仪表板中包含的所有筛选器。

![显示文本框中的筛选器标签的 Tableau Agent 窗格。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_qa_filter_chip.png)

- 在文本框中，单击“筛选器标签”以查看包含的筛选器列表。
- 如果您的问题引用了该特定可视化项的字段，您可以覆盖仪表板上下文筛选器。
- 筛选器上下文是在您提交问题时从工作簿状态快照中捕获的，而不是实时更新。如果您在提出问题后但在获得答案之前更改了筛选器，答案将反映提交时的筛选器状态，并且标签应指明这一点。
- 如果您不想将这些筛选器作为请求的上下文包含在内，请单击“筛选器”标签上的 X。

#### 询问有关您的数据的问题

1. 如果是第一次打开 Tableau Agent 窗格，请在仪表板中单击 Tableau Agent ![Tableau Agent 图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_desktop_agent_icon.png) 图标。然后单击“知道了”。
2. 在文本框中，使用自然语言键入您的问题。
    
    **注意**：“仪表板问答”要求您同时拥有“AI 访问”和“完整数据查询”权限才能使用此功能。从版本 2026.3.1 开始，如果您的管理员已启用，您可以直接在 Tableau Agent 窗格中请求访问权限。系统将自动向您的工作簿作者发送电子邮件，以授予您访问权限。有关详细信息，请参见[权限](https://help.tableau.com/current/online/zh-cn/permissions.htm#DashboardAgent)。

Tableau Agent 将以表格格式甚至可视化项（版本 2026.3 及更高版本）的形式返回响应，您可以将鼠标悬停在其上以查看标记的工具提示。

![在响应窗口中显示可视化项的 Tableau Agent 窗格。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_qa_viz_response_264.1.png)

- 使用 Tableau Agent 窗格顶部的弹出 ![Tableau Agent 窗格弹出图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_qa_popout_icon.png) 选项（版本 2026.3 及更高版本）将窗格弹出到浮动窗口中。
    
    ![Tableau Agent 窗格显示为从窗格弹出到浮动窗口中。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_qa_popout.png)
- 如果响应时间过长，您可以单击文本框中的“停止请求”选项（版本 2026.3 及更高版本），然后重试您的问题。
    
    ![Tableau Agent 窗格，显示文本框中的“停止请求”选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_qa_stop_request.png)
- 如果响应不正确，并且您想要对响应进行故障排除，您可以复制技术详细信息以发送给您的管理员。有关详细信息，请参见[Tableau Agent 结果故障排除](#Troubleshoot-results)。

## 仪表板作者

**提示**：若要从 Tableau Agent 获得最佳结果，请确保您的数据已针对 LLM 使用进行了优化。请参见[提高仪表板问答的响应质量](#improve_response)和 [Tableau Agent 最佳做法](https://help.tableau.com/current/online/zh-cn/web_author_einstein_best_practice.htm)。

作为仪表板作者，必须在现有仪表板上使用 Tableau Agent，它无法帮助您构建仪表板。若要访问仪表板中的 Tableau Agent，请导航到工作簿制作环境中的仪表板选项卡，然后单击工具栏中的 Tableau Agent ![Tableau Agent 图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_desktop_agent_icon.png) 图标。这将打开窗格。接受免责声明以继续。

在仪表板上打开 Tableau Agent 窗格后，您有多个选项。您可以：

- 单击按钮以查看仪表板概述或见解
- 请求概述或见解（版本 2026.3.1 及更高版本），或使用文本框提出有关数据的问题
- 配置 Tableau Agent 设置

### 为使用者启用仪表板中的 Tableau Agent

若要允许您的仪表板用户访问“仪表板概述”、“仪表板见解”和“仪表板问答”功能，您必须授予他们“AI 访问”和“完整数据查询”权限。通过向用户授予这些权限，所有功能默认情况下处于启用状态，并可在仪表板上使用。

在 Tableau Cloud 中，从版本 2026.3.1 开始，如果管理员启用，用户还可以直接在 Tableau Agent 窗格中请求访问权限。如果为您的站点配置了此选项，当他们单击“请求访问权限”按钮时，会自动向仪表板作者发送电子邮件。有关详细信息，请参见[配置 Tableau 中的 AI](https://help.tableau.com/current/online/zh-cn/setup_tabAI_site_setting.htm#configure-ai-in-tableau)。

您可以按仪表板自定义 Tableau Agent 功能，根据需要打开和关闭每个功能。

1. 在仪表板中的制作模式下，单击 Tableau Agent ![Tableau Agent 图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_desktop_agent_icon.png) 图标以打开 Tableau Agent。如果这是第一次打开该窗格，请单击“知道了”。
2. 在 Tableau Agent 窗格底部，单击“配置设置”。
    
    ![Tableau Agent 窗格，显示欢迎消息，以及两个“获取仪表板概述”和“获取仪表板见解”按钮。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_welcome_screen_auth_264.1.png)
3. 对于每个功能，选择“在此仪表板上显示”旁边的切换按钮。
    
    ![从仪表板打开时的 Tableau Agent“配置设置”窗格。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_configure_settings_264.1.png)

### 提高仪表板问答的响应质量

_在 Tableau Cloud（Tableau Cloud+ 或 Tableau+） 版本 2026.2.6 及更高版本中受支持_

为了帮助 Tableau Agent 在仪表板问答期间提供更准确且针对特定组织的答案，您可以配置业务首选项以整理可供该智能体使用的数据源元数据。

业务首选项允许您提供规则、说明或默认行为，以帮助 Tableau Agent 回答有关数据源的特定业务问题（例如“当 quantity\_on\_hand 为正数时产品有库存”或“将年默认为会计年度”）。业务首选项说明了企业如何使用数据。

业务首选项适用于工作簿级别。当您将业务首选项上载到工作簿时，Tableau Agent 将参考与该工作簿关联的任何仪表板的业务首选项文档。

**注意**：从版本 2026.3.1 开始，您可以直接在工作簿中上载、查看错误并编辑工作簿级别业务首选项。

#### 业务首选项级别

从版本 2026.3 开始，仪表板中的 Tableau Agent 可以与 Tableau Knowledge 集成，以摄取全局业务首选项。Tableau Knowledge 是一种企业知识管理解决方案，通过将 Tableau Cloud 内容和业务知识连接到实时知识图谱中，帮助 AI 智能体理解您组织的数据和业务上下文。有关详细信息，请参见[关于Tableau Knowledge](https://help.tableau.com/current/online/zh-cn/tableau_knowledge_about.htm)。

**注意**：若要使仪表板中的 Tableau Agent 能够摄取 Tableau Knowledge 中定义的全局业务首选项，必须在站点设置中启用 Tableau Knowledge。Tableau Knowledge 仅在 Tableau Cloud 中可用。有关详细信息，请参见[在 Tableau Cloud 站点中启用 AI](https://help.tableau.com/current/online/zh-cn/setup_tabAI_site_setting.htm)。

业务首选项可应用于全局级别（通过 Tableau Knowledge）或工作簿级别：

**全局业务首选项** (Tableau Knowledge)：

- 直接在 Tableau Knowledge 中创建和管理，以应用于整个知识图谱。
- 如果工作簿作为节点包含在知识图谱中，并且该图谱是默认图谱，Tableau Agent 在处理和回答用户请求时会使用全局业务首选项。
    
    Tableau Agent 在查询路由和执行期间使用 Tableau Knowledge 中定义的全局首选项，但在 Tableau 中检索或查看工作簿级别业务首选项列表时，不会显示这些首选项。

**工作簿级别业务首选项**：

- 在“仪表板配置设置”中从 Tableau Agent 直接上载到特定工作簿。
- Tableau Agent 在响应该工作簿仪表板中的查询时使用这些首选项。
- 在工作簿设置中请求或管理首选项列表时，工作簿业务首选项可见且可访问。
- 当您将业务首选项上载到工作簿时，Tableau Agent 将参考与该工作簿关联的任何仪表板的业务首选项文档。
- 如果您的站点使用 Tableau Knowledge，Tableau Knowledge 会在发布工作簿时自动摄取工作簿级别的业务首选项，并在知识图谱中包含该工作簿节点时将其包含在工作簿节点中。

#### 业务首选项文件要求

**注意**：若要上载业务首选项文件，您必须获得对工作簿的 AI 访问权限，并具有对基础工作簿或已发布数据源 (PDS) 的写入/编辑权限。

在创建业务首选项文件时，请确保文件满足以下要求：

- **文件格式**：支持的文件类型为文本文件 (.txt) 和 Markdown 文件 (.md)。
    
    **注意**：Tableau Knowledge 全局文档上载还支持 .pdf、.docx 和 .csv 文件。
- **结构**：每个首选项另起一行，以 # 开头。Tableau Agent 将此行项目作为标题读取。标题之后直到下一个 # 为止的所有文本均视为该首选项的一部分，并计为一个首选项。
- **项目限制**：最多支持 50 个首选项（或最多 8,000 个字符）。
    
    **注意**：8,000 个字符的限制从第一个有效的首选项标题开始，并包括空格（排除前置内容）。如果文件超过 8,000 个字符，则按顺序加载首选项，直至达到该限制。此外，文件总大小（包括前置内容）不能超过 500K。
- **元数据标头**（可选）：您可以在文件顶部的三个连字符 (---) 之间包含 YAML front-matter 块，以描述用法。此块作为文件的一部分保存，但 Tableau Agent 会将其忽略。

为了帮助您创建业务首选项文件，您可以下载示例文件并将其用作模板，将建议内容替换为您自己的内容。

![Markdown 文件示例，展示了 Tableau Agent 在“仪表板问答”中使用的示例业务首选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_business_preferences_sample.png)

#### 创建业务首选项的提示

创建您的业务首选项文档时，请遵循以下准则：

- **保持简短**：编写简明扼要的说明，避免让智能体产生困惑。
- **包含特定业务知识**：定义特定领域规则、专有术语或自定义指标（例如，“将年默认为会计年度”）。
- **明确具体**：清晰描述独特的域逻辑。引用确切的字段名称并指定计算的应用方式，以便 Tableau Agent 无需猜测您的架构或语义模型。
- **避免冲突**：创建与 Tableau Knowledge 中定义的全局业务首选项冲突的工作簿级别业务首选项，可能会使智能体感到困惑。
- **避免歧义**：消除重复或重叠的规则。确保每个行项目各不相同，以便 Tableau Agent 能够一致地应用它们。
- **分解复杂指令**：将多步骤或复杂的逻辑拆分为单独的、带项目符号的首选项，以提高响应准确性

有关更多提示和最佳做法，请参见 [Tableau Agent 最佳做法](https://help.tableau.com/current/online/zh-cn/web_author_einstein_best_practice.htm#create-business-preferences)中的“创建业务首选项”。

#### 注意事项和限制

- 发布工作簿以将上载的业务首选项文档保存为您的配置设置的一部分。如果工作簿节点也存在于 Tableau Knowledge 中，则工作簿级别的业务首选项也会在其中更新。当您关闭草稿时，上载的文件不会保存。
- 如果您从 Tableau Desktop 向 Tableau Cloud 发布新的更新，则将移除业务首选项文件。在发布任何更新之前，请先下载业务首选项文件，然后再次上载该文件。
- 当前不支持“撤消”和“重做”。如果您上载了错误的文件，将无法使用“撤消”恢复到之前的状态。您需要取消编辑会话，然后重新打开才能上载其他文件。
- 业务首选项文档当前仅适用于仪表板问答功能。

#### 上载或管理业务首选项

1. 在仪表板中的制作模式下，单击 Tableau Agent ![Tableau Agent 图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_desktop_agent_icon.png) 图标以打开 Tableau Agent。如果这是第一次打开该窗格，请单击“知道了”。
2. 在 Tableau Agent 窗格底部，单击“配置设置”。
3. 在“仪表板问答”下，确认“在此仪表板上显示”设置已开启。
    
    ![Tableau Agent 的“配置设置”窗格，显示业务首选项的仪表板问答配置选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_business_preferences_config_264.1.png)
4. 在“配置业务首选项”下，单击“编辑”。
5. 在“工作簿业务首选项”对话框中，执行以下操作之一：
    
    - **下载示例**：单击“上载文件”旁边的下拉箭头，并选择“下载示例”以获取显示如何构建首选项文件的模板。
    - **上载文件**：选择“上载文件”，选择您的 .txt 或 .md 文件，然后单击“打开”。
    - **下载文件**：单击“上载文件”旁边的下拉箭头，然后选择“下载文件”。
    - **替换现有文件**：单击“上载文件”以替换现有文件。
    - **移除业务首选项**：单击删除图标以删除已上载的首选项文件。
        
        ![“工作簿业务首选项”对话框，显示上载的包含错误的业务首选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_business_preferences_config_errors_264.1.png)
6. 发布您的仪表板以将上载的文件保存到工作簿。

### 配置见解设置

若要修改“仪表板见解”的默认设置，请单击窗格底部的“配置设置”打开“配置”窗格。

**工作表**

“已包含的可视化项”区域列出了仪表板中的所有工作表。清除您不希望“仪表板见解”功能考虑的任何可视化项的复选框。

![Tableau Agent 的“仪表板代理配置”窗格，显示包含的可视化项部分。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_narratives_config_included_visualizations.png)

**见解类型**

Tableau Agent 支持多种见解类型。如果在 Tableau Cloud 站点中启用了 Tableau Pulse，则可使用其他见解类型。并非所有见解类型都将针对所有可视化项进行评估。例如，除非存在连续日期维度，否则时间比较将不可用。

“见解类型”区域列出了 Tableau Agent 在每个可视化项中寻找的描述性分析。如果您不希望输出中包含特定见解，请清除该见解类型的复选框。清除复选框可防止针对整个仪表板评估该见解类型。您无法为特定可视化项配置见解类型。

![Tableau Agent 的“仪表板叙述配置”窗格，显示包含的见解类型。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_narratives_config_included_insights.png)

有关每种见解类型的作用的更多详细信息，请单击用户界面中的信息图标，或参见 [适用于仪表板的 Tableau Agent](https://help.tableau.com/current/pro/desktop/zh-cn/dashboard_narratives_overview.htm) 中的“仪表板见解”。

### 测试输出

作为仪表板作者，您可以在制作环境中使用“仪表板中的 Tableau Agent”。这对于验证仪表板是否呈现了您期望的分析并具有清晰的数据故事非常有用。

如果您计划为使用者启用此功能，以确保一切正常，测试输出也很重要。

## 获得最佳结果的技巧

- 使用 [Tableau Agent 最佳做法](https://help.tableau.com/current/online/zh-cn/web_author_einstein_best_practice.htm)检查清单，以确保您的数据源、工作簿和仪表板针对 Tableau Agent 进行了优化。
- 上载业务首选项以提高仪表板问答的答案质量。
- 避免重复的字段名称。重复或过于相似的字段名称可能会使 Tableau Agent 产生困惑，从而不知道要查询哪个字段。确保字段名称唯一、明确且具有描述性。
- 避免使用过于复杂的仪表板。简单的网格设计是最好的。举例来说，如果有很多重叠的浮动对象，Tableau Agent 可能无法有效地理解您的仪表板布局。
- 为所有可视化项命名。Tableau Agent 将尽力解释它所看到的内容，但内容最好是明确的。
- 相对日期：相比相对日期术语（如“上个季度”或“今年”），Tableau Agent 处理特定日期范围更可靠。例如，在提出问题时，请使用“显示 2026 年 4 月 1 日至 2026 年 6 月 30 日的销售额”或“筛选到 2026 年第 2 季度”。
- 通过操作基础数据构建的图表可能会向 LLM 发送误导性信息。为了减少对仪表板使用者的影响，请考虑不要包括通过对数据进行特定于图表的修改而构建的图表。
    - 例如，瀑布图是使用甘特图标记类型并通过负度量值来使条形达到正确长度而构建的。LLM 接收负度量，因此会误解标记的方向。

## 成为掌舵者

与所有 AI 一样，回顾使用 Tableau Agent 时获得的结果非常重要。Tableau Agent 会尽力了解数据，但可能并不总是正确的。查看见解时，请始终检查输出的准确性。请记住，您最了解自己的数据。

如果 Tableau Agent 出错，您可以尝试再次获取见解。您还可以随时通过每个 Tableau Agent 回复中显示的“赞成”或“反对”按钮对结果提供反馈。

![Tableau Agent 显示可单击的“拇指朝上”和“拇指朝下”图标，使您能够对智能体的回复提供反馈。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_feedback_264.1.png)

### Tableau Agent 结果故障排除

有时，当 Tableau Agent 出错时，提供反馈可能还不够。如果您需要帮助调查问题所在，从版本 2026.3.1 开始，Tableau Agent 可让您轻松收集与您的管理员或 Tableau 支持人员合作对问题进行故障排除时可能需要的所有技术详细信息。

1. 在您要进行故障排除的响应底部，单击“复制详细信息”![仪表板中的 Tableau Agent 的“复制详细信息”图标，用于复制对话响应的跟踪 ID。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_copy_details_troubleshooting_icon.png) 图标以打开“复制详细信息”弹出窗口。
2. 单击“复制详细信息”。 这会复制会话的跟踪 ID。跟踪 ID 可帮助 Tableau 对问题进行故障排除。
    
    **注意**：没有反馈消息表明您已复制跟踪 Id，但当您将其粘贴到您的文档中时会显示。
    
    ![仪表板中的 Tableau Agent 的“复制详细信息”弹出窗口，可让您复制对话的跟踪 ID。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_copy_details_troubleshooting_popover.png)
3. 将跟踪 ID 粘贴到您的文档中。

## “仪表板中的 Tableau Agent”限制

仪表板中的 Tableau Agent 具有以下限制：

- **跨级别度量**：无法比较不同详细级别的度量（例如，将本地贷款金额直接与全球平均值进行比较）。
- **参数用法**：当前不支持将参数值传递到查询中。
- **会计年度格式**：不会自动检测通过标准日期属性设置的会计日期。
    - _解决方法_：使用日期偏移创建计算字段，然后隐藏原始字段或添加详细描述（例如“_收入确认的会计日历日期字段_”）。
- **名称筛选**：像“customers with the last name of \[X\]”（姓氏为 \[X\] 的客户）这样的特定查询将失败。
    - _解决方法_：使用“starting with...”（开头为...）进行查询，或将全名分为不同的“Customer First Name”（客户名字）和“Customer Last Name”（客户姓氏）字段。
- **虚拟连接**：目前，当数据源使用虚拟连接时，Tableau Agent 无法理解字段名称。相反，fieldNames 以 LUID 形式返回，导致 Tableau Agent 选择错误的字段。
- **用户筛选器**：虽然 Tableau Agent 遵从在数据源应用的用户筛选器，但如果在工作簿或视图级别应用用户筛选器，为了维护行级别安全性和治理，仪表板中的 Tableau Agent 将不会回答任何问题。
- **个性化（“我的数据”）**：Tableau Agent 没有当前用户身份的概念。询问“我的销售额是多少？”将失败。
    
    - _解决方法_：明确说明用户（例如，“销售人员 = John Doe 的销售额是多少？”）。
- **业务首选项**：Tableau Desktop 的“配置设置”窗格不支持“业务首选项”。如果您使用 Desktop 发布工作簿，并且 Tableau Cloud 上的现有已发布工作簿具有业务首选项，则从 Desktop 新发布的版本将覆盖并移除现有业务首选项。
    
    - _解决方法_：使用 Web 编辑，或者在发布到 Tableau Cloud 之前下载业务首选项，然后再次上载。
- **Tableau Desktop**：连接到 Tableau Server 时，仪表板中的 Tableau Agent 不可用。连接到具有 Tableau Cloud+、Tableau+ 的 Tableau Cloud 站点，或启用了仪表板中的 Tableau Agent 的 Tableau Cloud 试用站点时，您可以配置仪表板中的 Tableau Agent 设置。不支持仪表板中的 Tableau Agent 用于获取概述、见解或使用仪表板问答提出问题的功能。
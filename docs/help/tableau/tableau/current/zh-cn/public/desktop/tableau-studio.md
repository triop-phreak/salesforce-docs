---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 505ead3e2ce6893ecc38fb41ca7dda282105a25a4cd40d0a78e6d39497cbfd48
title: Tableau Studio 入门
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/tableau-studio.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/tableau-studio.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47ce72a833e127277ef9576a2cb5159ab972f6e89ee5ae44ba72f787c3126528
description: Tableau Studio 将 Tableau Agent 的强大功能带入您熟悉和喜爱的 Tableau Desktop 体验中。本指南旨在简化您的制作体验，介绍了整个平台的关键功能：浏览重新设计的开始页面、无缝连接到您的数据源，以及借助 Tableau Agent 获取 AI 协助。您还将了解如何使用“画布模式”优化可视化工作区，以及如何通过自定义工作区扩展程序和程序包来扩展功能。
---
[跳转到主要内容](#main-content)

# Tableau Studio 入门

Tableau Studio 将 Tableau Agent 的强大功能带入您熟悉和喜爱的 Tableau Desktop 体验中。本指南旨在简化您的制作体验，介绍了整个平台的关键功能：浏览重新设计的开始页面、无缝连接到您的数据源，以及借助 Tableau Agent 获取 AI 协助。您还将了解如何使用“画布模式”优化可视化工作区，以及如何通过自定义工作区扩展程序和程序包来扩展功能。

## 一般要求

请确保您完成以下要求：

1. 下载并安装 Tableau Desktop 版本 2026.3.1，并确保您的产品密钥已为 Tableau Studio 预置。
2. 验证您是否具有 Creator 或更高站点权限。
3. 为您的站点启用 Tableau Agent。
4. 登录到具有合格许可证的 Tableau 站点：
    
    - **Tableau Cloud**：需要 Tableau Cloud+、Tableau+ 或 Tableau Cloud 新站点试用。有关详细信息，请参见[为您的 Cloud 站点启用 Tableau 中的 AI](https://help.tableau.com/current/online/zh-cn/setup_tabAI_site_setting.htm)。
    - **Tableau Server**（版本 2026.3 及更高版本）：需要 Tableau Server+。如果使用具有 OAuth 身份验证的自定义网关，则仪表板中的 Tableau Agent 不可用。有关详细信息，请参见[在 Tableau Server 站点中启用 AI](https://help.tableau.com/current/server/zh-cn/sites_gai_server.htm)。

**注意**：如果您没有 Tableau+、Tableau Cloud+ 或 Tableau Server+，您可以使用 Tableau Cloud 新站点试用来探索 Tableau Studio。试用会创建一个独立于任何现有站点的新 Tableau Cloud 站点。首先，[注册试用](https://www.tableau.com/zh-cn/products/trial)。然后以站点管理员身份登录到试用站点并启用 Tableau Agent。有关详细信息，请参见[使用 Tableau Cloud 新站点试用版启用 Tableau 中的 AI](https://help.tableau.com/current/public/desktop/zh-cn/%3Chttps://help.tableau.com/current/online/zh-cn/setup_tabAI_site_setting.htm#turn-on-ai-in-tableau-with-a-tableau-cloud-new-site- Trial>)。  
如果您是 Tableau+、Tableau Cloud+ 或 Tableau Server+ 用户，则无需试用。下载最新版本的 Tableau Desktop 并使用您的凭据登录。站点管理员必须为所有用户启用 Tableau Agent 站点设置。

## 开始页面

打开 Tableau Studio 时，您首先看到的是新的开始页面。这是一种焕然一新、经过视觉更新的设计，可简化入门流程，并围绕 Tableau Agent 字段构建。

开始页面反映了 Tableau 的“聊天优先”制作方式。其目标是提供全新的制作体验，不遗漏任何功能，并让有经验的用户直接进入他们已经熟悉的完整 Tableau 界面。

在此处，您可以通过 Tableau Agent 使用自然语言处理您的数据。智能体利用您连接的数据源，直接在 Tableau Studio 中提出建议、构建并应用更改。

### 连接到数据

当您在 Tableau Studio 中选择“连接”时，新的“连接”菜单采用焕然一新的精简设计，可简化数据获取过程。您无需面对冗长的文件类型和服务器列表，而是可以从四个明确的选项中进行选择：“已发布数据源”、“文件”、“连接器”和“已保存数据源”。每个选项都包含一个图标和一个简短描述，以便您在选择之前了解其作用。

“连接”菜单体现了与新体验的其他部分相同的目标：一种全新的起步方式，不遗漏任何功能。您以前在“连接”窗格中找到的文件类型和数据库仍然可用。您现在可以通过“文件和连接器”访问它们，并在其中搜索完整的来源列表。

从那里，您可以连接到服务器上发布的数据，打开计算机上的文件，连接到服务器或云数据库，或者重新连接到您保存的数据源。在您连接后，Tableau Agent 可以立即使用您的数据源。

## Tableau Agent

Tableau Agent 是内置于 Tableau Studio 的 AI 驱动制作助手，可让您通过自然对话创建和完善可视化项。您无需从头开始手动配置图表、计算字段和工作表，只需描述您的需求 — Tableau Agent 会处理其余工作，利用您连接的数据源直接在 Tableau Studio 中提供建议、构建并应用更改。

### 使用 Studio 技能

Tableau Studio 技能是精选功能和可重用分析工作流，可扩展 Tableau Agent 的功能，同时保留核心制作控件，包括主工作区、聊天界面和斜杠命令。它们为专门的任务（例如审核数据质量、对计算进行故障排除或审查工作簿）提供分步指导，无需您手动打开或运行它们。

Tableau 技能与通用的智能体辅助功能类似，但在以下方面有所不同：

- **执行可靠性：**通用辅助功能分步操作依赖广泛的模型知识和开放式表述，而已安装的技能则遵循经过测试、专为特定任务量身定制的分步工作流。
- **触发机制**：常规提示词需要描述性解释，而技能则通过简短的触发短语或斜杠命令自动激活。
- **源范围**：内置技能随 Tableau Studio 一起预装，而自定义技能可以创建或从 Tableau Exchange 下载，以适应专门的工作流。

有关技能的详细信息，请参见[添加 Tableau Studio 技能](https://help.tableau.com/current/pro/desktop/zh-cn/tableau-studio-agent-skills.htm)。

### 氛围编码扩展程序

借助氛围编码，构建 Tableau 扩展程序不再需要开发人员的专业知识。您只需用简单的语言描述您的需求，即可轻松构建扩展程序。

Tableau Agent 管理扩展程序的搭建、读取、修补、验证和发布，甚至可以发布到个人空间。自动选择适当的端和托管模式，其制作功能支持可视化项、仪表板和工作区扩展程序。

## 画布模式

画布模式可扩展您的可视化工作区，同时保留核心制作控件，包括主工具栏（撤消/重做、演示、焦点、智能显示和 Tableau Agent 控件）、数据源选项卡以及底部状态栏。它会隐藏数据选项卡、行和列功能区，以及标记、筛选器和页面卡。

画布模式与演示模式类似，但在以下方面有所不同：

- **状态持久性：**演示模式设置保存在 .twb 文件中，并在重新打开时恢复。画布模式状态不会保存，因此在重新打开工作簿时会重置。
- 主工具栏可见性：主工具栏在画布模式下保持可见，而演示模式则会将其隐藏。

- **数据源选项卡和状态栏：**画布模式使两者保持可访问，而演示模式则会将其隐藏。

## 工作区扩展程序

工作区扩展程序是一种在工作区级别运行的 Tableau 扩展程序，因此不与单个工作簿绑定。他们将自定义侧边窗格应用程序添加到 Tableau Studio。它们从“我的 Tableau 存储库”目录本地加载。

1. 若要添加工作区扩展程序，请下载该扩展程序的 .trex 文件并将其放入您的 Tableau 存储库中。
2. 在 Tableau Studio 中，选择“扩展程序”，然后选择“添加工作区扩展程序”。
3. 在出现的对话框中，导航到您的 Tableau 存储库并选择您想要加载的扩展程序。

注意：工作区扩展程序无法打包在 .twbx 中。如果某项随导入的包一起到达，请使用“导入包”。

有关工作区扩展程序的详细信息，请参见[使用工作区扩展程序](https://help.tableau.com/current/pro/desktop/zh-cn/tableau-studio-workspace-extensions.htm)。

## 包

包允许您将 Web 内容与扩展程序（例如工作区、可视化和仪表板扩展程序）一起直接打包在 .twbx 文件中，以简化共享。

若要自定义包，您可以使用 Tableau Agent 编辑它们，或解包源文件以在 IDE 中进行修改。

访问和分发通过权限进行管理：标准工作簿权限控制使用情况，发布需要发布权限，站点管理员控制总体可用性、弹出窗口行为和下载源。

管理员可以通过导航到“设置”并选择“包”，在站点上启用包。

## 此部分中的其他文章
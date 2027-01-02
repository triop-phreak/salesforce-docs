---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 69679f4dad819f6160751fd8e0bfcc4f1537519b81a358ed9122184a63a49f51
title: 使用适用于 Tableau Studio 的 Tableau Agent
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/tableau-studio-agent.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/tableau-studio-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e65f269d63ff21844ee2cee08178630c974e67b18db63ad6bdfdd37b1071ac7c
description: Tableau Agent 是内置于 Tableau Studio 的 AI 驱动制作助手，可让您通过自然对话创建和完善可视化项。您无需从头开始手动配置图表、计算字段和工作表，只需描述您的需求 — Tableau Agent 会处理其余工作，利用您连接的数据源直接在 Tableau Studio 中提供建议、构建并应用更改。
---
[跳转到主要内容](#main-content)

# 使用适用于 Tableau Studio 的 Tableau Agent

Tableau Agent 是内置于 Tableau Studio 的 AI 驱动制作助手，可让您通过自然对话创建和完善可视化项。您无需从头开始手动配置图表、计算字段和工作表，只需描述您的需求 — Tableau Agent 会处理其余工作，利用您连接的数据源直接在 Tableau Studio 中提供建议、构建并应用更改。

## 一般要求

请确保您完成以下要求：

1. 下载并安装 Tableau Desktop 版本 2026.3.1，并确保您的产品密钥已为 Tableau Studio 预置。
2. 验证您是否具有 Creator 或更高站点权限。
3. 为您的站点启用 Tableau Agent。
4. 登录到具有合格许可证的 Tableau 站点：
    
    **Tableau Cloud**：需要 Tableau Cloud+、Tableau+ 或 Tableau Cloud 试用站点。有关详细信息，请参见[为您的 Cloud 站点启用 Tableau 中的 AI](https://help.tableau.com/current/online/zh-cn/setup_tabAI_site_setting.htm)。
    
    **Tableau Server**（版本 2026.3 及更高版本）：需要 Tableau Server+。如果使用具有 OAuth 身份验证的自定义网关，则仪表板中的 Tableau Agent 不可用。有关详细信息，请参见[在 Tableau Server 站点中启用 AI](https://help.tableau.com/current/server/zh-cn/sites_gai_server.htm)。

**注意**：如果您没有 Tableau+、Tableau Cloud+ 或 Tableau Server+，您可以使用 Tableau Cloud 新站点试用来探索 Tableau Studio。试用会创建一个独立于任何现有站点的新 Tableau Cloud 站点。首先，[注册试用](https://www.tableau.com/zh-cn/products/trial)。然后以站点管理员身份登录到试用站点并启用 Tableau Agent。有关详细信息，请参见[使用 Tableau Cloud 新站点试用版启用 Tableau 中的 AI](https://help.tableau.com/current/public/desktop/zh-cn/%3Chttps://help.tableau.com/current/online/zh-cn/setup_tabAI_site_setting.htm#turn-on-ai-in-tableau-with-a-tableau-cloud-new-site- Trial>)。  
  
如果您是 Tableau+、Tableau Cloud+ 或 Tableau Server+ 用户，则无需试用。下载最新版本的 Tableau Desktop 并使用您的凭据登录。站点管理员必须为所有用户启用 Tableau Agent 站点设置。

## 设置 Tableau Agent

首次启动 Tableau Agent 时，您需要接受 Anthropic EULA 并选择一个项目目录来存储您的项目文件。

### 调用 Tableau Agent

您可以通过两种方式打开智能体：

- “扩展程序”菜单：展开“扩展程序”菜单并选择 Tableau Agent。
- Tableau Agent 图标：在 Tableau Studio 中选择工具栏右侧的“智能体”图标。

### 接受 Anthropic EULA

在使用 Tableau Studio 中的 Tableau Agent 之前，请在收到提示时接受 Anthropic EULA。

1. 启动 Tableau Studio。
2. 调用 Tableau Agent。
3. 查看并接受 Anthropic EULA 以继续。
4. 如果您的组织集中管理策略，请确认是否需要额外的管理员批准。

### Tableau Agent 如何保护您的数据安全

Tableau Agent 根据您连接到的 Tableau 站点是位于 Tableau Cloud 还是 Tableau Server 上来保护您的数据和交互：

- **Tableau Cloud：**Tableau Agent 由 Einstein 信任层提供支持。当您与智能体交互时，LLM 不会存储您的数据和对话，并且绝不会使用客户数据来训练全局模型。
- **Tableau Server**：Tableau Agent 直接连接到您组织指定的 LLM 提供商。由于这些请求绕过 Einstein 信任层，因此 PII 保护、数据保留和安全性严格受您的组织与 LLM 提供商签订的企业协议管辖。

如果您使用默认 Tableau Agent 设置而未连接自定义 Salesforce 组织，您将自动连接到共享的安全 Salesforce 组织。此默认配置预先启用了 Einstein 信任层和生成式 Ai，确保立即提供开箱即用的数据保护。

如果您连接到已配置的 Salesforce 组织，则在将提示词发送到 LLM 之前，Einstein 信任层会使用基于模式的数据脱敏来保护个人身份信息 (PII)。

Einstein 信任层是一个安全的 AI 架构，内置于 Salesforce 平台。它是一套协议、安全技术以及数据和隐私控制，用于在您探索生成式 AI 解决方案时确保您的公司安全。

作为额外的安全层，Einstein 信任层确保 LLM 在处理后立即忘记提示词和答复。

若要了解更多信息，请参见 [Tableau 中的 AI 和信任](https://help.tableau.com/current/tableau/zh-cn/tableau_gai_einstein_trust.htm)。

## 使用 Tableau Agent 帮助可视化您的数据

借助内置图表模板、Tableau 技能以及与 Tableau 制作端的紧密集成，Tableau Agent 旨在加速您从原始数据到有意义见解的过程。

打开 Tableau Agent 窗口后，使用自然语言创建可视化项、对计算进行故障排除，或集思广益找出讲述您的故事的最佳方式。

请求您需要的图表，例如条形图、折线图、瀑布图或盒须图。智能体会选择匹配的模板（您将在聊天中看到“匹配模板”），并将其重新绑定到您的数据源和字段。没有可供浏览的模板库，因为只有智能体才能使用模板。Studio 还可以将您的 Bookmarks 文件夹中的书签（.tbm 文件）用作模板。

Tableau 技能是针对特定类型任务编写的指令。在技能库中查找它们。智能体会在合适时使用技能，或者您可以通过 /skill-name 自行调用技能。

### 访问您的聊天记录

使用聊天历史记录继续之前的工作，而无需在每次新会话中从头开始。

1. 打开智能体窗口右上角的“聊天记录”。
2. 按主题搜索过去的聊天记录。
3. 如果您想要干净的上下文，请开始新聊天。
4. 为避免重复工作，请在适当时重用过去的输出和资产。

Tableau Agent 可以跨聊天记住详细信息，例如您的偏好以及与您的工作相关的上下文，并使用这些记忆来定制其回复。无法在 Tableau Agent 窗口中查看或管理记忆。智能体会将它们写入您的“我的 Tableau 存储库”中的一个文件夹： My Tableau Repository/Tableau Agent/.memories。

### 使用智能体模式

Tableau Studio 支持不同的工作方式，具体取决于任务复杂度和速度。

#### 计划模式

使用计划模式执行时间较长、需要大量推理或需要大量 token 的任务。

- 最适合多步骤分析和模糊度较高的请求。
- 鼓励智能体在执行操作前进行深思熟虑的推理。
- 在您预计需要进行迭代规划和细化时很有用。

#### 自动运行模式

使用自动运行模式

- 智能体在执行常规流程时中断更少。
- 当您需要更快的端到端执行时，这是理想选择。
- 最好与受信任的项目设置和清晰的提示词配合使用。

### 使用技能

Tableau Studio 技能是可重用的工作流和精选功能，旨在协助 Tableau Agent 在 Tableau Studio 中完成专门任务。无需手动完成重复或复杂的流程（例如审核数据质量、对损坏的计算进行故障排除、审查工作簿或清除重复的工作表），您可以使用简单的语言描述您的目标。然后，Tableau Agent 会自动识别并直接在您的制作工作流中应用正确的技能。

技能有两个主要类别：内置技能和自定义技能。

#### 内置技能

Tableau Studio 安装了许多 Tableau 创建的技能，以帮助您入门。我们会经常添加更多内置技能。

#### 自定义技能

若要将 Tableau Agent 的功能扩展至其默认能力之外，您可以构建自己的技能，也可以在 Tableau Exchange 上查找适合您特定工作的预构建技能。

### 编辑先前的消息

编辑先前的消息，以返回聊天中较早的时间点并探索不同的方向。当提示路径偏离轨道或您想要比较备选方向时，请使用该功能。

编辑消息只会更改对话。它不会撤消智能体对您的工作簿所做的更改，因此其创建的任何工作表、计算或设置的格式都将保持不变。若要恢复工作簿更改，请使用 Tableau 中的“撤消”。

1. 在 Tableau Agent 窗口中，将光标悬停在您想要更改的消息上。
2. 选择“编辑”图标（铅笔）。
3. 更新消息，然后选择“发送”。若要放弃您的更改，请选择“取消”。

**注意**：您无法编辑聊天中的第一条消息。如果您需要回溯那么远，请改为开始新聊天。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 83a99e7ba92421e04ccccef0e691864770db0cc56565e741870739795060dbfa
title: 添加 Tableau Studio 技能
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/tableau-studio-skills.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/tableau-studio-skills.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f2cb99432a23292010f09fd7b195a01b6cf496501e1a5287e6a496594324472
description: Tableau Studio 技能是精选功能和可重用分析工作流，使 Tableau Agent 能够在 Tableau Studio 中完成专门任务。
---
[跳转到主要内容](#main-content)

# 添加 Tableau Studio 技能

Tableau Studio 技能是精选功能和可重用分析工作流，使 Tableau Agent 能够在 Tableau Studio 中完成专门任务。

每项技能都能让 Tableau Agent 更有效地执行特定任务 — 无论是审查工作簿、对损坏的计算进行故障排除、审核数据质量，还是清理重复的工作表。您只需以简单的语言描述您的目标，Tableau Agent 就会自动检测并直接在您的制作工作流中调用相应的技能。

Tableau Studio 预装了一些内置技能。您可以在 Tableau Exchange 上查找并安装更多技能，或创建自己的自定义技能。

## 技能的工作方式

每个技能都有一个简短的触发短语列表。当您向 Tableau Agent 询问与这些短语之一匹配的内容时，智能体会自动选择匹配的技能。您无需自行打开或运行技能。此外，每个技能都有自己的斜杠命令，可供直接访问。

如果没有技能，智能体将使用通用知识回答您的请求。安装了正确的技能后，智能体会遵循针对该任务经过测试的分步工作流，检查其工作，并清楚地告诉您它可以做什么以及不能做什么。

## 有哪些类型的技能可用？

技能分为七个类别，以便您找到最适合该工作的技能：

| 类别 | 它们可以提供哪些帮助 |
| --- | --- |
| 分析支持 | 更广泛的分析任务：熟悉继承的工作簿、构建假设分析、编写演讲人讲解，以及向非技术利益相关者解释仪表板。 |
| 构建和设计 | 规划或评估仪表板：布局、颜色、工具提示、注释、可视化项评审和手机布局。 |
| 计算 | 读取、编写、重构、转换（例如从 SQL 或 DAX 转换）、记录、解释、调试和优化计算字段。 |
| 内容质量 | 健康检查：拼写、本地化就绪情况、图表类型适配度、格式一致性、说明和工具提示重写。 |
| 数据和模型 | 数据源、联接、关系、架构、数据提取和地理角色。 |
| 发布和部署 | 准备交付工作簿：预检、发布就绪性、性能、清理和重复工作表检测。 |
| Meta（仅限 Tableau 管理员） | 关于 Studio 本身的技能：入门、学习 Tableau 基础知识、提示技巧，以及创建或评估您自己的技能。 |

## 在何处查找技能

技能分为两种主要类型：内置技能和自定义技能。

### 内置技能

Tableau Studio 安装了许多 Tableau 创建的技能，以帮助您入门。我们会经常添加更多内置技能。

1. 若要查看内置技能列表，请导航到 Tableau Agent。
2. 在聊天框中，选择斜杠命令以查看已内置的技能以及对其功能的简要描述。
3. 滚动技能列表或在搜索框中键入查询以查找特定技能。

### 自定义技能

若要将 Tableau Agent 的功能扩展至其默认能力之外，您可以构建自己的技能，也可以在 Tableau Exchange 上查找适合您特定工作的预构建技能。

在 Tableau Exchange 上，您可以：

- 按关键字搜索
- 按类别浏览
- 按标记筛选

为什么不全部安装？在智能体决定如何响应时，每个已安装的技能都会争夺其注意力。仅安装您需要的技能可以让智能体保持专注，并更有可能触发正确的技能。

### 如何访问和使用技能

#### 使用内置技能

在 Studio 智能体中使用自然语言输入请求，说明您想要做什么。例如：

“我是新用户”或“我从哪里开始？”可启动 Onboarding Concierge。“教我 Tableau”或“什么是标记卡？”会启动 Studio Primer。“为什么智能体没有这样做？”或“我应该使用哪项技能来完成…？”会启动 Prompt Coach。

#### 从 Tableau Exchange 安装技能

1. 在 Tableau Agent 聊天框中，转到右上角工具栏中的“更多操作”，然后选择“技能”。
2. 选择“+ 添加技能”
    
    “Skills Exchange”对话框在新窗口中打开。
    
    \[插入截图\]
3. 搜索您需要的内容，或按类别浏览。
4. 选择技能以了解有关其功能和示例触发短语的更多信息。
5. 选择“下载”。

技能将下载到您的 Tableau Agent 实例，并显示在“技能”列表底部，可供使用。

#### 创建自定义技能

1. 向 Tableau Agent 发送提示，要求其“创建技能”或选择 /skill-creator。
2. 请按照技能创建者提供的分步说明进行操作。
3. 完成后，请 Tableau Agent 使用 Skill Grader 技能 (/skill-grader-studio) 对其进行审查。

### 运行技能

安装技能后，可以使用以下两种方法启动技能：

- **描述您的需求**。例如，“检查此数据源上的数据质量。”Tableau Agent 将您的请求与正确的技能相匹配。
- **使用斜杠命令**。某些技能还会响应斜杠命令，例如 /datareview。\[待定：确认哪些技能支持斜杠命令，以及用户可以在哪里查看该列表\]

## 获取合适技能的技巧

- 具体说明任务：“发布前审阅此工作簿”比“检查此项”效果更好。
- 在您提问之前打开您要处理的工作簿，以便 Tableau Agent 可以读取它。
- 如果运行了错误的技能，或者未运行任何技能，请向 Prompt Coach 提问：“帮我组织措辞。”它将为您提供一行可粘贴的内容，其中使用了该技能的确切触发器。
- 技能会在无法完成某项任务的一部分时告知您，并说明它们采取了什么替代操作。阅读每个回复末尾的摘要。

### 另请参见

Tableau Studio 开发人员指南 \[待定：链接\]

Tableau Exchange 上的技能 \[待定：链接\]
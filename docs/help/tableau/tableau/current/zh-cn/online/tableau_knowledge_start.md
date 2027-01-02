---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e0d028ccdac6846a9602eb5174a54caf969d5ccb13013c6d48b286cb67fa62a
title: Tableau Knowledge 入门
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/tableau_knowledge_start.md
canonical_url: https://help.tableau.com/current/online/zh-cn/tableau_knowledge_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7d177bb78671a2436d9805a856d267f1986ce60ff161ef500d42a4a3b5d2bba5
description: Introduces AI in Tableau features in Tableau Cloud for admins, analysts, and business users with trust layer security.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# Tableau Knowledge 入门

使用本指南快速上手 Tableau Knowledge。本指南中介绍的流程将引导您完成初始设置步骤，并说明如何创建您的第一个知识图谱。

**注意：**Tableau Knowledge 目前仅提供英文版本。

## 许可和角色

Tableau Knowledge 可在 Tableau Cloud+ 和 Tableau+ 上使用。

您的 Tableau Cloud 站点角色确定您可以执行的操作：

| 任务 | 所需的 Tableau Cloud 站点角色 |
| --- | --- |
| 创建、更改或删除知识图谱 | Tableau Cloud 站点管理员 Creator、Tableau Cloud 站点管理员 Explorer 和 Tableau Cloud Creator |
| 以用户身份或通过智能体查询知识图谱 | Tableau Cloud Explorer 或 Tableau Cloud Viewer（查看者） |

**注意：**如果用户没有指定资产的查看权限，则该资产不会出现在其知识图谱中。

## 启用 Tableau Knowledge

Tableau Cloud 包含 Tableau Knowledge 功能，但 Tableau Cloud 会将其隐藏，直到您将其启用。

启用 Tableau Knowledge：

1. 如果您没有 Salesforce 组织，请立即创建一个。有关设置 Salesforce 组织的信息，请参见[在您的 Tableau Cloud 站点中启用 AI](https://help.tableau.com/current/online/zh-cn/setup_tabAI_site_setting.htm)。
2. 在 Tableau Cloud 中，单击“设置”。
3. 找到“按功能划分的 AI 设置”部分。
4. 找到显示 Tableau Knowledge 的行。
5. 在“操作”列 (…) 中，单击省略号并将 Tableau Knowledge 设为“开”。
6. 在“设置”页面顶部，保存您的设置。
7. Tableau Knowledge 选项卡将显示在左侧导航窗格中。

## 打开 Tableau Knowledge 主页

若要打开 Tableau Knowledge 主页，请在左侧导航窗格中单击“Tableau Knowledge”。如果不存在，请参见[启用 Tableau Knowledge](#turn-on)。Tableau Knowledge 在新窗口中打开。若要返回 Tableau Cloud，请单击页面底部的“返回 Tableau Cloud”按钮。

## 探索 Tableau Knowledge 主页

打开 Tableau Knowledge 主页时，您会看到图谱运行状况的概述。指标_仅_与所选知识图谱相关。如果您尚未创建或激活图谱，则仪表板不会显示任何数据。

此仪表板包含几个部分：

1. **知识图谱选择器** — 选择器最多显示 5 个知识图谱。默认知识图谱排在第一位。选择图谱会更改页面的其余部分，使其与所选图谱相关。只有一个知识图谱可以作为默认知识图谱。有关详细信息，请参见[默认知识图谱](https://help.tableau.com/current/online/zh-cn/tableau_knowledge_about.htm#default-graph)。
    
    **注意：**只有您拥有查看权限的节点才会出现在知识图谱中。
2. **指标** — 在指标部分，您可以找到以下数据点：
    
    - **上下文覆盖率** — 拥有供 AI 智能体解释并回答相关问题所需最低业务上下文的实体百分比。
    - **节点总数** — 图谱中包含的节点总数。
    - **关系** — 图谱中跨所有节点包含的总边数。
    - **问题** — 针对知识图谱提出的问题数量。使用 Tableau Agent for Knowledge 获取建议，或使用“聊天”菜单修复这些问题并尽可能降低此数字。有关详细信息，请参见[Tableau Agent for Knowledge](https://help.tableau.com/current/online/zh-cn/tableau_knowledge_about.htm#assistant)。
3. **运行状况评分** — 表示您的知识图谱健康程度的百分比。此数字越大越好。系统通过对“质量记分卡”部分中每个项目的完成率求平均值来计算此百分比。
4. **质量记分卡** — 提供运行状况评分的细分。这些指标构成运行状况评分：
    
    - **认证** — 已发布数据源需要经过审查和认证，因此值得信赖。此图谱指示经认证的来源的百分比。
    - **所有权** — 每种实体类型都需要所有者。该图谱表示自有资产的百分比。
    - **描述** — 当实体具有描述时，智能体便能了解其用途。此图谱表示具有描述的节点百分比。
    - **已连接节点** — 孤立节点会使智能体感到困惑，而已连接节点有助于智能体理解节点之间的关系。该图谱表示已连接节点的百分比。
5. **推荐操作** — Tableau Agent for Knowledge 提出的 AI 生成建议列表，用于提升您的知识图谱性能。单击任一按钮可查看需要您注意的问题。

## 创建您的第一个知识图谱

1. 在 Tableau Knowledge 主页中，单击“管理图谱”。
2. 在“知识图谱”页面顶部，单击“+ 创建图谱”。
3. 您的第一个步骤是选择要包含在图谱中的工作簿。若要包括工作簿，请单击“工作簿”选项卡。可用工作簿会显示在小部件中。您也可以在小部件中搜索或筛选结果。若要选择工作簿，请单击复选框。
4. 接下来的步骤是选择要包含在图谱中的已发布数据源。若要包含来源，请单击“已发布数据源”选项卡。可用的已发布数据源会显示在小部件中。您也可以在小部件中搜索或筛选结果。若要选择来源，请单击复选框。
5. 您完成选择后，单击“继续”。
6. 在“图谱名称”字段中，为图谱指定唯一名称。
7. 添加可选描述。
8. 单击页面底部的“创建图谱”。
9. 刷新“知识图谱”页面。您的新知识图谱随即显示。等待其准备就绪。准备就绪后，继续执行下一步：[将知识图谱设置为默认](#set-as-default)。

## 将知识图谱设置为默认

由于您只创建了一个图谱，请将该图谱设为您的默认知识图谱。有关详细信息，请参见[默认知识图谱](https://help.tableau.com/current/online/zh-cn/tableau_knowledge_about.htm#default-graph)。

如果未设置默认知识图谱，您将看到错误消息。若要将其移除，请将知识图谱设置为默认。

将知识图谱设置为默认：

1. 在 Tableau Knowledge 主页中，单击“管理图谱”。
2. 该页面显示一个包含您创建的知识图谱的图块。
3. 在该图块上，单击“更多”菜单（3 个垂直点）。
4. 选择“设为默认值”。
5. 确认在“管理图谱”页面中，知识图谱图块显示“默认”图标。

## 在您的知识图谱中导航

通过图谱视图和资源管理器视图，您可以导航知识图谱，还可以搜索特定节点，或者下钻到图谱中探索各个节点。

**处于图谱视图中时**

搜索节点：

在搜索栏中输入节点的名称。在您键入时，搜索结果将会出现。单击其中一个即可直接跳转到该节点。

若要放大：

在导航栏中，单击“+”图标。

若要缩小：

在导航栏中，单击 - 图标。

若要下钻查询：

双击节点。

**处于资源管理器视图中时**

若要探索图谱：

该图谱表示为垂直树，每个节点均已折叠。若要向下钻取，请展开相关节点。

搜索节点：

在搜索栏中输入节点的名称。在您键入时，搜索结果将会出现。单击其中一个即可直接跳转到该节点。

## 添加全局业务首选项

全局业务首选项适用于整个知识图谱。添加全局业务首选项使智能体能够：

- 了解数据在整个组织中的使用方式
- 澄清特定术语
- 统一并解释公司的运作原则

您可以通过创建单个自然语言指令来构建业务首选项，也可以上载包含业务首选项的文件。对于文件中的每个首选项，Tableau Knowledge 都会生成一个业务首选项。

如果您使用文件，请遵循以下准则：

- 用空行分隔每个业务首选项 — 每段一个首选项。
- 以任一支持的格式保存文件：PDF、DOCX、TXT、MD 或 CSV。

添加全局业务首选项：

1. 在 Tableau Knowledge 中，单击左侧导航菜单中的“管理图谱”。
2. 单击“添加 +”按钮。
3. 选择“添加业务首选项”。
4. 选择您希望如何继续。您可以选择“添加首选项”以添加单个指令，也可以选择“上载文件”以上载首选项文件。
5. 如果您选择“添加首选项”，请按如下方式填写字段：
    
    1. 标题 - 您可以为业务首选项指定标题以便于识别。
    2. 范围 - 此字段无法更改。应显示“所有实体（全局）”
    3. 首选项 - 为智能体添加说明。例如，“在询问收入时，请始终对 TOTAL\_AMOUNT 求和。”
    
    保存您的首选项。
6. 如果您选择了“上载文档”：
    
    1. 将文件拖放到上载窗口中，或使用“浏览”按钮找到您的文件。
    2. 按如下方式填写字段：
        
        1. 标题 - 您可以为业务首选项指定标题，以便于识别。
        2. 范围 - 请勿更改，应显示为“所有实体（全局）”
    
    保存您的首选项。

## 将您的知识图谱连接到 Tableau 模型上下文协议 (MCP)

将您的知识图谱连接到 Tableau MCP 服务器，使 Tableau Agent 和其他智能体能够查询您的知识图谱。若要开始使用 Tableau MCP 服务器，请阅读[入门](https://tableau.github.io/tableau-mcp/docs/getting-started)指南。

## 了解更多信息

当您在主页上时，单击“开始导览”按钮，该按钮将打开所有菜单元素的屏幕导览，并为 Tableau Knowledge 页面提供上下文帮助。

## 另请参见

- [关于 Tableau Knowledge](https://help.tableau.com/current/online/zh-cn/tableau_knowledge_about.htm)
- [Tableau Cloud 帮助](https://help.tableau.com/current/online/zh-cn/tableau-online-home.htm)
- [Tableau Cloud：Tableau MCP 服务器](https://tableau.github.io/tableau-mcp/docs/intro)
- [Salesforce 帮助：Tableau](https://help.salesforce.com/s/articleView?id=analytics.tableau.htm&type=5)
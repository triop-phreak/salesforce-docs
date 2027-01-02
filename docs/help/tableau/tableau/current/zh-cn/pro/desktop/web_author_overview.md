---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2023b96b19ba06fd140ae579ccbd3070e1bca6fd3b9351a9daf2b90cc402a196
title: 我可以使用 Tableau 站点做些什么？
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/web_author_overview.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/web_author_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6df7923181eeb25d0dc19577c546fc50afcb823233a978187e5d777cdb3ec6af
description: Understand what you can do with a Tableau site on Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 我可以使用 Tableau 站点做些什么？

您的 Tableau 站点是 Web 上的一个私有工作区，您可以在其中共享数据见解并与您的同事协作。利用特定访问级别，您可以直接在 Web 上连接到数据并创建工作簿，或者连接到在 Tableau Desktop 中生成的数据源和工作簿。您的站点角色规定您可在 Tableau 站点中执行的操作。

## 什么是站点？

Tableau 站点是您的团队发布数据源和工作簿相互分享的地方。

用 Tableau 的话说，我们使用站点来表示用户、组以及与任何其他站点隔离的内容（工作簿、数据源）的集合（用户、组和内容的集合）。

作为站点用户，您也许能够登录到一个站点，或者也许能够登录到多个站点，具体情况取决于管理员为您授予的访问权限。登录之后，您可以看到自己有权访问的项目和内容。

## 我的站点如何与 Tableau Desktop 协同工作？

Tableau Desktop 和您的 Tableau 站点是为协同工作而构造的。在 Tableau Desktop 中，您可以连接到数据并构建工作簿、故事和仪表板。在希望与其他人共享见解时，您可以将工作簿和数据源发布到您的 Tableau 站点。

在您的 Tableau 站点中，您可以查看这些已发布的视图、与之交互并对其进行编辑。您还可以使用 Tableau 站点在 Tableau Desktop 中查找和编辑工作簿。

## 我可以在 Web 上执行什么操作？

您的站点角色和内容权限确定您可以在 Web 上使用 Tableau 查看的内容和执行的操作。从 2018.1 开始，您的 Tableau 站点角色可能为 Creator、Explorer 或 Viewer（查看者）。有关每种站点角色的深入详细信息，请参见 [Tableau 定价](https://www.tableau.com/zh-cn/pricing)上的功能网格。

**不确定自己的站点角色是哪种？**若要进行检查，请选择站点右上角带有您的姓名首字母缩写或个人资料图像的图标，并选择“**我的帐户设置**”。“**站点角色**”指明您是 Creator、Explorer 还是 Viewer（查看者）。

通常：

**Creator 能够：**

- 在浏览器中建立新的数据连接
- 上载工作簿（.twb 和 .twbx 文件）
- 从浏览器或 Tableau Desktop 中构建和发布数据源及工作簿
- 在浏览器或 Tableau Desktop 中打开和编辑已发布的工作簿
- 创建新数据流程并编辑现有流程
- 使用仪表板起始模板（仅限 Tableau Cloud）
- Explorer 和 Viewer（查看者）可执行的所有其他操作

**Explorer\* 能够：**

- 连接到站点上的已发布数据源来创建新工作簿
- 在个人空间中保存新工作簿
- 下载个人空间中的工作簿或其他内容，包括数据。
- 编辑和分析已发布工作簿中的数据（“保存”和“另存为”选项因权限而异。如果“另存为”可用，则可以将工作簿保存在个人空间中。）
- 创建数据通知
- 为他人创建订阅
- Viewer（查看者）可执行的所有操作

\*用户级别“Explorer（可发布）”是一种 Explorer，该用户可将新内容从 Tableau Desktop 发布到站点，并依据现有的已发布数据源创建和发布新内容，但无法连接到外部数据或创建新数据源。

**Viewer（查看者）能够：**

- 创建自定义视图并查看其他人创建的已发布视图和自定义视图
- 使用筛选器和图例、排序以及工具提示浏览视图中的数据
- 共享内容、为内容添加注释以及下载内容（选项因权限而异）

有关更多详细信息，请参见[我可以使用 Tableau Web 视图做些什么？](https://help.tableau.com/current/pro/desktop/zh-cn/viewer_tut.htm)
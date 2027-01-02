---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c2d40b272e8843fd899318c4f7be0929c7d9a2ea6286005f040f75f354525b93
title: 使用适用于 Slack 的 Tableau 应用程序
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/slack_tableau.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/slack_tableau.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed4f2cb07b51f4a12276617491bc41440296500e32420e4cb55d5cea57c3f723
description: Use the Tableau App for Slack to search, share, and receive notifications.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 使用适用于 Slack 的 Tableau 应用程序接收通知、搜索和共享

适用于 Slack 的 Tableau 应用程序让您可以在 Slack 中工作和协作。在 Tableau 2023.1 或更高版本中，您可以搜索视图和工作簿，并通过适用于 Slack 的 Tableau 应用程序轻松访问您最喜爱的和最近查看的 Tableau 内容。借助适用于 Slack 的 Tableau 应用程序，您还炣以查看可视化项的快照，并提供返回 Tableau 站点的链接以供进一步探索。某些功能（例如从 Slack 共享和搜索 Tableau 内容）在 Tableau Server 中尚不可用。现在，Tableau Server 用户可以收到通知。

在 Tableau 2021.3 及更高版本中，您可以针对数据驱动型通知、共享活动和评论提及在 Slack 中获得 Tableau 通知。如果通知包含您有权访问的视图或工作簿，则通知还将包含可视快照。

管理员可以将他们的 Tableau 站点连接到 Slack 工作区，以便为整个组织启用适用于 Slack 的 Tableau 应用程序。有关详细信息，请参见 [Tableau Cloud](https://help.tableau.com/current/online/zh-cn/slack_admin.htm) 或 [Tableau Server](https://help.tableau.com/current/server/zh-cn/slack_admin.htm) 帮助中的“将 Tableau 与 Slack 工作区集成”。

在您的 Tableau 管理员将您的 Tableau 站点连接到 Slack 工作区后：

1. 添加适用于 Slack 的 Tableau 应用程序。
2. 选择**“连接到 Tableau”**。
3. 登录到您的 Tableau 站点。
4. 通过选择**“允许”**授权应用程序。

**注意：**有关隐私的信息，请参见[隐私政策](https://www.salesforce.com/company/privacy)。

## 从 Slack 搜索、共享和访问最近的内容和收藏夹

从适用于 Slack 的 Tableau 应用程序的**“主页”**选项卡中，您可以在 Tableau Cloud 站点上搜索视图和工作簿。

找到要查找的 Tableau 内容后，选择 Tableau 内容的名称以直接在 Tableau 中将其打开，或选择“共享”以将内容发送到个人或 Slack 频道。您还可以编写自定义消息来提供有关您共享的 Tableau 内容的上下文。

![适用于 Slack 的 Tableau 应用程序中的“搜索”弹出窗口，显示两个 Tableau 工作簿的结果。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/slack_search.png)

选择**“带快照共享”**以在消息中包含 Tableau 内容的预览（Slack 链接展开）。如果 Tableau 内容不包含限制数据访问的筛选器（例如，行级安全性），您可以共享快照。快照对您与之共享的所有人可见，无论他们的访问级别如何。

![在 Slack 中共享的 Tableau 链接，包括带有工作簿预览图像和工作簿详细信息的展开链接。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/slack_unfurl.png)

无需离开 Slack，您就可以访问最近查看的 Tableau 内容和您的 Tableau 收藏夹。从适用于 Slack 的 Tableau 应用程序的**“主页”**选项卡，您会看到最近访问的五个 Tableau 视图或工作簿。您还可以访问五个您最喜欢的 Tableau 视图或工作簿。

选择 Tableau 视图或工作簿的名称以直接在 Tableau 中将其打开，或选择更多操作菜单 (...) 以共享收藏夹或最近查看的 Tableau 内容。

## 在 Slack 中接收 Tableau 通知

#### 评论

当您在评论中被@提及时收到通知，以保持对话继续进行。有关详细信息，请参见[向视图添加注释](https://help.tableau.com/current/pro/desktop/zh-cn/comment.htm)。

![一个 Slack 通知，显示另一个用户在 Tableau 的评论中提到了您。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/slack_mention.png)

#### 共享

查看团队成员何时向您发送 Tableau 资产，包括视图、工作簿等。有关共享的详细信息，请参见[“共享 Web 内容”](https://help.tableau.com/current/pro/desktop/zh-cn/shareworkbooks.htm)。

![与您共享的 Tableau 工作簿的 Slack 预览](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/slack_share.png)

#### 数据驱动型通知

您可以指定一个数据阈值，以便在达到该阈值时收到通知。有关详细信息，请参见[“从 Tableau Cloud 或 Tableau Server 中发送数据驱动型通知”](https://help.tableau.com/current/pro/desktop/zh-cn/data_alerts.htm)。

![关于已达到定义阈值的 Tableau 仪表板的 Slack 通知 ](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/slack_dda.png)

## 在 Slack 中管理 Tableau 通知

您的 Tableau 站点管理员可以启用或禁用整个站点的所有通知。Tableau 管理员和 Slack 工作区管理员将您的 Tableau 站点与 Slack 集成，并控制站点用户是否能接收通知。如果已启用并且您的 Tableau 站点管理员允许通知，则所有站点用户都可以通过适用于 Slack 的 Tableau 应用程序在 Slack 中接收通知。有时通知首选项设置不可用，因为站点配置了影响通知的其他设置。

若要控制在 Slack 工作区中显示哪些通知，或禁用 Slack 通知，请在页面顶部单击您的个人资料图片或姓名缩写，然后选择**“我的帐户设置”**。

![Tableau 中的“我的帐户设置”菜单](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/useracct_menus_acct.png)

在“通知”下，为评论提及、共享和数据通知选中或清除**“Slack”**下的复选框。

![Slack 通知首选项，包括评论提及、分享和数据通知](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/slack_notifysettings.png)

选择“保存更改”。

有关详细信息，请参见[管理您的帐户设置](https://help.tableau.com/current/pro/desktop/zh-cn/useracct.htm)中的**“更改通知设置”**。

## 通过将 Slackbot 连接到 Tableau 模型上下文协议 (MCP) 来获得可信答案

连接 Tableau 模型上下文协议 (MCP) 和 Slackbot 后，您可以用简单的语言向 Slackbot 提出有关您的数据的问题。Tableau MCP 以您的上下文和数据为基础，因此您可以管理您的 Tableau 站点，并通过 Slack 消息、Slack 画布或通过 MCP 连接到 Slackbot 的任何其他工具向 Slackbot 提出后续问题。若要详细了解 Tableau MCP，请参见 [GitHub 上的 Tableau MCP 文档](https://tableau.github.io/tableau-mcp/)。

1. [将 Tableau 与 Slack 工作区集成](https://help.tableau.com/current/online/zh-cn/slack_admin.htm)。如果 Tableau 和 Slack 已集成，您的 Tableau 管理员可能需要[断开 Tableau 站点与 Slack 的连接](https://help.tableau.com/current/server/zh-cn/slack_admin.htm#disconnect-a-tableau-site-from-slack)并重新连接以获取最新更新。
2. [添加适用于 Slack 的 Tableau 应用程序](https://slack.com/help/articles/202035138-Add-apps-to-your-Slack-workspace)。您可能需要 Slack 管理员来执行此步骤。
3. 打开 Slack，然后打开与 Slackbot 的对话。
4. 单击“应用程序”图标（插头）以确认 Tableau MCP 已连接。
5. 使用对话语言向 Slackbot 询问有关您的数据的问题。

设置 Tableau MCP 后，尝试向 Slackbot 询问一个问题，例如“您可以访问哪些数据源？”或“您可以通过 Tableau 中的我的数据生成哪些见解？”

您可以创建技能来指定公司的特定工作流或使用 Tableau 的最佳做法。例如，创建一个 Slackbot 技能，通过聚合视图、数据源和 Tableau Pulse 指标的见解来生成每周报告。有关详细信息，请参见[如何使用 Slackbot](https://slack.com/help/articles/202026038-How-to-use-Slackbot)。

[跨多个 Tableau 站点将 Tableau MCP 与 Slackbot 结合使用](https://tableau.github.io/tableau-mcp/docs/configuration/mcp-config/authentication/oauth#hosted-tableau-mcp)：

1. 断开 Slack 与 Tableau 站点的连接。
2. 在 Slack 中登录到另一个 Tableau 站点。
3. 在 Slackbot 中重新连接。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df3130bceded8343905bb8068437bd4d9228c8a390ac176f7b6c6d8f6b170f16
title: 使用 Tableau Pulse 探索指标
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/pulse_explore_metrics.md
canonical_url: https://help.tableau.com/current/online/zh-cn/pulse_explore_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b3d239369f224c82607556bd901d0fa6868fff301141da3b5f8992fa3e90faed
description: Explore Tableau Pulse metrics, adjust time ranges, apply filters, and follow metrics.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 使用 Tableau Pulse 探索指标

Tableau Pulse 向您发送有关您所关注的指标的见解，让您能够在工作流程中做出数据驱动的决策。举例来说，如果您定期报告某个指标，Tableau Pulse 可以向您发送有关数据重要变化的见解。借助 Tableau Pulse，具有 Creator、站点管理员 Explorer 或 Explorer（可发布）站点角色的用户可以创建为所有相关指标提供元数据的指标定义。所有用户都可以关注指标并与之交互，这些指标使用核心定义和可选筛选器来确定不同受众和目的的数据范围。当您关注指标时，有关数据的见解将直接在您工作的地方（通过电子邮件或 Slack）提供。

每个摘要都包含有关您所关注指标的上下文见解，您可以探索各个指标以获得进一步的见解。若要了解有关Tableau 中的 AI 的详细信息，请参见[适用于 Tableau 的 Einstein 生成式 AI](https://help.tableau.com/current/tableau/zh-cn/about_tableau_gai.htm)。

## Tableau Pulse 入门指南

1. 从 Tableau Cloud 主页中，展开左侧窗格，然后选择“Pulse”。
2. 在 Tableau Pulse 中，如果尚未创建指标，请[使用 Tableau Pulse 创建指标](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm)。
3. 使用“搜索”栏或“浏览指标”选项卡查找现有指标，然后选择“关注”以开始接收有关特定指标的见解。
4. 从指标卡的“更多操作”菜单 (...) 中，您可以管理关注者、查看详细信息或查看相关指标（共享核心指标定义但具有不同筛选器或时间上下文的指标）。

有关指标定义和指标如何工作的详细说明和示例，请参见[指标定义和指标](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#Metric)。

## 详细探索指标、调整时间范围或应用筛选器

通过“见解探索”页面，您可以对指标一目了然，包括：

- 当前指标值。
- 与上一时期相比的百分比变化。
- 应用于指标定义的筛选器。
- 以及关于该指标的见解。

从指标页面中，选择“筛选”以更改所分析的时间段。您还可以调整应用于指标的筛选值。

所有用户都可以调整筛选器值，并根据相同的定义关注不同的指标。当用户关注某个指标时，时间段和筛选器选择将保留在其主页和摘要中。

“概述”选项卡显示指标性能的折线图，包括指标的趋势方向。将鼠标悬停在折线图的不同点上可查看不同时间点的指标值。

![显示 Super Store 销售额折线图的“见解探索”页面。](/tableau/current/zh-cn/online/zh-cn/Img/pulse_explore_insights.png)

“细分”选项卡显示指标中的不同值对总价值的贡献情况。您可以选择查看指标细分的维度。例如，此指标默认显示区域，但您也可以按区域经理或市场细分来细分指标。

![“细分”选项卡显示按区域划分的 Super Store 销售额的条形图。](/tableau/current/zh-cn/online/zh-cn/Img/pulse_breakdown.png)

如果指标定义中设置了数据源目标或阈值，您可以调整图表详细信息以显示每个促成因素的目标或阈值数据。默认情况下，细分图表显示与前一期间的数据的比较。对于设置了手动目标或阈值的指标，不会出现图表详细信息选项。

![图表详细信息选项](/tableau/current/zh-cn/online/zh-cn/Img/pulse_chart_detail.png)

Tableau Pulse 通过针对它检测到的指标的每个见解提出问题，提供了探索数据的途径。当您点击有关数据的建议问题时，答案会显示在易于阅读的图表中，其中包含有关基础数据的见解。

![引导式问答体验，并通过条形图显示区域经理的最高销售额。](/tableau/current/zh-cn/online/zh-cn/Img/pulse_q_and_a.png)

如果您没有看到您正在寻找的见解，请单击可用问题左侧的“询问”按钮，然后输入有关该指标的新问题。根据您的问题，Tableau Pulse 将查找并排列它针对您正在调查的同一指标检测到的见解的语义匹配。然后，它会针对每个检测到的见解列出一个问题。指标可用的筛选器设置和数据会影响 Tableau Pulse 可以检测到的见解。

如果在 Tableau Pulse 中启用了 Pulse 中的 Tableau Agent，您可以在 Tableau Pulse 主页中看到基于按数据源、定义或时间范围分组的指标的建议问题。选择一个问题将带您进入一个页面，其中包含关键见解、相关可视化项、来源参考以及建议的后续问题，以帮助您深入挖掘。Pulse 中的 Tableau Agent 由 Tableau 中的 AI 提供支持，因此您可以用自己的语言提出问题，以获得与您的数据相关的自然语言答案。有关详细信息，请参见[在 Tableau Pulse 中提出问题并发现见解](https://help.tableau.com/current/online/zh-cn/pulse_ask_discover_qa.htm)。

## 关注指标

关注指标以在 Tableau Pulse 主页和摘要中对其进行跟踪。有关以下指标的信息，请参见 [在 Tableau Pulse 中关注指标并管理关注者](https://help.tableau.com/current/online/zh-cn/pulse_manage_followers.htm)。

## 在 Slack 中共享指标

将指标链接粘贴到 Slack 私信、频道或画布中，指标将展开以显示指标快照、指标值和比较、主要见解以及任何通知。单击指标快照可查看有关该指标的更多详细信息。在与详细信息相同的窗格中，“对话”选项卡列出了在 Slack 中共享该指标的每个公开消息列。若要获取有关该指标的更多见解，请单击链接以在 Tableau 中打开该指标。您还可以选择“更多操作”(⋮) 菜单，以获取直接链接来设置目标或阈值，或管理指标的关注者。

**注意：**若要展开指标，您共享指标的 Slack 工作区必须连接到您的 Tableau 站点。

### 用户筛选器如何影响共享指标

您共享的消息中显示的指标快照图像反映了您看到的指标。如果数据上有任何用户筛选器，其他 Slack 用户将看到您筛选的数据视图。当其他人员打开指标的详细信息窗格时，将根据该人员的权限生成指标快照。如果存在用户筛选器，并且该人员的筛选器与您的筛选器不同，则指标快照可能会有所不同。

## 自定义主页和摘要

通过对指标进行排序、分组或筛选，自定义 Tableau Pulse 主页。按时间范围或最近关注对指标进行排序。对共享指标定义或数据源的指标进行分组。筛选指标以仅显示您收藏的指标。

1. 在 Tableau Pulse 主页上，选择“排序依据”或“筛选依据”。
2. 选择所需的指标筛选或排序方式，例如按指标定义分组。
3. 对于排序顺序，选择“设置为默认顺序”将其应用于您的 Tableau Pulse 主页、Tableau Mobile Pulse 选项卡、Slack 摘要和电子邮件摘要。若要筛选您在摘要中收到的指标，请参见[管理您的 Tableau Pulse 摘要](#manage-digest)。

您还可以将见解摘要中的指标静音，而无需取消关注指标。您的见解摘要显示在主页顶部和摘要中。已静音指标的卡片仍显示在 Tableau Pulse 主页和摘要中。

1. 打开 Tableau Pulse 主页。
2. 从要屏蔽的指标中，选择“更多操作”选项 （三个垂直点）。
3. 选择“从见解摘要中屏蔽”。

若要取消屏蔽指标，请在 Tableau Pulse 主页上找到该指标，然后选择“更多操作”选项（三个垂直点）。然后选择“包含在见解摘要中”。

**注意：**您的见解摘要会在您关注两个或更多指标时生成。如果您的见解摘要未生成，请关注更多指标或取消屏蔽已关注指标。

## 管理您的 Tableau Pulse 摘要

您可以选择接收 Tableau Pulse 摘要的渠道以及接收摘要的频率。默认情况下，摘要会每周发送。摘要包括对数据重要变化的见解，以便您及时了解最新情况。

1. 从 Tableau Pulse 中，选择右上角的用户图标，然后选择“首选项”。
2. 选择您希望如何接收摘要（电子邮件、Slack 和 Microsoft Teams）。如果您的管理员针对特定渠道关闭了摘要，您将无法开启该渠道。
3. 选择您希望接收摘要的频率（每日、每周或每月）。
4. 选择是接收您关注的所有指标还是仅接收收藏的指标。此设置仅影响摘要中显示的指标卡片。您将继续收到您关注的所有指标的通知。
5. 选择“保存”。

电子邮件和 Slack 摘要会发送到与您的 Tableau 站点关联的电子邮件地址。Teams 摘要将发送到已映射到您的 Tableau 帐户的 Teams 帐户。此映射由您的 Teams 管理员在针对 Microsoft 365 设置 Tableau 应用程序时完成。

若要在 Slack 中接收 Tableau Pulse 摘要，您的管理员必须首先[将 Tableau 与 Slack 工作区集成](https://help.tableau.com/current/online/zh-cn/slack_admin.htm)。您会在适用于 Slack 的 Tableau 应用程序中自动接收 Tableau Pulse 摘要。这些摘要显示在适用于 Slack 的 Tableau 应用程序的“消息”选项卡中。若要体验适用于 Slack 的 Tableau 应用程序所提供的所有功能（例如搜索可视化项、共享可视化项和接收通知），您必须将适用于 Slack 的 Tableau 应用程序连接到您的 Tableau 站点。有关适用于 Slack 的 Tableau 应用程序的详细信息，请参见[使用适用于 Slack 的 Tableau 应用程序接收通知、搜索和共享](https://help.tableau.com/current/online/zh-cn/slack_tableau.htm)。

若要在 Microsoft Teams 中接收 Tableau Pulse 摘要，您的管理员必须首先设置适用于 Microsoft 365 的 Tableau 应用程序。此外，您必须至少打开一次 Tableau 应用程序并至少关注一个指标，才能接收摘要。这些摘要显示在适用于 Microsoft Teams 的 Tableau 应用程序的“活动”选项卡中。有关在 Teams 中访问 Tableau 应用程序的信息，请参见[使用 Teams 应用](https://help.tableau.com/current/online/zh-cn/teams_explore.htm#explore)。有关以管理员身份设置应用程序的信息，请参见[为 Microsoft 365 设置 Tableau 应用](https://help.tableau.com/current/online/zh-cn/teams_set_up.htm)。

## Tableau Pulse 疑难解答

Tableau Pulse 仅在 Tableau Cloud 上可用。如果您的 Tableau Pulse 摘要中没有 AI 生成的见解，则您的管理员可能没有为您的站点启用这些功能。有关详细信息，请参见[为 Tableau Pulse 设置站点](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm)。

确认您的首选渠道（电子邮件、Slack 和 Microsoft Teams）已打开以接收您的 Tableau Pulse 摘要。电子邮件和 Slack 摘要将发送到与您的 Tableau 帐户关联的电子邮件地址。如果您没有收到摘要，请检查与您的帐户关联的电子邮件地址。如果您使用某些电子邮件客户端（例如 Thunderbird 或旧版本的 Outlook），Tableau Pulse 电子邮件摘要的格式可能不正确。

您还可以检查您的 Tableau Pulse 首选项，以确认您的摘要是否以所需的频率（每天、每周或每月）通过电子邮件、Slack 和 Microsoft Teams 发送。如果您的 Tableau Pulse 摘要未及时准备好，您可以在 Tableau Pulse 主页上查看您的指标。

如果您关注的指标不再出现在您的摘要中或 Tableau Pulse 主页上，则该指标已被删除。
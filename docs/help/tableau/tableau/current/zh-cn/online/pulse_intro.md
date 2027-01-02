---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7d1a1986ce53fe78c8a04f23b76decc9d41625e05c8677ef4974ee19972f02f9
title: Tableau Pulse 发行说明
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/pulse_intro.md
canonical_url: https://help.tableau.com/current/online/zh-cn/pulse_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79c7cc28780a8837e49ce1cb176d533f89e74306587d06472f92363ccd30f2df
description: Release notes for Tableau Pulse.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# Tableau Pulse 发行说明

了解 Tableau Pulse 最新版本中的新增功能。有关 Tableau Pulse 的常规信息，请参见[关于 Tableau Pulse](https://help.tableau.com/current/online/zh-cn/pulse_about.htm)。此页面上的发行说明特定于 Tableau Pulse。有关 Tableau Cloud 上的其他功能，请参见[Tableau Cloud 发行说明](https://help.tableau.com/current/online/zh-cn/whatsnew_online.htm)。

## 发行说明

### 2026 年 10 月 23 日新增

#### 向 Pulse 中的 Tableau Agent 询问有关您的数据中任何日期的问题（需要 Tableau+ 或 Try AI）

无论您询问的是三天前还是三年前，Pulse 中的 Tableau Agent 都会筛选数据来回答您的问题，而无需自定义日历或进行比较。您可以探索数据源中存在的任何日期以及任何比较日期。此前，您只能询问可用作指标筛选器的期初至今、完整周期和滚动窗口时间段。

Pulse 中的 Tableau Agent 使用预计算的见解来回答您关于这些日期的问题，因此您可以确信，这些见解源自支撑其他 Tableau Pulse 见解的相同统计分析。但是，Pulse 中的 Tableau Agent 仅在可以为该时间段生成指标时才会链接到见解的指标来源，如果该时间段与可用的周期至今、完整周期或滚动窗口筛选器相符，则 Pulse 中的 Tableau Agent可以实现这一点。

若要了解如何访问 Pulse 中的 Tableau Agent，请参见[使用 Pulse 中的 Tableau Agent 提问](https://help.tableau.com/current/online/zh-cn/pulse_ask_discover_qa.htm#quick-query)。

![Pulse 中的 Tableau Agent 将 8 月和 9 月的市场份额与 6 月和 7 月进行比较](/tableau/current/zh-cn/online/zh-cn/Img/pulse_agent_specific_time_period.png)

### 2026 年 10 月 8 日新增

#### 为指标的维度成员添加链接

通过为指标细分和见解条形图添加链接，帮助指标查看者获取更多信息或采取行动。创建或编辑指标定义时，作为“见解”步骤的一部分，您可以为这些图表上显示的维度添加链接。您定义的链接可以包含作为变量的维度，以创建特定于各个维度成员的动态链接。例如，如果您针对不同的产品地区拥有专属工作流，则可以插入变量，将指标查看者引导至每个地区的正确工作流。有关详细信息，请参见[添加维度链接](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#dimension-links)。

当您将鼠标悬停在图表中的条形上时，您可以查看该维度成员是否具有任何关联链接。单击该条形可访问链接。如果维度成员没有链接，单击条形会将您转到按该维度成员筛选的指标。如果维度成员确实有链接，链接上方会出现用于转到已筛选指标的选项。

![“Menu Category”（菜单类别）维度的“Burger”（汉堡）成员上的 CSAT 反馈链接](/tableau/current/zh-cn/online/zh-cn/Img/pulse_insight_link.png)

#### 在 Slack 中全面了解您的指标

您无需离开 Slack 即可针对指标进行调查和协作。现在，当您在 Slack 中共享指标链接时，该链接会展开以显示完整的指标，包括重要见解和任何通知。单击该指标可打开更多详细信息和对话历史记录。在“对话”选项卡上，您可以看到共享了指标链接的所有公开消息列，让您随时了解最新动态，并使有关数据的讨论对组织中的每个人都保持透明。有关详细信息，请参见[在 Slack 中共享指标](https://help.tableau.com/current/online/zh-cn/pulse_explore_metrics.htm#slack-share)。

![“市场份额”指标在 Slack 中展开，详细信息窗格已打开以显示筛选器、值、比较、状态、通知和见解](/tableau/current/zh-cn/online/zh-cn/Img/pulse_slack_unfurling.png)

### 2026 年 8 月 26 日新增

#### 在 Microsoft Teams 中接收指标摘要和通知

Tableau Pulse 可帮助您在工作流程中监视您的数据。现在，您可以在 Microsoft Teams 中接收有关发送给您的指标的重要更新。Tableau Pulse 摘要和通知会显示在您的消息中，因此您无需打开应用程序即可查看指标的表现。若要了解适用于 Microsoft Teams 的 Tableau 应用程序，请参见[在 Microsoft 365 中访问 Tableau 内容](https://help.tableau.com/current/online/zh-cn/teams_explore.htm)。

![以 Microsoft Teams 消息形式发送的 Tableau Pulse 摘要，包含 3 个销售指标](/tableau/current/zh-cn/online/zh-cn/Img/pulse_teams_digest.png)

若要在 Microsoft Teams 中接收摘要和通知，您必须至少使用一次 Tableau 应用程序，并至少关注一个指标。这些摘要会根据您在 Tableau Pulse 网站上设置的首选项进行发送。如果您想以不同的频率接收摘要、仅在摘要中接收您最喜爱的指标，或关闭特定指标的通知，请选择“管理摘要”前往 Tableau Pulse 网站，并更新您的首选项。有关详细信息，请参见[管理您的 Tableau Pulse 摘要](https://help.tableau.com/current/online/zh-cn/pulse_explore_metrics.htm#manage-digest)和[针对指标关闭通知](https://help.tableau.com/current/online/zh-cn/pulse_alerts.htm#turn-off)。

#### 使用标记组织指标

现在，在设置核心定义时，您最多可以向指标定义添加 10 个标记。若要了解操作方法，请参见[配置核心定义](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#create)。您添加的标记会显示在定义以及基于该定义的指标上。使用这些标记，您可以对指标进行排序并筛选指标定义。

若要对指标进行排序，请在 Tableau Pulse 主页上的“关注”选项卡中选择“排序依据”菜单，然后选择“标记”。

![Tableau Pulse 主页上按“Sales Leaders”标记排序的指标](/tableau/current/zh-cn/online/zh-cn/Img/pulse_sort_tags.png)

标记还会作为筛选器显示在 Tableau Pulse 主页的“浏览指标”选项卡上。若要按标记筛选指标定义，请选择定义列表上方的标记之一。

![按“Sales Leaders”标记筛选的指标定义列表](/tableau/current/zh-cn/online/zh-cn/Img/pulse_browse_tags.png)

#### 向 Pulse 中的 Tableau Agent 询问有关顶部或底部维度成员的信息（需要 Tableau+ 或 Try AI）

想了解哪些产品最畅销，或者哪些帐户遇到了问题？向 Pulse 中的 Tableau Agent 询问有关某个维度的排名靠前或排名靠后的贡献者、抑制因素或驱动因素的信息。如果有可以按该维度细分的目标或阈值，您可以询问维度成员相对于目标或阈值的表现。

默认情况下，如果您未指定数量，Pulse 中的 Tableau Agent 会报告前 7 个或后 7 个维度成员。您可以通过在问题中指定数字来了解最多 50 个维度成员。若要了解如何访问 Pulse 中的 Tableau Agent，请参见[使用 Pulse 中的 Tableau Agent 提问](https://help.tableau.com/current/online/zh-cn/pulse_ask_discover_qa.htm#quick-query)。

![按市场份额显示前 20 名销售代表的条形图](/tableau/current/zh-cn/online/zh-cn/Img/pulse_discover_top_n.png)

#### 通过电子邮件摘要与 Pulse 中的 Tableau Agent 开始对话（需要 Tableau+ 或 Try AI）

选择指标组名称旁边显示的问题，探查您的电子邮件摘要中的指标。这些问题会打开 Pulse 中的 Tableau Agent，您可以在其中继续对话，以发现有关该指标组的更多见解。为了使这些问题出现在您的电子邮件摘要中，您必须按数据源或指标定义对指标进行排序。

![包含问题“是什么推动了这些变化？”的电子邮件摘要向 Pulse 中的 Tableau Agent 提问。](/tableau/current/zh-cn/online/zh-cn/Img/tableau_email_digest_hook.png)

### 2026 年 7 月 2 日新增

#### 在深色模式下查看您的指标

Tableau Pulse 现在使用您为 Tableau Cloud 设置的主题。您可以在 Tableau Cloud 帐户设置页面上设置主题。

1. 若要设置主题，请转到 Tableau Cloud 主页。如果您正在查看 Tableau Pulse，若要导航回 Tableau Cloud，请选择标题中 Tableau Pulse 标题旁边的箭头图标。
2. 选择右上角的个人资料图标。
3. 选择“我的帐户设置”。
4. 在“辅助功能”下，为“主题”选择“深色”。
5. 选择“保存更改”。

![以深色模式显示指标的 Tableau Pulse 主页](/tableau/current/zh-cn/online/zh-cn/Img/pulse_dark_mode.png)

#### 使用升级的 Pulse 中的 Tableau Agent 获得改进的答案（增强型问答）

Pulse 中的 Tableau Agent（以前称为增强型问答或 Discover）现在由 GPT-5.2 提供支持。这种升级的大型语言模型允许 Pulse 中的 Tableau Agent 在回答您的问题时更准确地处理更复杂的数据。有关 Pulse 中的 Tableau Agent 的详细信息，请参见[在 Tableau Pulse 中提出问题并发现见解](https://help.tableau.com/current/online/zh-cn/pulse_ask_discover_qa.htm)。

选择 GPT-5.2 模型是因为它最适合为 Pulse 中的 Tableau Agent 提供可靠和值得信赖的答案。请注意，此模型不会分析您的数据，而是借助 Tableau 通过统计分析预先计算得出的见解，来回答关于您的指标的问题。

#### 找出谁编辑了指标定义

新的“上次修改者”标签显示最近编辑指标定义的用户。此标签出现在主页的“浏览指标”选项卡上、基于定义列出指标的页面上以及指标的元数据信息中。

![指标定义列表上的“上次修改”列](/tableau/current/zh-cn/online/zh-cn/Img/pulse_last_modified_browse.png)

![指标详细信息元数据上的“上次修改”列表](/tableau/current/zh-cn/online/zh-cn/Img/pulse_last_modified_details.png)

### 2026 年 6 月 18 日新增

#### 在现有 Tableau 站点上免费试用 Pulse 中的 Tableau Agent（增强型问答）

如果您是 Tableau 站点管理员，您现在可以使用 Try AI 站点设置激活 Pulse 中的 Tableau Agent（增强型问答）试用版。Try AI 是在现有 Tableau 站点上测试 AI 能力的唯一方法。开始试用就像在 Tableau Cloud 上激活设置一样简单，无需设置 Salesforce 组织。试用期为 60 天，您可以将 Pulse 中的 Tableau Agent（增强型问答）的访问权限限制为特定用户组，或者使站点上的所有用户都可以访问该功能。若要详细了解，请参见[试用 Pulse 中的 Tableau Agent](https://help.tableau.com/current/online/zh-cn/tableau_gai_trial.htm)。

#### 限制对 Pulse 中的 Tableau Agent（增强型问答）的访问

作为 Tableau 站点管理员，当您启用 Pulse 中的 Tableau Agent（增强型问答）时，您可以将访问权限限制为特定用户组。此设置便于在向站点上所有用户开放 Pulse 中的 Tableau Agent 之前，让部分用户先行体验。若要了解如何调整站点设置，请参见[启用 Pulse 中的 Tableau Agent](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm#tableau-enhancedQA-discover)。

**注意：**增强型问答 (Discover) 已重命名为 Pulse 中的 Tableau Agent。功能保持不变。只是名称发生了变化。您将在即将发布的版本中看到名称更改。

### 2026 年 6 月 4 日新增

#### 创建时间点指标以跟踪数据快照

指标定义上的新时间性设置有两个选项：“跨时间段累积”和“最近时间点”。此时间性设置控制指标值是在整个期间内累积，还是最近日期的数据快照。若要了解如何配置核心指标定义，请参见[定义指标值](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#Define)。

![核心指标定义的时间性设置](/tableau/current/zh-cn/online/zh-cn/Img/pulse_point_in_time_setting.png)

将时间性设置为最近时间点时，指标值是该期间内最新日期的数据的聚合。如果指标图表上的点表示多于一天，则图表上每个点的值表示该点所表示的期间中的最新日期。此设置对于整个时间段的累积指标值没有意义的数据（例如库存数据）很有用。“最近时间点”徽章将显示在此类型的指标上。

![指标详细信息页面上的时间点徽章](/tableau/current/zh-cn/online/zh-cn/Img/pulse_point_in_time_badge.png)

“跨时间段累积”是默认时间性。具有“跨时间段累积”时间性的指标的值在整个时间段内是累积的，非累积指标图表上的每个点都是该点所涵盖期间的聚合值。在引入时间性设置之前，除非您使用高级编辑器计算时间点指标，否则所有指标都属于“跨时间段累积”时间性。

### 2026 年 4 月 14 日新增

#### 在主屏幕上监控 Pulse 指标

若要密切关注您最喜爱的 Pulse 指标，请将 Tableau 小组件添加到主屏幕。为了让小组件显示 Pulse 指标，您需要将指标添加为收藏夹并调整应用程序设置，以便小组件可以访问您的数据。若要了解如何为小组件配置设置和选择指标，请参见[“配置 Tableau 小组件以在主屏幕上显示指标”](https://help.tableau.com/current/mobile/mobile-user/zh-cn/tableau_mobile_interact.htm#widget)。

![显示通话时间和等待指标的小部件](/tableau/current/zh-cn/online/zh-cn/Img/pulse_mobile_widget.png)

### 2026 年 3 月 26 日新增

#### 筛选仪表板上的 Pulse 指标

Pulse 对象可让您将指标与可视化项一起添加到仪表板。您现在可以配置 Pulse 对象，使其在您在仪表板上选择输入筛选器时做出响应。为了使 Pulse 对象响应筛选器，筛选器必须是来自指标定义连接到的同一数据源的维度，并且该维度必须是指标定义上的可调整指标筛选器。有关配置 Pulse 对象以及筛选器如何与 Pulse 对象协同工作的信息，请参见[向仪表板中添加指标](https://help.tableau.com/current/online/zh-cn/pulse_dashboard.htm#dashboard-object)。

![Pulse 仪表板对象筛选器选项](/tableau/current/zh-cn/online/zh-cn/Img/pulse_dashboard_object_filters.png)

#### 在仪表板订阅中查看 Pulse 指标并导出图像

如果您收到包含图像的仪表板订阅，或者导出仪表板的图像，Pulse 指标现在包含在仪表板图像中。请注意，仪表板的 PDF 和 PowerPoint 导出尚不支持 Pulse 指标。若要了解如何订阅仪表板，请参见[创建视图或工作簿订阅](https://help.tableau.com/current/online/zh-cn/subscribe_user.htm)。

![电子邮件订阅图像中的 Pulse 销售指标](/tableau/current/zh-cn/online/zh-cn/Img/pulse_dashboard_subscription.png)

### 2026 年 3 月 12 日新增

#### 通过简化的电子邮件摘要了解您的指标概览

Tableau Pulse 电子邮件摘要采用新布局，可帮助您快速掌握指标的最新情况。紧凑的设计将有关更多指标的关键信息显示在屏幕上。若要确保收到电子邮件摘要，请参见[管理您的 Tableau Pulse 摘要](https://help.tableau.com/current/online/zh-cn/pulse_explore_metrics.htm#manage-digest)。

![电子邮件摘要中的指标简明列表](/tableau/current/zh-cn/online/zh-cn/Img/pulse_digest_redesign.png)

#### 通过内联可视化项了解增强型问答见解（需要 Tableau+ 许可版本）

当增强型问答回答您的问题时，它会提供一份见解摘要，其中包含每个见解来源的引用。现在，该见解摘要通过来自最关键见解来源的内联可视化项来说明。以前，您需要单击每个引文才能查看见解来源。如果有多个见解来源，您仍然可以单击引文编号查看其他见解来源及其可视化项。有关使用增强型问答的信息，请参见[使用 Pulse 中的 Tableau Agent 探索指标组](https://help.tableau.com/current/online/zh-cn/pulse_ask_discover_qa.htm#Explore)。

![一个内联条形图，支持关于总收入的见解](/tableau/current/zh-cn/online/zh-cn/Img/pulse_inline_viz.png)

### 2026 年 2 月 6 日新增

#### 从 Tableau Pulse 主页轻松挖掘数据（需要 Tableau+ 许可版本）

Tableau Pulse 主页上新的“使用 AI 进行发现”按钮让您可以快速访问增强型问答体验。增强型问答（也称为“发现”）是一种由 AI 提供支持的对话式数据调查方式。使用自然语言提出问题，增强型问答将查看组中的指标以发现见解。为了使“使用 AI 进行分析”按钮出现在您的主页上，您的指标必须按数据源或定义排序。有关增强型问答的详细信息，请参见[使用 Pulse 中的 Tableau Agent 探索指标组](https://help.tableau.com/current/online/zh-cn/pulse_ask_discover_qa.htm#Explore)。

![一组指标上方的“使用 AI 进行分析”按钮](/tableau/current/zh-cn/online/zh-cn/Img/pulse_discover_quick_query.png)

### 2026 年 1 月 29 日新增

#### 针对指标关闭通知

当您关注的指标越过不利的阈值范围或出现新的不利趋势时，您会收到通知。如果您不想收到特定指标的通知，请关闭该指标的通知。若要关闭通知，请选择该指标的操作（⋮ 或 ⋯）菜单，然后选择“关闭通知”。

![关闭指标的通知菜单选项](/tableau/current/zh-cn/online/zh-cn/Img/pulse_turn_off_alert.png)

若要查看您已关闭通知的指标的列表，请在任何 Tableau Pulse 页面的右上角选择您的用户图标。选择“首选项”，然后选择“通知”选项卡。如果您决定要再次接收通知，请单击此列表中的指标将其打开，选择操作菜单，然后选择“打开通知”。

![包含已关闭通知的指标的列表](/tableau/current/zh-cn/online/zh-cn/Img/pulse_alert_preferences.png)

#### 为您的目标或阈值指定一个自定义名称

如果默认标签“目标”或“阈值”不代表您组织的数据，您可以输入自定义标签以向指标查看者显示。您可以为数据源目标和阈值以及手动目标和阈值设置自定义标签。有关设置目标和阈值的信息，请参见[配置数据源目标和阈值](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#ds-goal)以及[使用 Tableau Pulse 设置手动目标](https://help.tableau.com/current/online/zh-cn/pulse_goals.htm)。

![自定义目标标签选项](/tableau/current/zh-cn/online/zh-cn/Img/pulse_custom_goal_label.png)

此自定义标签显示在目标或阈值进度指示器上、指标图表上以及见解中。例如，带有自定义标签“目标”的目标表示已达成的目标金额。

![自定义标签，显示已达成目标金额目标指示器](/tableau/current/zh-cn/online/zh-cn/Img/pulse_custom_goal_progress.png)

#### 通过增强型问答了解相关指标（需要 Tableau+ 许可版本）

现在，您可以询问有关指标之间相似性的增强型问答。增强型问答可让您深入了解相关性的强度和方向，以及它是正的还是负的。若要访问增强型问答，请选择指标上的“提问”按钮，然后选择增强型问答问题。或者，从 Pulse 主页中，选择一组指标的增强问答问题之一。

![相关指标见解简报显示 COGS 与单位材料价格之间的关系](/tableau/current/zh-cn/online/zh-cn/Img/pulse_discover_correlation.png)

增强型问答仅根据已确定相关候选项的指标定义查找相关性。为了通过增强型问答来解释相关性，相关系数必须至少为 0.7，并且相关性必须在您询问的特定时间段内发生。有关配置相关候选项的信息，请参见[配置见解](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#configure-insights)。

### 2026 年 1 月 8 日新增

#### 监控指标是否有望实现其目标（需要 Tableau+ 许可版本）

对于已设置目标的指标，您现在可以看到该指标是否有望在当前期间结束时实现其目标。指标的“正在进行”或“偏离正轨”状态将出现在目标进度旁边，图表上的预测线将变为绿色或红色以反映此状态。如果您不希望此信息出现在指标上，请在指标定义上关闭目标进度见解类型。有关详细信息，请参见[配置见解](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#configure-insights)。

![目标实现进度见解，显示本季度的目标正按计划进行](/tableau/current/zh-cn/online/zh-cn/Img/pulse_pace_to_goal.png)

#### 跟踪您的收藏夹指标

如果有您要监控的关键指标，请选择星形图标将它们添加到收藏夹。若要将指标添加为收藏夹，您必须关注该指标。

![指标上的收藏夹星形图标](/tableau/current/zh-cn/online/zh-cn/Img/pulse_favorite_metric.png)

您可以筛选 Tableau Pulse 主页上显示的指标，以便仅查看收藏夹。您还可以调整摘要首选项，以仅在电子邮件和 Slack 摘要中显示收藏夹指标。请注意，如果您将摘要设置为仅显示收藏夹，您仍然会收到您关注的任何指标的通知。有关设置摘要首选项的信息，请参见[管理您的 Tableau Pulse 摘要](https://help.tableau.com/current/online/zh-cn/pulse_explore_metrics.htm#manage-digest)。

![按全部或收藏夹指标筛选选项](/tableau/current/zh-cn/online/zh-cn/Img/pulse_favorite_filter.png)

### 2025 年 12 月 18 日新增

#### 验证您的自定义日历

当您将自定义日历配置为指标定义的一部分时，Tableau Pulse 会验证数据以确保其格式正确。如果您的自定义日历未通过此验证，您会看到一条错误消息，可帮助您排查日历问题。显示的错误是 Tableau Pulse 遇到的第一个错误。若要了解 Tableau Pulse 如何验证自定义日历中的字段，请参见[自定义日历的要求](https://help.tableau.com/current/online/zh-cn/pulse_data_source_requirements.htm#ds-requirement-calendar)。

![已在使用的月份的自定义日历错误消息](/tableau/current/zh-cn/online/zh-cn/Img/pulse_custom_calendar_validation.png)

### 2025 年 11 月 20 日新增

#### 接收有关指标重要更改的移动通知

现在，当 Tableau Mobile 检测到您关注的指标发生不利变化时，它会以推送通知的形式向您发送通知。当指标越过不利阈值范围以及检测到新的不利趋势时，将发送这些通知。点击通知可了解有关这些数据更改的更多信息。

![不利趋势的移动通知](/tableau/current/zh-cn/online/zh-cn/Img/pulse_mobile_push_notification.png)

若要接收推送通知，您必须在设备上开启 Tableau 应用程序的通知。即使 Tableau Mobile 应用程序已关闭，只要您开启了通知，您就会收到这些通知。如果您使用的是 Android 设备，则在安装 Tableau 应用程序时，这些通知默认情况下是关闭的。

##### 在 Android 上开启通知

1. 在 Android 设备上，导航到“Settings”（设置）\>“Notifications”（通知）\>“App notifications”（应用程序通知）。
2. 从菜单中，选择“All apps”（所有应用程序）。
3. 选择“Tableau”。
4. 在“notification categories”（通知类别）下，选择“Show unused categories”（显示未使用的类别）。
5. 选择“Other”（其他）。
6. 确保“Tableau Pulse”开关已打开。

##### 在 iOS 上开启通知

1. 在 iOS 设备上，导航到“Settings”（设置）\>“Notifications”（通知）。
2. 选择“Tableau”。
3. 确保“Allow Notifications”（允许通知）开关已打开。

#### 从有关目标和阈值的增强型问答中获取见解（需要 Tableau+ 许可版本）

如果指标有目标或阈值，增强型问答现在具有该上下文，并为您提供有关数据相对于目标或阈值的表现的见解。若要访问增强型问答，请选择指标上的“提问”按钮，然后选择增强型问答问题。或者，从 Tableau Pulse 主页中，选择一组指标的增强问答问题之一。

![关于实现目标可能性的见解](/tableau/current/zh-cn/online/zh-cn/Img/pulse_discover_goal.png)

#### 在 Tableau Pulse 主页上查看目标和阈值

主页的“关注”选项卡上显示的指标卡现在显示目标和阈值信息。一目了然，您可以看到与前期相比以及相对于目标或阈值的所有指标的表现。

![指标卡上显示的季度目标](/tableau/current/zh-cn/online/zh-cn/Img/pulse_home_card_goal.png)

#### 转到指标的已连接数据源

指标和指标定义现在链接到它们所连接的数据源，让您可以轻松地在 Tableau Cloud 中打开该数据源。

- 在指标定义上，转到核心定义步骤，然后选择数据源名称。
    
    ![链接到指标定义上的数据源](/tableau/current/zh-cn/online/zh-cn/Img/pulse_definition_data_source_link.png)
- 在指标上，选择信息图标以查看指标元数据，然后选择数据源名称。
    
    ![链接到指标上的数据源](/tableau/current/zh-cn/online/zh-cn/Img/pulse_metric_data_source_link.png)

### 2025 年 11 月 6 日新增

#### 查看图表上的描述性图例

指标的概览图表现在显示一个图例，用于标记图表上的每个元素。图例可帮助您了解图表上的哪些数据是完整的、哪些仍在进行中、哪些是预测，以及任何目标或阈值。

![显示已完成和正在进行的值和预测的图表图例](/tableau/current/zh-cn/online/zh-cn/Img/pulse_legend.png)

#### 使用高级定义中的用户函数筛选数据

当您使用高级编辑器创建指标定义时，您现在可以添加用户函数来为特定用户或组筛选数据。如果您在指标定义所连接的数据源上没有行级安全性，这些函数是一个有用的替代方案。有关编写用户函数的详细信息，请参见[用户函数](https://help.tableau.com/current/pro/desktop/zh-cn/functions_functions_user.htm)。

### 2025 年 10 月 23 日新增

#### 控制用户可以接收摘要的渠道

作为 Tableau Cloud 管理员，您现在可以关闭用户通过电子邮件和 Slack 接收 Tableau Pulse 摘要和通知的功能。关闭某个渠道后，会在用户的 Tableau Pulse 首选项中显示一条消息，通知用户这一点。有关详细信息，请参见[配置摘要](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm#digest-time)。

![摘要渠道的站点设置](/tableau/current/zh-cn/online/zh-cn/Img/pulse_channel_setting.png)

#### 设置生成摘要的日期

作为 Tableau Cloud 管理员，您现在可以设置生成每周和每月摘要的周中某日和月中某天。Tableau Pulse 在这些日期的指定开始时间开始生成摘要。有关详细信息，请参见[配置摘要](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm#digest-time)。

![摘要计划的站点设置](/tableau/current/zh-cn/online/zh-cn/Img/pulse_schedule_setting.png)

### 2025 年 10 月 3 日新增

#### 检查指标的预测

指标的概览图表现在显示该指标在该期间剩余时间的预期表现的预测。预测可用于具有 Tableau+ 许可版本的站点，并且仅显示在具有期初至今时间范围的指标上。如果 Tableau Pulse 对预测没有信心，则预测不会显示在概览图表上，但您仍然可以使用“提问”按钮查看预测。如果您不希望指标显示预测，请在指标定义上关闭预测见解类型。有关预测见解类型的详细信息，请参见[Tableau Pulse 中的见解类型](https://help.tableau.com/current/online/zh-cn/pulse_insights_platform_insight_types.htm#InsightTypesList)。

![月末指标预测](/tableau/current/zh-cn/online/zh-cn/Img/pulse_forecast.png)

#### 克隆现有指标定义

通过克隆现有定义，在创建指标定义方面取得先机。克隆定义时，除治理步骤外，原始定义中的所有配置都会保留下来。如果需要为同一数据源中的不同度量设置定义，克隆尤其有用。若要保存克隆的定义，您必须更改一个或多个度量、聚合、时间维度或可调整指标筛选器，以使克隆的定义与原始定义不相同。有关详细信息，请参见[克隆指标定义](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#clone)。

![“克隆定义”按钮](/tableau/current/zh-cn/online/zh-cn/Img/pulse_clone_definition.png)

#### 通过增强型问答询问有关滚动时间段的问题

现在，您可以询问过去 7 天、14 天、30 天、60 天或 90 天内您的数据发生了什么。增强型问答将提供使用可应用于指标的相同滚动日期窗口筛选器分析该精确时间段的答案。若要访问增强型问答，请选择指标上的“提问”按钮，然后选择增强型问答问题。或者，从 Pulse 主页中，选择一组指标的增强问答问题之一。增强型问答需要 Tableau+ 许可版本。

![最近 14 天时间段的增强型问答结果](/tableau/current/zh-cn/online/zh-cn/Img/pulse_discover_last_14_days.png)

### 2025 年 9 月 11 日新增

#### 设置可根据数据动态调整的日期偏移

对于涵盖期初至今时间范围的指标，为指标显示的值适用于今天的日期。如果指标的数据源没有今天的数据，则指标值为 null。在指标定义上设置动态日期偏移，以便指标显示过去某个日期的值而不是 null。通过动态偏移，Tableau Pulse 会调整指标的时间序列，使其以具有数据的最近日期结束。有关详细信息，请参见[设置日期偏移](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#date-offset)。

![动态偏移时间设置](/tableau/current/zh-cn/online/zh-cn/Img/pulse_dynamic_offset.png)

#### 更易于阅读 Discover 简报

增强型问答 (Discover) 现在使用智能 Markdown 格式来生成易于阅读的见解摘要。AI 生成的见解摘要自动构建，包含标题、要点和摘要，使您可以更轻松地快速浏览和理解您的见解。

**注意：**Discover 中的见解摘要当前不支持自定义格式设置控制。

![Discover 见解概要](/tableau/current/zh-cn/online/zh-cn/Img/pulse_discover_formatted_briefs.png)

### 2025 年 8 月 28 日新增

#### 在细分图表上显示更多促成因素

想知道不同的维度成员对指标的贡献如何？选择“显示更多”以在细分图表上列出更多促成因素。细分图表一开始显示 7 个促成因素，每次选择“显示更多”时会再显示 7 个促成因素，总共最多可显示 50 个促成因素。

![“显示更多促成因素”按钮](/tableau/current/zh-cn/online/zh-cn/Img/pulse_show_more.png)

#### 将指标的时间范围设置为滚动时间窗口

滚动窗口显示最近 7 天、14 天、30 天、60 天或 90 天的数据。您还可以选择一个窗口，该窗口以月为单位显示 1 年的数据，并且该窗口以最近一个完整的月结束。这些指标的比较期遵循相同的滚动窗口。

若要调整时间范围，请选择指标上的“筛选器”选项。设置此筛选器时，如果尚不存在具有这些筛选器的指标，则会创建一个新指标。请务必关注筛选后的指标来跟踪它。关注者不会从的上一个指标延续下来。

![滚动时间窗口选项](/tableau/current/zh-cn/online/zh-cn/Img/pulse_rolling_window.gif)

#### 使用生成式 AI 在探索指标时提出问题 (Tableau+)

对于任何指标，您都可以单击“提问”以使用语义搜索提出问题，或使用生成式 AI 进行深入研究。在同一界面中，使用 Ask Q&A 快速查找可信的见解，或使用增强型问答 (Discover) 在同一上下文中进行更具对话性的 LLM 引导式探索。

![关于指标的生成式 AI 问题](/tableau/current/zh-cn/online/zh-cn/Img/pulse_insight_ask_discover.png)

从 Tableau Pulse 中的任何指标详细信息页面中，在“发现热门见解”下单击“提问”按钮。在第一个搜索栏中输入问题，以对检测到的见解运行语义搜索。从搜索结果中，单击带有闪光图标的问题以将增强型问答与 LLM 引导式探索结合使用。在打开的 Discover 页面中，针对您关注的同一指标或相关指标提出后续问题，所有这些都在同一个对话流程中进行。

您可以询问有关共享相同数据源的指标的问题。LLM 回复的响应可能因可用数据和见解范围而异。仅在 Tableau+ 中可用。

#### 增强型问答 (Discover) 体验和见解摘要中现在支持地理感知 LLM 请求路由

Tableau Pulse 增强型问答 (Discover) 现在支持使用 Azure Open AI 通过 Einstein GPT 网关进行地理感知 LLM 路由。（需要 Tableau+ 或 Einstein 1。）LLM 请求将根据您的 Salesforce 组织路由到最近的受支持区域，这改善了延迟并支持数据驻留要求。发现请求是使用您的 Salesforce 组织 ID 发出的，该 ID 允许在使用必要的权利时屏蔽和路由控制。Tableau Pulse 中的见解摘要使用 Tableau 管理的组织 Id，也支持地理感知 LLM 查询。

除了必要的权利外，不需要手动设置或区域选择。当与付费权利绑定时，可以控制屏蔽。

如果最近的区域不可用或超载，流量会自动回退到美国的 Azure OpenAI 位置。来自任何 Azure OpenAI 区域的回退始终路由到美国 Azure OpenAI 区域，从不直接路由到 OpenAI。有关详细信息，请参见 [Einstein 生成式 AI 平台上的地理感知 LLM 请求路由](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm)。

无法禁用回退设置。只有 Tableau+ 客户具有审核日志访问权限，可以查看何时发生回退，并可以从审核日志中获取回退事件数据。

### 2025 年 8 月 14 日新增

#### 通过“相关指标”见解了解相关指标的相似或不同之处

相关指标是一种新的见解类型，可以回答诸如“客户满意度与等待时间有何关系？”等问题Tableau Pulse 现在可以显示某个指标与另一个已被标记为考虑候选指标的相似或不同之处。

![显示相关性的指标图表](/tableau/current/zh-cn/online/zh-cn/Img/pulse_insight_correlated_metric.png)

编辑指标定义时，您最多可以为 Tableau Pulse 选择最多五个候选项，以考虑与指标的相关性。这些候选项是您认为与指标相关的指标定义，并且预计会以相似或非常不同的方式移动。

![用于选择相关候选项的选项](/tableau/current/zh-cn/online/zh-cn/Img/pulse_insight_correlated_metric_candidates.png)

有关设置相关指标的详细信息，请参见[配置见解](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#configure-insights)。

#### 在适用于 Microsoft Teams 的 Tableau 应用程序中了解 Tableau Pulse 见解和通知

Tableau 应用程序中现在提供了更多 Tableau Pulse 功能。

- 见解摘要：查看 Tableau Pulse 主页上的见解摘要，大致了解数据的重要变化。
- 通知：查看您关注的指标发生不利变化的通知。
- 以您的首选语言显示的指标见解：为各个指标显示的见解自动反映为 Microsoft Teams 设置的语言。请注意，见解摘要使用为 Tableau 应用程序设置的语言，该语言是与 Microsoft Teams 语言设置不同的设置。

![Microsoft Teams 应用程序中的 Tableau Pulse](/tableau/current/zh-cn/online/zh-cn/Img/pulse_teams_app.png)

有关适用于 Microsoft Teams 的 Tableau 应用程序的信息，请参见[设置指南：适用于 Microsoft Teams 的 Tableau 应用程序](https://github.com/tableau/tableau-app-msft-teams)。

### 2025 年 8 月 7 日新增

#### 在指标细分图表上显示目标或阈值

在指标的“细分”选项卡上，您可以更改图表详细信息以显示目标或阈值数据。仅当在指标定义中设置了数据源目标或阈值时，才会显示此选项。您可以通过调整指标定义的见解设置上的“目标和阈值细分”见解来关闭此选项。有关调整见解的信息，请参见[配置见解](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#configure-insights)。有关指标详情的信息，请参见[详细探索指标、调整时间范围或应用筛选器](https://help.tableau.com/current/online/zh-cn/pulse_explore_metrics.htm#explore-detail)。

![图表详细信息选项](/tableau/current/zh-cn/online/zh-cn/Img/pulse_chart_detail.png)

#### 获取非周期 Slack 警报

如果您没有计划在 Tableau Pulse 识别通知的那一天接收 Slack 摘要，您现在会收到包含该通知的 Slack 消息。Tableau Pulse 每 24 小时检查您关注的指标，看看它们是否已经越过了不利的阈值范围，或者数据是否有新的不利趋势。在您接收 Slack 摘要的日子里，通知会显示在摘要的顶部，而不是显示为单独的消息。有关通知的详细信息，请参见[获取 Tableau Pulse 通知](https://help.tableau.com/current/online/zh-cn/pulse_alerts.htm)。

![Slack 中的 Tableau Pulse 通知](/tableau/current/zh-cn/online/zh-cn/Img/pulse_slack_alert.png)

### 2025 年 7 月 24 日新增

#### 获取阈值通知

当您关注的指标进入不利的阈值范围时，您会在电子邮件、Slack 和 Tableau Mobile 中收到通知，并且 Tableau Pulse 站点上会显示通知。有关详细信息，请参见[获取 Tableau Pulse 通知](https://help.tableau.com/current/online/zh-cn/pulse_alerts.htm)。

![超过阈值通知](/tableau/current/zh-cn/online/zh-cn/Img/pulse_threshold_crossed_alert.png)

#### 设置不利阈值范围

定义指标应高于还是低于阈值。您可以为数据源阈值和手动阈值设置不利范围。当指标的聚合值进入不利范围时，Tableau Pulse 会生成阈值通知。有关详细信息，请参见[配置数据源目标和阈值](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#ds-goal)以及[创建手动目标或阈值](https://help.tableau.com/current/online/zh-cn/pulse_goals.htm#create-goal)。

![不利阈值范围设置](/tableau/current/zh-cn/online/zh-cn/Img/pulse_threshold_unfavorable_range.png)

#### 搜索指标定义并对其进行排序

在“浏览指标”选项卡上，选择搜索图标以搜索指标定义的列表。选择“已认证”、“指标定义”或“指标”列标题以按这些列进行排序。

![搜索指标定义](/tableau/current/zh-cn/online/zh-cn/Img/pulse_search_definitions.png)

### 2025 年 7 月 10 日新增

#### 通过跨指标分析发现跨多个指标的见解

增强型问答 (Discover) 现在支持跨指标分析，允许您并排比较指标并呈现有意义的模式。它可以突出显示共同的贡献者，检测趋势何时一起或向相反方向移动，标记多个指标中的异常值实体，并识别共同高于或低于预期范围的指标，所有这些都在单个自然语言响应中完成。有关详细信息，请参见[在 Tableau Pulse 中提出问题并发现见解](https://help.tableau.com/current/online/zh-cn/pulse_ask_discover_qa.htm)。

### 2025 年 6 月 5 日新增

#### 通过非周期通知电子邮件随时了解情况

现在，如果 Tableau Pulse 在您不打算接收摘要的那一天发现通知，它就会发送电子邮件。以前，通知仅作为摘要的一部分发送。如果您的摘要频率设置为每周或每月，则在没有摘要的日子里，您不会收到有关通知的电子邮件通知。有关通知的详细信息，请参见[获取 Tableau Pulse 通知](https://help.tableau.com/current/online/zh-cn/pulse_alerts.htm)。

![Tableau Pulse 通知电子邮件](/tableau/current/zh-cn/online/zh-cn/Img/pulse_alert_email.png)

### 2025 年 5 月 22 日新增

#### 为指标设置阈值

通过设置数据源或手动阈值来衡量指标相对于阈值的表现。数据源阈值是您根据指标定义设置的动态值。手动阈值是您为单个指标设置的单个静态值。查看指标的任何人都会看到阈值。有关详细信息，请参见[配置数据源目标和阈值](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#ds-goal)和[使用 Tableau Pulse 设置手动目标](https://help.tableau.com/current/online/zh-cn/pulse_goals.htm)。

![在指标上设置的阈值](/tableau/current/zh-cn/online/zh-cn/Img/pulse_threshold.png)

### 2025 年 5 月 7 日新增

#### 设置自定义日历

如果标准公历不适合贵组织的数据，请设置自定义日历。您现在可以灵活地配置日历，例如 4-5-4 零售日历。Tableau Pulse 基于自定义日历聚合不同时间范围和比较期间的指标数据。有关详细信息，请参见[设置自定义日历](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#custom-calendar)。

![自定义日历设置](/tableau/current/zh-cn/online/zh-cn/Img/pulse_custom_calendar.png)

#### 在增强型问答 (Discover) 中根据维度成员提出问题

让您的用户自由追随他们的好奇心，探索不同的区域、细分市场或时间段，所有这些都是通过增强型问答 (Discover) 中的自然语言完成的。Discover 现在可以处理基于维度值（区域、产品、细分市场）筛选指标的问题，或者比较维度成员（西部与东部）以发现有意义的模式。

例如，您可以要求“显示加利福尼亚州的销售额”或“比较亚太地区与欧洲、中东和非洲地区”，以自动将您的探索扩展到整套兼容指标。有关详细信息，请参见[在 Tableau Pulse 中提出问题并发现见解](https://help.tableau.com/current/online/zh-cn/pulse_ask_discover_qa.htm#top)。

![“发现”页面，其中包含有关用于确定上下文范围的维度成员的问题](/tableau/current/zh-cn/online/zh-cn/Img/pulse_discover_dimension_question.png)

#### 通过增强型问答 (Discover) 以您的首选语言提出问题并获得答复

增强型问答 (Discover) 现在支持多语言问题和响应，与 Tableau Cloud 支持的语言保持一致。建议的问题、后续问题和见解简报会根据站点的语言设置进行调整。当您提出问题时，Discover 会检测您的输入语言，并返回该语言的 LLM 响应 - 即使它与站点或数据语言不同。指标名称和筛选器始终保留其原始制作语言，以保持清晰和一致性。有关详细信息，请参见[Pulse 中的 Tableau Agent 中对问题和回复的多语言支持](https://help.tableau.com/current/online/zh-cn/pulse_ask_discover_qa.htm#Multilin)。

![“增强型问答 (Discover)”页面，包含西班牙语的见解摘要和问题](/tableau/current/zh-cn/online/zh-cn/Img/pulse_discover_multilingual.png)

### 2025 年 4 月 24 日新增

#### 认证指标定义

通过认证指标定义，告诉其他人某个指标定义是可信和推荐的。认证徽章将出现在基于认证定义的指标上。该徽章可帮助用户自信地依靠这些指标做出业务决策。

您需要在作为编辑或创建定义一部分的新治理步骤中认证指标定义。指标定义的现有权限设置也已移至治理步骤。有关详细信息，请参见[配置治理](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#configure-governance)。

![认证定义切换](/tableau/current/zh-cn/online/zh-cn/Img/pulse_certified_definition.png)

### 2025 年 4 月 10 日新增

#### 自定义见解摘要中的指标

当您关注某个指标时，有关该指标的显着变化可能会出现在 Tableau Pulse 主页顶部的见解摘要以及 Slack 和电子邮件摘要中。现在，您可以通过屏蔽指标来进一步自定义这些摘要。将指标屏蔽时，有关该特定指标的见解将从摘要中移除，而不会取消关注该指标。有关详细信息，请参见[自定义主页和摘要](https://help.tableau.com/current/online/zh-cn/pulse_explore_metrics.htm#Grouping)。

### 2025 年 3 月 27 日新增

#### 为指标设置自定义比较日期

对于筛选为“今天”或“昨天”的指标，自定义比较将覆盖与前一天或一年前同一天的比较。此比较选项允许您比较每年不在同一日期的事件的数据。有关详细信息，请参见[设置自定义每日比较](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#custom-daily)。

![自定义每日比较和参考日期设置](/tableau/current/zh-cn/online/zh-cn/Img/pulse_custom_comparison.png)

#### 选择指标值的小数位数

如果需要使用一致的小数位数设置数据格式，则可以选择从 0 到 5 的精确数字。默认情况下，Tableau Pulse 会自动确定要显示的小数位数，值越大显示的小数位数越少。有关详细信息，请参见[定义指标选项](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#options)。

![小数位选项 0 到 5](/tableau/current/zh-cn/online/zh-cn/Img/pulse_decimal_places.png)

2025 年 3 月 13 日新增

#### 通过增强型问答功能发现更多见解 (Tableau+)

增强型问答 (Discover) 可以更轻松地探索跨业务关键指标组的见解，然后在“发现”页面上进行更深入的挖掘。当 Tableau Pulse 中的指标按数据源、定义或时间范围分组时，Discover 会使用统计算法来检查分组指标并发现相关、有趣且值得研究的见解。

![Tableau Pulse 中的“发现”页面，其中包含见解简要、指标来源以及用户输入的新问题](/tableau/current/zh-cn/online/zh-cn/Img/pulse_discover_intro.png)

增强型问答体验提供了直观的关键见解、相关可视化项、来源参考和建议的后续问题，以帮助您深入挖掘。由于它由 Tableau 中的 AI 提供支持，因此您可以用自己的语言提出问题，以获得与您的数据相关的自然语言答案。

增强型问答 (Discover) 是 Tableau Pulse 中的一项 Tableau+ 高级功能，可在 Web 和移动设备上使用。增强型问答 (Discover) 必须在 Tableau Cloud 站点设置中启用，并且需要连接到为所选 Salesforce 组织设置了 Einstein 生成式 AI 的 Salesforce 组织。有关详细信息，请参见[在 Tableau Pulse 中提出问题并发现见解](https://help.tableau.com/current/online/zh-cn/pulse_ask_discover_qa.htm)和 [启用 Pulse 中的 Tableau Agent](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm#tableau-enhancedQA-discover)。

#### 任何语言的 Ask Q&A 都可以实现更好的语义匹配

当您使用 Ask Q&A 时，启用此设置可增强任何语言的语义匹配。当此设置打开时，问题和见解文本将作为语义匹配的一部分发送给 OpenAI。对 OpenAI 的所有调用都会经过 [Einstein 信任层](https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm&type=5)。有关详细信息，请参见[在 Tableau 中为 Ask Q&A 启用更好的语义匹配](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm#tableau-better-semantic-match-ask)

#### 获取新的不利趋势通知

如果 Tableau Pulse 检测到您关注的指标数据中出现了新的不利趋势，您会在电子邮件和 Slack 摘要中收到有关该趋势的通知。如果使用 Tableau Mobile，您还会在移动设备上收到通知。有关详细信息，请参见[获取 Tableau Pulse 通知](https://help.tableau.com/current/online/zh-cn/pulse_alerts.htm)。

![Tableau Mobile Pulse 针对新的不利趋势发出警报](/tableau/current/zh-cn/online/zh-cn/Img/pulse_mobile_alert.png)

#### 控制谁可以从数据源创建指标定义

数据源具有新的“创建指标定义”权限功能。通过此功能，您现在可以分别控制谁可以从数据源创建指标定义以及谁可以查看使用该数据源的指标。有关详细信息，请参见[用于创建指标定义的权限](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm#permissions-create-definition)。

![“创建指标定义”的数据源权限](/tableau/current/zh-cn/online/zh-cn/Img/pulse_data_source_permission.png)

#### 调整 Tableau Pulse 开始生成摘要的时间

Tableau 站点管理员可以设置 Tableau Pulse 开始生成电子邮件和 Slack 摘要的时间。这样，如果您的数据在特定时间刷新，摘要将反映最新的数据。有关详细信息，请参见[配置摘要](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm#digest-time)。

![摘要开始时间的站点设置](/tableau/current/zh-cn/online/zh-cn/Img/pulse_digest_site_setting.png)

#### 设置数据源目标的聚合类型

您现在可以选择 Tableau Pulse 如何聚合数据源目标的数据。度量可聚合为总和、平均值、中值、最大值或最小值，维度可聚合为计数或非重复计数以生成度量。以前，所有数据源目标都聚合为总和。此外，您现在可以为使用任何聚合的指标定义设置数据源目标。以前，您只能为将度量聚合为总和或计数的指标定义创建数据源目标。有关详细信息，请参见[配置数据源目标和阈值](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#ds-goal)。

![数据源目标聚合选择器](/tableau/current/zh-cn/online/zh-cn/Img/pulse_ds_goal_aggregation.png)

#### 创建高级数据源目标

高级编辑器允许您使用熟悉的 Tableau 可视化项制作环境创建数据源目标。您可以使用高级编辑器根据计算字段创建目标。有关详细信息，请参见[配置数据源目标和阈值](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#ds-goal)。

![数据源目标高级目标选项](/tableau/current/zh-cn/online/zh-cn/Img/pulse_ds_goal_advanced.png)

2025 年 1 月新增

#### Tableau Pulse 数据源目标

创建或编辑指标定义时，您可以设置使用数据源中的字段来指定目标值的目标。该目标根据定义出现在指标上，并根据指标的时间范围进行汇总。有关详细信息，请参见[配置数据源目标和阈值](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#ds-goal)和[指标定义的数据源要求](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#ds-requirement-goals)。

#### Tableau Pulse 提供 14 种语言版本

Tableau Pulse 现在反映用户在 Tableau Cloud 上设置的语言和区域设置，以及在 Tableau Mobile 上为设备设置的语言。Tableau 支持英语（美国）、英语（英国）、法语（法国）、法语（加拿大）、德语、意大利语、西班牙语、巴西葡萄牙语、瑞典语、日语、朝鲜语、繁体中文、简体中文和泰语。有关详细信息，请参见 [Tableau Cloud 技术规格](https://www.tableau.com/zh-cn/products/techspecs)。

#### Tableau Pulse 链接至相关内容

创建或编辑指标定义时，您可以添加相关内容的链接。这些链接出现在每个指标的“见解探索”页面上。考虑包含相关仪表板、Slack 频道或工作流程的链接，以帮助其他人跟进数据。有关详细信息，请参见[配置核心定义](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#create)。

#### Tableau Pulse 仪表板对象的新边框样式

在仪表板中嵌入指标时，您可以选择 Tableau Pulse 样式选项，以便仪表板对象类似于 Tableau Pulse 中的圆角指标卡。如果没有此样式选项，仪表板上的指标将类似于其他无边框仪表板对象。有关详细信息，请参见[向仪表板中添加指标和从仪表板创建指标](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#dashboard-object)。

2024 年 12 月新增

#### 关闭 Tableau Pulse 中的意外值见解

在指标定义设置（“见解”选项卡）中，您可以关闭意外值见解以隐藏文本描述和预期范围（图表中的蓝色阴影带）。有关详细信息，请参见[Tableau Pulse 中的见解类型](https://help.tableau.com/current/online/zh-cn/pulse_insights_platform_insight_types.htm#InsightTypesList)。

2024 年 11 月新增

#### Tableau Pulse 个性化见解排名设置

管理员可以在站点设置中关闭或打开 Tableau Pulse 个性化见解排名，与部署 Tableau Pulse 的设置无关。有关详细信息，请参见[关闭个性化见解排名](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm#PersonalizedInsightRankingSet)。

2024 年 9 月新增

#### Tableau Pulse 货币设置

当您将定义设置为使用货币数字格式时，您现在可以设置使用哪个国家的货币，Tableau Pulse 将显示该货币符号和数字格式。

### 2024 年 8 月新增

#### Tableau Pulse 仪表板对象

您现在可以将 Pulse 指标对象添加到仪表板。添加此对象时，可以从连接到工作簿使用的相同已发布数据源的指标中进行选择。有关详细信息，请参见[向仪表板中添加指标和从仪表板创建指标](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#dashboard-object)。

#### Tableau Pulse 分组和排序

通过对指标进行分组和排序来自定义 Tableau Pulse 主页和摘要。您现在可以根据您最近关注指标的时间对指标进行排序，或者对共享指标定义或数据源的指标进行分组。有关详细信息，请参见[自定义主页和摘要](https://help.tableau.com/current/online/zh-cn/pulse_explore_metrics.htm#Grouping)。

#### Tableau Pulse 目标

在 Tableau Pulse 中创建目标以跟踪指标实现该目标的进度。创建目标后，您将在 Tableau Pulse 摘要和 Tableau Pulse 主页上看到实现该目标的进度。有关详细信息，请参见[使用 Tableau Pulse 设置手动目标](https://help.tableau.com/current/online/zh-cn/pulse_goals.htm)。

#### Tableau Pulse 改进了探索见解的“询问”体验

询问有关指标的更多问题，以获取基于相同指标定义的见解建议。您现在可以输入调整时间粒度和为当前指标视图应用维度筛选器的问题。例如，“上周加州的销售额”、“放大技术”或“昨天怎么样？”有关详细信息，请参见 [Tableau Pulse 如何通过问答方式实现 NLP，从而帮助每个人](https://www.tableau.com/zh-cn/blog/how-tableau-pulse-approaches-nlp-with-qa)。

#### Tableau Pulse for Salesforce 应用程序

Pulse for Salesforce 应用程序将您的 Salesforce 组织与 Tableau 连接起来，根据您的 Salesforce 数据创建指标，并在 Salesforce 中显示这些指标。有关详细信息，请参见[设置 Pulse for Salesforce 应用程序](https://help.tableau.com/current/online/zh-cn/pulse_salesforce.htm)。

2024 年 7 月新增

#### Tableau Pulse 最小时间粒度

您现在可以为指标定义设置最小时间粒度，从而限制用户在通过筛选创建指标时可以选择的时间范围。这可以防止用户选择导致图表为空的时间范围，因为该粒度的数据不存在。有关详细信息，请参见[定义指标值](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#Define)。

#### 基于数据源的 Tableau Pulse 周开始时间

如果指标所连接的数据源的周开始日期与默认值（星期日）不同，则指标将反映该开始日期。对于处理每周值的指标图表和见解来说，该天显示为一周的第一天。

#### Tableau Pulse 限制指标定义编辑

您可以限制谁可以编辑或删除指标定义，以便只有特定用户和组才有访问权限。有关详细信息，请参见[限制对定义以及手动目标和阈值的编辑](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#edit-permissions)。

#### Tableau Pulse 记录级异常值见解类型

现在有一种新的见解类型，即记录级异常值，可帮助您轻松发现数据中影响指标值的异常值。在一段时间内指标的行级值的上下文中，此见解类型显示指标的极高值或极低值。有关详细信息，请参见[Tableau Pulse 中的见解类型](https://help.tableau.com/current/online/zh-cn/pulse_insights_platform_insight_types.htm#InsightTypesList)。

#### Tableau Pulse 异常值见解设置

打开或关闭记录级异常值见解类型以控制 Tableau Pulse 是否在数据中查找极高或极低的值。有关详细信息，请参见[配置见解](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#configure-insights)。

2024 年 6 月新增

#### Tableau Pulse 日期偏移

现在，您可以将日期偏移添加到指标定义中，将时间序列中的终点从“今天”更改为过去几天。有关详细信息，请参见[定义指标值](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#Define)。

#### Tableau Pulse 可调指标筛选器的改进

当定义筛选器已应用于指标定义时，您可以选择的度指标筛选器选项现在仅显示相关值。这意味着，例如，如果指标定义的定义筛选器设置为将数据限制在某个区域，则只有该区域的城市才会显示为可调指标筛选器的选项。

#### Tableau Pulse 个性化见解排名

通过让 Tableau Pulse 了解您认为最有价值的见解，增强您的见解体验。您对见解的赞成和反对的反馈会影响您首先看到的见解。

#### Slack 中的 Tableau Pulse 图表

当您在 Slack 中查看 Tableau Pulse 摘要时，您现在将看到一个显示该期间数据的迷你图。

2024 年 3 月新增

#### Tableau Pulse 改进了仪表板的指标建议

当您探索仪表板的推荐指标时，Tableau 现在会显示更多相关和信息丰富的建议。此外，数据源中的计算字段现在会出现在建议中。

#### 指标定义中的 Tableau Pulse 预聚合字段

创建定义时，现在可以选择数据源中预聚合的字段，并将其用作度量。

#### 为指标显示的 Tableau Pulse 已应用筛选器

当您访问指标的“见解探索”页面时，应用于该指标的特定筛选器现在会在图表上方列出。

#### Tableau Pulse 改进了导航选项

Tableau Pulse Sparkle（“见解探索”页面的左上角）现在包括用于导航到 Tableau Cloud 主页和已关注指标的下拉选项。

#### Tableau Pulse 针对见解的特别问题

在引导式见解体验中，单击“提问”按钮，输入您自己的与某个指标的见解相关的问题。接收语义匹配的建议以获得更多见解。有关详细信息，请参见 [Tableau Pulse 如何通过问答方式实现 NLP，从而帮助每个人](https://www.tableau.com/zh-cn/blog/how-tableau-pulse-approaches-nlp-with-qa)。

2024 年 2 月新增

#### Tableau Pulse 关注指标

调整筛选器值，并关注基于相同定义的不同指标。当您关注某个指标时，时间段和筛选器选择将保留在 Tableau Pulse 主页和摘要中。有关详细信息，请参见[关注指标](https://help.tableau.com/current/online/zh-cn/pulse_explore_metrics.htm#follow)。

#### Tableau Pulse 引导式见解

Tableau Pulse 通过针对它检测到的指标的每个见解提出问题，提供了探索数据的途径。当您点击有关数据的建议问题时，答案会显示在易于阅读的图表中，其中包含有关基础数据的见解。有关详细信息，请参见[详细探索指标、调整时间范围或应用筛选器](https://help.tableau.com/current/online/zh-cn/pulse_explore_metrics.htm#explore-detail)。

#### Tableau Pulse 见解平台

见解平台可自动检测指标的驱动因素、趋势、贡献者和异常值。它使用自然语言和视觉解释主动标记和描述重要的见解。有关详细信息，请参见[Tableau Pulse 中的见解平台和见解类型](https://help.tableau.com/current/online/zh-cn/pulse_insights_platform_insight_types.htm)。

#### Tableau Pulse 见解摘要

Tableau Pulse 会查看您关注的指标，并利用 Tableau 中的 AI 来总结最重要的见解。见解摘要使用大型语言模型 (LLM) 以简单的语言提供个性化概述。Tableau 中的 AI 构建于 Einstein 信任层之上，这意味着它可以在不损害数据安全和隐私的情况下实现可信、合乎道德且开放的 AI 驱动体验。有关详细信息，请参见[见解摘要突出显示感兴趣的指标](https://help.tableau.com/current/online/zh-cn/pulse_insights_platform_insight_types.htm#insight-summaries)。

#### Tableau Pulse 指标层

指标层为您的数据提供了单一的真实来源。创建指标定义以指定指标所基于的核心元数据，然后调整筛选器和时间选项来为不同的关注者组创建指标。有关详细信息，请参见[使用 Tableau Pulse 创建指标](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm)。

#### Tableau Pulse 推荐的仪表板指标

通过选择为 Tableau 仪表板显示的推荐指标，在创建指标方面取得先机。有关详细信息，请参见[向仪表板中添加指标和从仪表板创建指标](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#recommended-metrics)。

#### Tableau Pulse 部署设置

选择为单个用户组或 Tableau 站点上的所有用户部署 Tableau Pulse。有关详细信息，请参见[为您的站点部署 Tableau Pulse](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm#site-setting)。

#### Tableau Pulse 见解摘要设置

可以独立于用于部署 Tableau Pulse 的站点设置来打开或关闭见解摘要。有关详细信息，请参见[适用于 Tableau Pulse 的 Tableau 中的 AI](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm#tableau-ai)。

#### Tableau Pulse 会计日历支持

Tableau Pulse 现在反映已在数据源或数据源中的特定字段上设置的会计日历。有关详细信息，请参见[会计日历如何与指标配合使用](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#fiscal)。

#### Tableau Pulse 在线管理见解

Tableau Puse元数据已添加到在线管理见解的“站点内容”、“用户”和“订阅”数据源中。管理员可以使用这些数据源来了解站点上的定义和指标。有关详细信息，请参见[使用“在线管理见解”创建自定义视图](https://help.tableau.com/current/online/zh-cn/adminview_insights.htm)。

#### Tableau Pulse 主要时间对比

现在，您可以将主要时间对比设置为指标定义的一部分，并且基于该定义的所有指标都将在摘要和见解中使用该对比。有关详细信息，请参见[定义指标值](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#Define)。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 80c5465ca6bbace32bf35124d3350ba63501df4939f858ac2f4ac27b6c3743c0
title: 获取 Tableau Pulse 通知
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/pulse_alerts.md
canonical_url: https://help.tableau.com/current/online/zh-cn/pulse_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ba3c9967673be595168b6aa13d13ac8e56addbca7324569bf9ece5137f740a2
description: Get Tableau Pulse alerts when important changes happen to metrics that you follow.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 获取 Tableau Pulse 通知

当您关注的指标越过不利的阈值范围或出现新的不利趋势时，Tableau Pulse 会提醒您。这些通知会出现在您的电子邮件和 Slack 摘要中，并以移动通知的形式发送，以便您不会错过数据的重要变化。如果您将摘要频率设置为每周或每月，Tableau Pulse 会发送一封电子邮件和 Slack 消息，其中包含在您未收到摘要的日子里发现的任何通知。

## Tableau Pulse 如何识别通知

Tableau Pulse 会每 24 小时检查一次是否有通知。此检查与 Tableau Pulse 生成电子邮件和 Slack 摘要同时进行。如果发现阈值或趋势通知，则会在当天的摘要中包含通知。如果您未计划在当天收到摘要，Tableau Pulse 会发送通知电子邮件和 Slack 消息。这些不定期消息在一天中正常发送摘要的同一时间发送。通知徽章还会在接下来的 24 小时内出现在受影响的指标卡上和该指标的“见解探索”页面上，直到下次 Tableau Pulse 检查是否有通知为止。

### 越过阈值通知

对于定义了不利阈值范围的指标，当聚合指标值进入不利范围时，Tableau Pulse 会提醒您。聚合指标值是指标范围范围内整个时间范围的值，例如当月的度量总和。此聚合值显示在指标卡和“见解探索”页面的顶部。某些指标具有显示非累积值的图表。如果其中一个非累积值进入不利阈值范围，则不会触发通知，除非该更改导致聚合值进入不利范围。

仅当指标最初进入不利范围时，Tableau Pulse 才会通知您。当值保持在不利范围内时，您不会继续收到通知。但是，如果聚合值回到有利范围，然后再次进入不利阈值范围，您将收到另一条通知。

### 趋势变化通知

Tableau Pulse 见解平台监控指标以检测数据的重要变化。趋势变化通知是见解平台寻找的见解类型之一。有关 Tableau Pulse 见解的详细信息，请参见[Tableau Pulse 中的见解平台和见解类型](https://help.tableau.com/current/online/zh-cn/pulse_insights_platform_insight_types.htm)。

如果指标出现新的不利趋势，则会触发趋势变化通知。

- 要成为新趋势，趋势必须与当前趋势显著不同。这种变化可能是之前趋势的变陡、变平或逆转。
- 必须在指标定义上设置情绪，以确定值的上升或下降是不利的。
- 趋势变化必须至少发生在三个周期内。从有利方向到不利方向的单日变化并不构成趋势。

Tableau Pulse 只会在最初发现趋势的那一天提醒您。当相同趋势持续时，您将不会继续收到通知。由于见解平台在识别趋势时会考虑数据中的模式，因此您不会收到预期季节性变化的通知。

在指标页面上，选择趋势变化徽章，然后选择“转到见解”以查看有关趋势的详细信息。

![趋势变化徽章](/tableau/current/zh-cn/online/zh-cn/Img/pulse_trend_change_badge.png)

浏览图表以了解构成不利趋势的数据点。

![趋势变化图表](/tableau/current/zh-cn/online/zh-cn/Img/pulse_trend_change_chart.png)

## 查看新通知

通知会出现在电子邮件和 Slack 中、您关注的指标上，并显示为移动通知。

<table class="table--plain"><thead><tr><th width="30%">地点</th><th>通知描述</th></tr></thead><tbody><tr><td>电子邮件和 Slack 摘要</td><td>通知列于摘要的顶部。摘要中显示的通知是在生成摘要时发现的通知。通知不会以每周或每月摘要形式汇总。</td></tr><tr><td>电子邮件和 Slack</td><td>如果 Tableau Pulse 在您未计划接收摘要的那一天发现通知，您将收到包含这些通知的电子邮件和 Slack 消息。</td></tr><tr><td>Tableau 主页</td><td>通知出现在主页顶部的 Tableau Pulse 通知中心。通知会持续出现 24 小时，直到下次 Tableau Pulse 检查是否有新的不利趋势为止。<p><img src="https://help.tableau.com/current/online/zh-cn/Img/pulse_homepage_alert_center.png" alt="Tableau Pulse 通知中心"></p><p>通知徽章也会出现在您关注的指标上。当您浏览或搜索您未关注的指标时，您不会看到通知。</p></td></tr><tr><td>Tableau Mobile</td><td>如果您的设备上运行着 Tableau Mobile，您将收到相关通知的移动通知。如果您完全退出 Tableau Mobile 应用，则不会收到通知。若要关闭移动设备上的通知，请调整设备的 Tableau Mobile 通知设置。</td></tr></tbody></table>

## 针对指标关闭通知

您会收到您关注的所有指标的通知。您可以针对单个指标关闭通知。

1. 打开您想要为其关闭通知的指标。
2. 选择操作 (⋯) 菜单，然后选择“关闭通知”。

您可以通过选择操作菜单，然后选择“打开通知”来再次打开通知。

## 控制 Tableau Pulse 是否检查阈值和趋势变化

Tableau Pulse 中没有单独的通知设置。如果指标定义了不利阈值范围，Tableau Pulse 会在该指标进入不利范围时发出通知。

趋势变化通知见解设置控制 Tableau Pulse 是否针对新趋势生成见解，以及是否将新的不利趋势显示为向关注者发出的通知。若要了解如何关闭见解类型，请参见[配置见解](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#configure-insights)。

如果您在指标定义上关闭此见解类型，则更改将应用于基于该定义的所有指标。该设置还会关闭指标的“见解探索”页面上的趋势见解。如果不关闭见解，就无法关闭通知。

关闭见解类型不会立即从受影响的指标中删除通知。下次 Tableau Pulse 检查通知并生成摘要时，通知将被移除，这可能需要长达 24 小时。
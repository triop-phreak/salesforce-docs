---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 272f2698dd60cd4224e3cb2973a4f3e4e79a2793bdfed4854d580b9d32875635
title: Tableau Mobile 入门指南
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/mobile/mobile-user/tableau_mobile_get_started.md
canonical_url: https://help.tableau.com/current/mobile/mobile-user/zh-cn/tableau_mobile_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e0b1e9660e3645cdca4a81510a4be4f66410d472d97430b5d11c4938f118a23a
description: 提示：想要为您的组织部署 Tableau Mobile？请参见 Tableau Mobile 部署指南。
---
[跳转到主要内容](#main-content)

# Tableau Mobile 入门指南

> [!TIP]
> 
> **提示**：想要为您的组织部署 Tableau Mobile？请参见 [Tableau Mobile 部署指南](https://help.tableau.com/current/mobile/mobile-admin/zh-cn/admin_mobile_intro.htm)。

## 发行说明

### 2026 年 10 月新增

#### 使用语音控制 Tableau Mobile

您现在可以使用语音命令导航 Tableau 内容并查看通知和预警。这些命令当前仅适用于 iOS。若要使用这些命令，请先打开 iOS 版 VoiceOver。有关语音命令的完整列表，请参见[使用语音命令导航（仅限 iOS）](https://help.tableau.com/current/mobile/mobile-user/zh-cn/tableau_mobile_explore.htm#voice)。

**警告：**升级到 iOS 27 可能会导致您无法登录 Tableau Server 或 Tableau Cloud。有关详细信息，请参见 [Tableau Mobile 登录在 iOS 27 上可能会失败](https://help.salesforce.com/s/articleView?id=005460854&type=1)。

### 2026 年 8 月新增

#### 了解带有屏幕阅读器摘要的指标图表

通过“屏幕阅读器的 AI 摘要”设置，Tableau Mobile 使用设备上的 AI 功能为 Tableau Pulse 指标生成迷你图的描述。相关描述包括有关图表可视元素的关键详细信息，以便您在使用 iOS 上的 VoiceOver 或 Android 上的 TalkBack 时可以理解您的数据。您的任何数据都不会发送给 AI 提供商。这些描述经过加密并安全地存储在您的设备上。若要了解如何针对 Tableau Mobile 调整设置，请参见[更改设置或切换站点](#Change)。

#### 为 Tableau Mobile for Workspace ONE 应用程序停用做好准备

适用于移动应用程序管理系统的 Tableau Mobile for Workspace ONE 应用程序即将停用。如果您使用的是 Tableau Mobile for Workspace ONE 应用程序，请与您的管理员联系以获取过渡到其他应用程序的帮助。有关应用程序停用的详细信息，请参见[使用移动应用程序管理部署应用程序](https://help.tableau.com/current/mobile/mobile-admin/zh-cn/admin_mobile_intro.htm#deploy-the-app-with-mobile-application-management)。

### 2026 年 7 月新增

#### 在深色模式下查看您的指标

Tableau Pulse 选项卡现在使用您为 Tableau Mobile 设置的主题。您可以在 Tableau Mobile 设置中更改主题。

1. 选择屏幕左上角的菜单图标 (☰)。
2. 选择“设置”。
3. 在“主题”下，选择“深色模式”。

![深色模式下包含指标的 Pulse 选项卡](/tableau/current/zh-cn/mobile/mobile-user/zh-cn/Img/pulse_dark_mode_mobile.png)

#### 调查数据详细信息

您现在可以在 Tableau Mobile 上访问数据详细信息。数据详细信息包含有关视图使用的数据源和字段的信息，以及该视图的使用情况信息。若要访问数据详细信息，请在视图上选择“操作”(⋯) 菜单，然后选择“查看数据详细信息”。

数据详细信息是 Tableau Catalog 的一部分。若要查看数据详细信息，您的 Tableau 许可证必须包括 Data Management，并且您的管理员必须为您的站点启用 Tableau Catalog。有关详细信息，请参见[“关于 Tableau Catalog”](https://help.tableau.com/current/online/zh-cn/dm_catalog_overview.htm)。

![仪表板上的数据详细信息菜单选项](/tableau/current/zh-cn/mobile/mobile-user/zh-cn/Img/mobile_data_details1.png)![显示工作表视图的数据详细信息](/tableau/current/zh-cn/mobile/mobile-user/zh-cn/Img/mobile_data_details2.png)

#### 在设备锁定时同步指标（仅限 iOS）

为系统访问打开新的 Tableau Mobile 设置，以允许 Pulse 指标小部件即使在设备已锁定时也能与您的数据同步。如果您未启用此设置，则仅当您的设备解锁时，小部件才能同步。有关小部件的详细信息，请参见[将 Tableau 小组件配置为在主屏幕上显示指标](https://help.tableau.com/current/mobile/mobile-user/zh-cn/tableau_mobile_interact.htm#widget)。

管理员可以使用 `DisableSystemAccessWhenLocked` AppConfig 设置强制执行此设置。有关详细信息，请参见[使用 AppConfig 自定义 Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/zh-cn/admin_mobile_ace.htm)。

此设置适用于 iOS 设备。Android 设备可以在锁定时与您的数据同步，而无需任何其他配置。

1. 选择屏幕左上角的菜单图标 (☰)。
2. 选择“小部件选项”。
3. 选择屏幕左上角的设置图标。
4. 打开“系统访问”开关。

![小部件设置屏幕上的系统访问设置](/tableau/current/zh-cn/mobile/mobile-user/zh-cn/Img/mobile_system_access.png)

### 2026 年 5 月新增

#### 在工作簿中的工作表之间滑动

在包含多个工作表的工作簿上，您现在可以用三根手指在工作表之间滑动。如果要切换到特定工作表，您仍然可以使用标题中的视图图标来选择该工作表。

![在“Superstore”（超市）工作簿中的工作表之间滑动](/tableau/current/zh-cn/mobile/mobile-user/zh-cn/Img/mobile_switch_sheets.gif)

### 2026 年 4 月新增

#### 在主屏幕上监控 Pulse 指标

若要密切关注您最喜爱的 Pulse 指标，请将 Tableau 小组件添加到主屏幕。为了让小组件显示 Pulse 指标，您需要将指标添加为收藏夹并调整应用程序设置，以便小组件可以访问您的数据。若要了解如何为小组件配置设置和选择指标，请参见[将 Tableau 小组件配置为在主屏幕上显示指标](https://help.tableau.com/current/mobile/mobile-user/zh-cn/tableau_mobile_interact.htm#widget)。

![显示通话时间和等待指标的小部件](/tableau/current/zh-cn/mobile/mobile-user/zh-cn/Img/pulse_mobile_widget.png)

### 2026 年 1 月新增

#### 针对指标关闭通知

当您关注的指标越过不利的阈值范围或出现新的不利趋势时，您会收到通知。如果您不想收到特定指标的通知，请关闭该指标的通知。若要关闭通知，请选择该指标的操作 (⋯) 菜单，然后选择“关闭通知”。或者在通知上向左滑动，然后选择“关闭”。

![向左滑动以关闭通知](/tableau/current/zh-cn/mobile/mobile-user/zh-cn/Img/pulse_mobile_turn_off_alert.png)

若要查看已关闭通知的指标的列表，请选择 Pulse 主屏幕右上角的通知图标，然后选择“通知关闭”选项卡。如果您决定要再次接收通知，请在指标上向左滑动，然后选择“打开”。

### 2025 年 11 月新增

#### 接收有关指标重要更改的推送通知

现在，当 Tableau Mobile 检测到您关注的指标发生不利变化时，它会以推送通知的形式向您发送通知。当指标越过不利阈值范围以及检测到新的不利趋势时，将发送这些通知。点击通知可了解有关这些数据更改的更多信息。

![不利趋势的移动通知](/tableau/current/zh-cn/mobile/mobile-user/zh-cn/Img/pulse_mobile_push_notification.png)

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

### 2025 年 8 月新增

#### 探索 Tableau Pulse 建议

查看“Pulse”选项卡上的“为您推荐”部分，探索趋势指标。选择建议标题将转到包含更多建议的屏幕。在具有 Tableau+ 许可版本的站点上，您还会看到通过增强型问答提出的建议问题。有关这些建议的可见性的信息，请参见[隐藏和显示 Tableau Pulse 建议](https://help.tableau.com/current/mobile/mobile-user/zh-cn/tableau_mobile_interact.htm#pulse-recommendations)。

![Tableau Pulse 指标建议](/tableau/current/zh-cn/mobile/mobile-user/zh-cn/Img/pulse_mobile_recommendations.png)

#### 轻松访问连接到 Snowflake 的可视化项

对于提示您连接到 Snowflake 数据源的可视化项，Tableau Mobile 现在会在应用程序中处理身份验证，因此您无需打开浏览器即可进行身份验证。有关设置 Snowflake 连接的信息，请参见[为 Snowflake 连接配置 OAuth](https://help.tableau.com/current/pro/desktop/zh-cn/snowflake_oauth.htm)。

### 2025 年 5 月新增

#### 添加和移除指标关注者

您现在可以在 Tableau Mobile 的“Pulse”选项卡上管理指标的关注者。以前，您可以自己关注或取消关注指标，但无法将其他人添加为关注者。

当您更改现有 Tableau Pulse 指标上的筛选器时，您将使用该组筛选器创建一个新指标（如果尚不存在）。上一个指标的关注者不会延续。添加关注者，以便其他人可以跟踪新指标。有关详细信息，请参见[管理关注者](https://help.tableau.com/current/mobile/mobile-user/zh-cn/tableau_mobile_interact.htm#followers)。

### 2025 年 4 月新增

#### 屏蔽见解摘要中的指标

Tableau Pulse 在选项卡顶部显示见解摘要，突出显示您关注的指标中的关键见解。如果您不希望 Tableau Pulse 在此摘要中包含有关特定指标的信息，您可以屏蔽这些指标。已屏蔽的指标仍会显示在您关注的指标部分和摘要中，您可以随时取消屏蔽。

若要屏蔽某个指标，请在 Tableau Pulse 选项卡上点击该指标的操作 (...) 菜单，然后选择“从见解摘要中屏蔽”。下次刷新见解摘要时，该指标将被屏蔽。此更改适用于您的电子邮件和 Slack 摘要中的见解摘要，以及 Tableau Mobile 和 Tableau Cloud 上显示的摘要。有关详细信息，请参见[自定义主页和摘要](https://help.tableau.com/current/online/zh-cn/pulse_explore_metrics.htm#Grouping)。

![屏蔽指标选项](/tableau/current/zh-cn/mobile/mobile-user/zh-cn/Img/pulse_mobile_muting.png)

#### 针对指标调整筛选器

您现在可以在 Tableau Pulse 指标上按维度进行筛选。以前，您可以在 Tableau Mobile 上查看这些筛选器，但无法调整它们。有关详细信息，请参见[针对指标调整筛选器](https://help.tableau.com/current/mobile/mobile-user/zh-cn/tableau_mobile_interact.htm#time-filter)。

![调整指标筛选器](/tableau/current/zh-cn/mobile/mobile-user/zh-cn/Img/pulse_mobile_filters.png)

### 2025 年 3 月新增

#### 获取新的不利趋势通知

如果 Tableau Pulse 检测到您关注的指标数据中出现了新的不利趋势，您会在移动设备上收到通知。有关详细信息，请参见[获取有关 Tableau Pulse 见解的通知](https://help.tableau.com/current/online/zh-cn/pulse_alerts.htm)。

![Tableau Pulse 新的不利趋势通知](/tableau/current/zh-cn/mobile/mobile-user/zh-cn/Img/pulse_mobile_alert.png)

#### 通过增强型问答功能发现更多见解（Tableau+，仅限英语）

增强型问答 (Discover) 可以更轻松地发现跨业务关键指标组的见解，然后在“发现”页面上进行更深入的挖掘。由于它由 Tableau 中的 AI 提供支持，因此您可以用自己的语言提出问题来获得有关数据的答案。

当 Tableau Pulse 中的指标按数据源、定义或时间范围分组时，Discover 会使用统计算法查看分组指标并发现相关、有趣且值得研究的见解。

增强型问答是 Tableau+ 的一项高级功能。若要访问 Tableau Mobile 上的增强型问答，请在一组指标上选择“探索更多”。有关详细信息，请参见[在 Tableau Pulse 中提出问题并发现见解](https://help.tableau.com/current/online/zh-cn/pulse_ask_discover_qa.htm)。

![Tableau Pulse 增强型问答](/tableau/current/zh-cn/mobile/mobile-user/zh-cn/Img/pulse_mobile_discover.png)

### 2024 年 12 月新增

#### 在手机上查看更多 Pulse 指标

Pulse 选项卡的改进布局在屏幕上显示更多指标，以便您可以快速概览您的数据。此紧凑布局适用于手机。

![显示 5 个指标的 Tableau Mobile Pulse 选项卡](/tableau/current/zh-cn/mobile/mobile-user/zh-cn/Img/pulse_mobile_home_revamp_multi_metrics.png)

### 2024 年 10 月新增

#### 在 Tableau Cloud 站点之间切换

站点切换器现在可供多个 Tableau Cloud 站点的成员用户使用。若要了解如何切换站点，请参见[更改设置或切换站点](#Change)。若要了解如何方便地在您管理的站点之间切换，请参见[让用户轻松在 Tableau Cloud 上切换站点](https://help.tableau.com/current/mobile/mobile-admin/zh-cn/admin_mobile_sso.htm#switch)。

### 2024 年 9 月新增

#### 自定义 Pulse 选项卡（仅限 Tableau+）

您现在可以通过对指标进行排序和分组来自定义 Pulse 选项卡，以便轻松找到对您最重要的指标。有关详细信息，请参见[自定义 Pulse 选项卡](https://help.tableau.com/current/mobile/mobile-user/zh-cn/tableau_mobile_interact.htm#sort)。

### 2024 年 7 月新增

#### 将 Pulse 设置为开始页面

您现在可以将“Pulse”、“探索”或“主页”选项卡设置为 Tableau Mobile 中的开始页面。有关详细信息，请参见[设置您的开始页面](https://help.tableau.com/current/mobile/mobile-user/zh-cn/tableau_mobile_explore.htm#start)。

#### 更改指标的时间筛选器

查看您关注的指标时，您现在可以调整时间筛选器以查看不同期间的数据。有关详细信息，请参见[针对指标调整筛选器](https://help.tableau.com/current/mobile/mobile-user/zh-cn/tableau_mobile_interact.htm#time-filter)。

### 2024 年 6 月新增

#### Tableau Pulse 提醒

有没有忘记检查您的数据？现在，当您最近未打开 Tableau Pulse 时，Tableau Mobile 会发送提醒，这样您就不会错过任何见解。您可以通过调整设备的 Tableau Mobile 通知设置来打开或关闭此提醒。

2024 年 3 月新增

#### 使用 Tableau Pulse 跟踪数据并发现见解

Tableau Pulse 现在可用于所有 Tableau Cloud 站点。在 Tableau Mobile 上，您将看到自己关注的 Tableau Pulse 指标，从而可让您随时随地访问个性化见解。有关详细信息，请参见阅[及时了解您的 Tableau Pulse 指标](https://help.tableau.com/current/mobile/mobile-user/zh-cn/tableau_mobile_interact.htm#pulse)。请注意，若要通过 Tableau Mobile 访问 Tableau Pulse，您的管理员需要为您的站点启用 Tableau Pulse。

2024 年 1 月新增

#### 尝试 Tableau Pulse 测试版

Tableau Pulse 现已推出适用于 Tableau Mobile 的测试版。借助 Tableau Pulse，您可以跟踪所关注的指标、发现见解并获得有关数据问题的答案。有关详细信息，请参见阅[及时了解您的 Tableau Pulse 指标](https://help.tableau.com/current/mobile/mobile-user/zh-cn/tableau_mobile_interact.htm#pulse)。

2023 年 3 月新增

#### 将主题更改为深色模式

我们向 Tableau Mobile 添加了一个新的深色模式主题。若要开启深色模式，请选择“设置”\>“主题”。从系统默认值（如果在系统级别设置，则会考虑您对深色模式的偏好）、浅色模式和深色模式中进行选择。

![主题设置](/tableau/current/zh-cn/mobile/mobile-user/zh-cn/Img/mobile_dark_mode.png)

#### 与基础数据交互

当您在 Tableau Mobile 中查看可视化项的基础数据时，您现在会得到一个可按字段筛选的交互式表格。若要查看基础数据，请从视图上的操作 (……) 菜单中选择 “下载”\>“数据”。

在 Tableau Mobile 上查看数据的选项与适用于 Tableau Cloud 或 Tableau Server 的选项相同，但针对移动屏幕进行了优化。您必须连接到 Tableau Cloud 或 Tableau Server 版本 2023.1 或更高版本才能看到新的“查看数据”体验。有关“查看数据”显示的数据以及如何对其进行自定义的信息，请参见[查看基础数据](https://help.tableau.com/current/pro/desktop/zh-cn/inspectdata_viewdata.htm)。

2022 年 10 月新增

#### 一种更快的打开链接的方式

现在，当您打开一个视图或指标的链接时，您将自动获得在进入内容之前登录相关站点的选项。以前，如果您没有登录，您会看到一个错误，需要手动登录到该站点。有关详细信息，请参见[打开指向视图和指标的外部链接](https://help.tableau.com/current/mobile/mobile-user/zh-cn/tableau_mobile_interact.htm#deep-links)。

## 关于 Tableau Mobile

Tableau Mobile 是 Tableau Cloud 和 Tableau Server 的配套应用软件，可让您随时随地访问 Tableau 站点。Tableau Mobile 适用于 Android 和 iOS，可让您与站点上的内容进行交互，并发现数据见解，即使您处于脱机状态也是如此。

![Mobile 主屏幕](/tableau/current/zh-cn/mobile/mobile-user/zh-cn/Img/mobile_home.png)

Tableau Mobile 用于查看可视化项，但不能用于创建可视化项。若要创建可视化项，请在 Web 浏览器中使用 Tableau Cloud 或 Tableau Server。

### 获取 Tableau Mobile

[![在 Google Play 上获取](https://help.tableau.com/tableau/current/zh-cn/mobile/mobile-user/zh-cn/Img/mobile_google_play.png)](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp)[![在 App Store 下载](https://help.tableau.com/tableau/current/zh-cn/mobile/mobile-user/zh-cn/Img/mobile_app_store.png)](https://apps.apple.com/us/app/tableau-mobile/id434633927)

检查 [Tableau Mobile 的技术规格](https://www.tableau.com/zh-cn/products/techspecs#mobile)，查看操作系统和 Tableau 版本要求。

## 登录

若要使用 Tableau Mobile，您必须在 Tableau Server 或 Tableau Cloud 上登录到帐户。如果您没有帐户，可以[注册试用 Tableau Cloud](https://www.tableau.com/zh-cn/products/cloud-bi)。

在登录之前，请确保已连接到公司 VPN（如有必要）。如果您在登录时遇到重复问题，请与您的 Tableau 管理员联系。您进行身份验证的方式可能因 Tableau 环境而异。

### Tableau Server 与 Tableau Cloud

使用 Web 浏览器，访问 Tableau 站点。若要确定您使用的是 Tableau Server 还是 Tableau Cloud，请将地址栏中的 URL 与以下示例进行比较。

- Tableau Server 上的一个站点：`https://my-server/#/site/my-site/home`
- Tableau Cloud 上的一个站点：`https://10az.online.tableau.com/#/site/my-site/home`

您无法使用 Tableau Mobile 应用软件登录到 Tableau Public (https://public.tableau.com) 。但是，您可以使用移动浏览器访问 [Tableau Public 网站](https://public.tableau.com)。

### 登录到 Tableau Server

1. 在 Tableau Mobile 中，如果看不到“登录”屏幕，请选择“开始”。
2. 在“服务器 URL”字段中，输入 Tableau Server 的地址。以 `https://` 或 `http://` 开头，并在 `/#` 符号之前结尾。例如，`https://my-server`。
    
    **注意：**如果您从 URL 中省略 `https://` 或 `http://`，Tableau Mobile 将仅尝试安全 (HTTPS) 连接。
    
    省略 `http://` 时不会使用 HTTP，因为它缺乏服务器验证，并且无法使通信保持机密。如果服务器使用 HTTP，则必须在 URL 的开头输入 `http://` 才能连接到该服务器。
    
    您可能还会看到管理员添加的自定义服务器的列表。选择要登录到的其中一个服务器。
3. 选择“连接到服务器”。
    
    您将进入服务器的登录屏幕。如果无法登录，请与 Tableau 管理员联系以获取帮助。

### 登录到 Tableau Cloud

1. 在 Tableau Mobile 中，如果看不到“登录”屏幕，请选择“开始”。
2. 选择“连接到 Tableau Cloud”。
3. 您将进入 Tableau Cloud 登录屏幕。如果无法登录，请与 Tableau 管理员联系以获取帮助。

## 更改设置或切换站点

1. 选择屏幕左上角的菜单图标。
2. 选择“设置”以更改应用软件默认值。
    
    ![打开 Tableau Mobile 设置](/tableau/current/zh-cn/mobile/mobile-user/zh-cn/Img/tableau_mobile_settings.gif)
3. 选择“切换站点” ，然后选择要切换到的站点。如果您要切换的站点未列出，请选择“退出”，然后登录到新站点。
    
    ![站点切换菜单选项](/tableau/current/zh-cn/mobile/mobile-user/zh-cn/Img/tableau_mobile_site_switch.png)
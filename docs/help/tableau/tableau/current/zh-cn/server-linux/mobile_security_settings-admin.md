---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0829c869657296787476b4eb54b69a16011b39ca8858eaf2b0ee0468ef6d4878
title: Tableau Mobile 应用程序安全设置
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/mobile_security_settings-admin.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/mobile_security_settings-admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7f676f72c3692caae15fc5a9e94c3d7b65bb1daf22bcee533f77049492ac3538
description: Configure Tableau Mobile app security settings for a Tableau Cloud site.
---
[跳转到主要内容](#main-content)

# Tableau Mobile 应用程序安全设置

调整 Tableau Server Tableau Mobile 应用程序的安全策略。这些策略通过检查移动设备是否受到威胁以及限制与 Tableau Mobile 应用程序的某些交互来帮助确保您的数据安全。

这些策略仅适用于 Tableau Mobile 的标准版本，不适用于应用程序的 MAM 版本。如果您已部署 MAM 应用程序，请使用特定于 Tableau Mobile 的 ，以及您的 MAM 系统设置，以保护应用程序。

## 安全设置

在 Tableau Server 的站点设置页面上或使用 REST API 配置 Tableau Mobile 的安全设置。有关 REST API 的详细信息，请参见 Tableau REST API 帮助中的 [移动设置首选项](https://help.tableau.com/current/api/rest_api/zh-cn/REST/rest_api_ref_mobile_settings.htm)。

访问站点设置页面：

1. 以管理员身份登录到 Tableau Server 站点。
2. 从导航窗格中，选择“设置”。
3. 选择“Mobile”选项卡。

从 开始，与移动设备安全相关的 Server 2023.1 设置可用。

这些设置包括检测以下条件：

- 越狱检测
    
    默认情况下，此设置在“严重”级别启用，并检测应用程序是否在已越狱或获得 Root 权限的设备上运行。
- 恶意软件检测（仅限 Android 设备）
    
    默认情况下，此设置在“严重”级别启用，并检测设备上是否有恶意软件。
    
    > [!IMPORTANT]
    > 
    > 2025 年 9 月，Tableau Mobile 已停用对恶意软件检测设置的支持。恶意软件检测设置已于 2025 年 9 月从 Tableau Cloud 设置页面和 Tableau Server 版本 2025.2.3 的 Tableau Server 设置页面中移除。以前版本的 Tableau Server 上恶意软件检测设置的任何配置都不会对 Tableau Mobile 应用程序产生影响。
- 没有刷新策略的最大脱机天数
    
    默认情况下，此设置在“严重”级别启用，默认最长为 14 天。它确定应用程序是否可以在脱机时间超过配置的最大值（因此没有策略刷新）的设备上使用。
- 防止调试
    
    默认情况下此设置处于启用状态，无法禁用。它检测设备是否附加了调试器。
- 屏幕共享和屏幕截图（仅限 Android 设备）
    
    此设置默认情况下启用，并确定 Tableau Mobile 应用程序用户是否可以共享屏幕截图或使用应用程序的屏幕共享。

您可以更改越狱检测设置的严重性级别：

- **警告**：执行该策略，如果失败，则显示可忽略的阻止消息。
- **错误**：执行该策略，如果失败，则显示一条阻止消息，直到问题得到解决。
- **严重**：执行该策略，如果失败，则显示一条阻止消息，应用程序决定如何通过提供程序处理注销/清除会话。这是默认值。
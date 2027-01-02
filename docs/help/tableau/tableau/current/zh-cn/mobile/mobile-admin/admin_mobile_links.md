---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2f15aebf964e3982ea43118d4787909fde6fec88c5ed3d84130a914ca2672325
title: 控制 Tableau Mobile 的深度链接
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/mobile/mobile-admin/admin_mobile_links.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/zh-cn/admin_mobile_links.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 61b80b7438877a44637be7f5f61d9e067ebc76bc2ed4b68fb8968c15080e0398
description: 如果启用深度链接，视图和指标的链接将在 Tableau Mobile 中打开。当用户选择指向这些类型内容的链接时，链接要么直接在应用中打开，要么在 Web 浏览器中打开，并自动重定向到应用。
---
[跳转到主要内容](#main-content)

# 控制 Tableau Mobile 的深度链接

如果启用深度链接，视图和指标的链接将在 Tableau Mobile 中打开。当用户选择指向这些类型内容的链接时，链接要么直接在应用中打开，要么在 Web 浏览器中打开，并自动重定向到应用。

请注意，虽然指向视图（工作簿中的单个仪表板或工作表）的链接在 Tableau Mobile 中打开，但指向整个工作簿或项目的链接不会在应用软件中打开。有关 Tableau 中的内容类型的概述，请参见[浏览 Tableau 站点](https://help.tableau.com/current/pro/desktop/zh-cn/navigating.htm)。

## 禁用与 Tableau Mobile 的深度链接

默认情况下，深度链接已启用。如果禁用深度链接，链接将在 Web 浏览器中打开，而不是在 Tableau Mobile 中打开。

若要禁用深度链接，请在 Tableau 服务管理器的命令行界面中输入以下命令：

`tsm configuration set -k mobile.deep_linking.on_prem.enabled -v false`

有关详细信息，请参见 [TSM configuration set 选项](https://help.tableau.com/current/server/zh-cn/cli_configuration-set_tsm.htm#mobile_link)。

## 深度链接行为的差异

当用户尝试在 Tableau Mobile 中打开视图或指标的链接时，相关行为取决于：

- 链接到的 Tableau 版本
- 使用的移动设备类型
- 链接的来源：

- 从浏览器的地址栏复制  
    或
- 由订阅、通知或共享对话框生成。有关这些功能的详细信息，请参见[创建视图或工作簿订阅](https://help.tableau.com/current/pro/desktop/zh-cn/subscribe_user.htm)、[发送数据驱动的通知](https://help.tableau.com/current/pro/desktop/zh-cn/data_alerts.htm)或[共享 Web 内容](https://help.tableau.com/current/pro/desktop/zh-cn/shareworkbooks.htm)。

**注意：**内容（而不是视图和指标）的链接在浏览器中打开，而不是在 Tableau Mobile 中打开。

<table class="table--plain"><thead><tr><th>Tableau 版本</th><th>设备</th><th>行为</th></tr></thead><tbody><tr><td rowspan="2">Tableau Cloud</td><td>Android</td><td>指向订阅或通知发送的视图的链接或从共享对话框复制或发送的链接直接在应用软件中打开。<p>从地址栏中复制的视图链接在浏览器中打开的，并重定向到应用。</p><p>来自任何来源的指标的链接在应用中打开。</p></td></tr><tr><td>iOS</td><td>来自订阅、通知或共享的链接直接在应用中打开。<p>对于 iOS 13 及更高版本，从地址栏复制的链接直接在应用中打开。对于 iOS 12 及更低版本，链接在浏览器中打开，并重定向到应用。</p></td></tr><tr><td>Tableau Server</td><td>Android 和 iOS</td><td>来自订阅、通知或共享的链接以及从地址栏复制的链接在浏览器中打开，并重定向到应用。</td></tr></tbody></table>
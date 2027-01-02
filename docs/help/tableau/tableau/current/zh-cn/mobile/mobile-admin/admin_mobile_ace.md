---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da5f627a46c64137dc77587cc19e7ad3ca8a98b600e1300462b4ca1adf6cab13
title: 使用 AppConfig 自定义 Tableau Mobile
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/mobile/mobile-admin/admin_mobile_ace.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/zh-cn/admin_mobile_ace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6bd797a80466cfc19b9ed0775064cff0c88266c7487131849669f4fde7457d42
description: 如果使用移动设备管理 (MDM) 或移动应用程序管理 (MAM)，则可以使用应用配置键值对来自定义 Tableau Mobile。通过 MDM 部署的 Tableau Mobile 应用和适用于 MAM 的 Tableau Mobile for BlackBerry 和 Tableau Mobile for Intune 应用支持键值对。适用于 MAM 的 Tableau Mobile for Workspace ONE 应用不支持它们。
---
[跳转到主要内容](#main-content)

# 使用 AppConfig 自定义 Tableau Mobile

如果使用移动设备管理 (MDM) 或移动应用程序管理 (MAM)，则可以使用应用配置键值对来自定义 Tableau Mobile。通过 MDM 部署的 Tableau Mobile 应用和适用于 MAM 的 Tableau Mobile for BlackBerry 和 Tableau Mobile for Intune 应用支持键值对。适用于 MAM 的 Tableau Mobile for Workspace ONE 应用不支持它们。

有关您的 MDM 或 MAM 系统的特定信息，请参阅下面的供应商帮助。

- [BlackBerry UEM 帮助](https://docs.blackberry.com/en/endpoint-management/blackberry-uem/12_16/administration/blackberry-dynamics/vvq1471962941016)
- [Microsoft Intune 帮助](https://docs.microsoft.com/zh-cn/mem/intune/apps/app-configuration-policies-overview)
- [MobileIron 帮助](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/App_Configuration.htm)（向下滚动到“Configuring an iOS managed app”（配置 iOS 托管应用）。）
- [Workspace ONE 帮助](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Web_Admin_Guide/GUID-AWT-APPLICATIONCONFIGURATIONSFORBROWSER.html)
- [Citrix Endpoint Management 帮助](https://docs.citrix.com/en-us/citrix-endpoint-management/policies/app-configuration-policy.html)（以前称为 XenMobile）

## AppConfig 键

**注意：**需要 Android Enterprise 才能使用 Android 平台上的应用软件配置键值对。

<table class="table--plain"><colgroup><col style="width: 30%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 30%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 40%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">键</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">示例值</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">描述</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">AppServiceHosts</span><br>（字符串）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span></p><code>https://tableau.example.com</code>，<p><code>https://tableau.example-sales.com</code></p><p>&nbsp;</p><p><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span></p><p><code>https://pod.online.tableau.com/#/site/sitename/</code></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">在登录过程中显示服务器列表以供用户从中进行选择。用逗号分隔服务器。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">AppServiceHostLabels</span><br>（字符串）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>Website Metrics,</code><p><code>Sales Analytics</code></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">指定 AppServiceHosts 条目的显示名称。用逗号分隔名称。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">CustomHostsTitle</span><br>（字符串）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>My Company's Tableau Servers</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">为登录时显示的默认服务器列表设置标题。如果您未指定此值，则会显示“自定义服务器”。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">DisableAppUsageUploads</span><br>（布尔值）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">防止将应用使用情况数据和崩溃日志发送到 Tableau。有关 Tableau 如何收集和处理使用情况数据的详细信息，请参见 <a href="https://www.tableau.com/zh-cn/product-usage-data" target="_blank">Tableau 产品使用情况数据</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">DisableCopyPaste</span><br>（布尔值）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">防止用户从 Tableau Mobile 复制内容并将外部内容粘贴到 Tableau Mobile 中。还可以防止用户下载数据和复制链接以便共享内容。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">DisableDataDownload</span><br>（布尔值）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">在移动设备上访问的工作簿中，禁用工具提示的“查看数据”选项，以及“下载”菜单中的所有选项（“图像”、“数据”、“交叉表”和“PDF”）。<blockquote><p>[!TIP]</p><p><b>提示：</b>若要设置应用于移动设备<i>和</i>台式机设备的下载权限，请使用<a href="https://help.tableau.com/current/server/zh-cn/permissions.htm" target="_blank">标准 Tableau 管理选项</a>。</p></blockquote></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">DisablePasswordAutofill</span><br>（布尔值）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">阻止使用 iOS 的密码自动填充功能，即使在设备上启用了该设置也是如此。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">DisableSystemAccessWhenLocked</span><br>（布尔值）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">防止 iOS 应用在设备锁定时访问文件系统和密钥链。禁用系统访问权限后，移动小部件无法与 Tableau 数据同步。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">HideServerNameField</span><br>（布尔值）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">阻止用户在登录过程中键入服务器名称。<p>Tableau Mobile 也支持此键以前的名称，即“RestrictServers”。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol"><a name="override-browser"></a>OverrideDeviceBrowser </span><br>（字符串）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>Safari</code>（仅限 iOS）、<code>OS Default</code>（默认使用 iOS 或 Android）、<code>Edge</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">当 <a href="#require-device-browser">RequireSignInWithDeviceBrowser</a> 设置为 true 时，更改用于身份验证的浏览器。有关详细信息，请参见<a href="https://help.tableau.com/current/mobile/mobile-admin/zh-cn/admin_mobile_sso.htm#override-browser" class="xref">覆盖用于身份验证的默认浏览器</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">RemoveTableauOnlineButton</span><br>（布尔值）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">从登录选项中删除 Tableau Cloud 按钮。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">RequireAppLock</span><br>（布尔值）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">强制实施应用软件锁，要求用户使用生物识别或密码打开应用软件。<blockquote><p>[!TIP]</p><p><b>提示：</b>对于 Server 版本 2019.4 及更高版本，您还可以使用站点设置强制实施应用软件锁。请参见<a href="https://help.tableau.com/current/mobile/mobile-admin/zh-cn/admin_mobile_sso.htm#app_lock" class="xref">启用应用软件锁定以增强安全性</a>。  如果启用了站点设置或者 RequireAppLock 设置为 true，将会强制实施应用软件锁。</p></blockquote></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol"><a name="require-device-browser"></a>RequireSignInWithDeviceBrowser</span><br>（布尔值）</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>True</code></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">允许 Tableau Mobile 使用设备的浏览器（Safari、Chrome）进行身份验证。需要 OpenID Connect/Google 和相互 SSL 身份验证方法。有关详细信息，请参见<a href="https://help.tableau.com/current/mobile/mobile-admin/zh-cn/admin_mobile_sso.htm#device-browser" class="xref">使用设备浏览器进行身份验证</a>。<p>覆盖用户设置“使用设备浏览器登录”。</p></td></tr></tbody></table>

## XML 属性列表的示例结构

MobileIron、Citrix Endpoint Management 和 Microsoft Intune 使用 XML 属性列表 (.plist) 文件来设置 AppConfig 值。下面是一个使用 Tableau Mobile 支持的一些键值对的示例 XML 结构。您可以复制此示例，并针对您的组织对其进行自定义。

<?xml version="1.0" encoding="UTF-8"?>
			<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
			<plist version="1.0">
			<dict>
			<key>AppServiceHosts</key><string>tableau.example.com,tableau.example-sales.com</string>
			<key>AppServiceHostLabels</key><string>Website Metrics,Sales Analytics</string>
			<key>RemoveTableauOnlineButton</key><true/>
			<key>RestrictServers</key><false/>
			</dict>
		</plist>
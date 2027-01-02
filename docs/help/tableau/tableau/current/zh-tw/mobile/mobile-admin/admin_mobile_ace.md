---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9fb21e5a6cc8ff1330a494f13d8a37a380ddf63bf1e7acf8b5d5294b004e4049
title: 藉由 AppConfig 自訂 Tableau Mobile
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/mobile/mobile-admin/admin_mobile_ace.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/zh-tw/admin_mobile_ace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba8e69654d1c21120e53420a926cea9330d520a9c8c8abcc58b126dbfbb34f85
description: 如果使用行動裝置管理 (MDM) 或行動應用程式管理 (MAM)，則您可以藉由應用程式設定機碼值組來自訂 Tableau Mobile。此機碼值組由 MDM 部署的 Tableau Mobile 應用程式、為 Blackberry 設計的 Tableau Mobile，以及適用 MAM 的 Intune 應用程式所適用的 Tableau Mobile 支援。適用 MAM 的 Tableau Mobile for Workspace ONE 應用程式不支援這些機碼值組。
---
[跳至主要內容](#main-content)

# 藉由 AppConfig 自訂 Tableau Mobile

如果使用行動裝置管理 (MDM) 或行動應用程式管理 (MAM)，則您可以藉由應用程式設定機碼值組來自訂 Tableau Mobile。此機碼值組由 MDM 部署的 Tableau Mobile 應用程式、為 Blackberry 設計的 Tableau Mobile，以及適用 MAM 的 Intune 應用程式所適用的 Tableau Mobile 支援。適用 MAM 的 Tableau Mobile for Workspace ONE 應用程式不支援這些機碼值組。

有關 MDM 或 MAM 系統的特定資訊，請參閱下方提供者的說明。

- [BlackBerry UEM 說明](https://docs.blackberry.com/en/endpoint-management/blackberry-uem/12_16/administration/blackberry-dynamics/vvq1471962941016)
- [Microsoft Intune 說明](https://docs.microsoft.com/zh-tw/mem/intune/apps/app-configuration-policies-overview)
- [MobileIron 說明](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/App_Configuration.htm)（向下捲動至「設定 iOS 管理的應用程式」。）
- [Workspace ONE 說明](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Web_Admin_Guide/GUID-AWT-APPLICATIONCONFIGURATIONSFORBROWSER.html)
- [Citrix Endpoint Management 說明](https://docs.citrix.com/en-us/citrix-endpoint-management/policies/app-configuration-policy.html)（前身為 XenMobile）

## AppConfig 機碼

**附註**：在 Android 平台上使用應用程式設定機碼值組需要 Android 企業。

<table class="table--plain"><colgroup><col style="width: 30%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 30%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 40%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">機碼</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">範例值</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">描述</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">AppServiceHosts</span><br>（字串）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span></p><code>https://tableau.example.com</code>,<p><code>https://tableau.example-sales.com</code></p><p>&nbsp;</p><p><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span></p><p><code>https://pod.online.tableau.com/#/site/sitename/</code></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">在登入過程中顯示伺服器清單以供使用者從中進行選取。用逗號分隔伺服器。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">AppServiceHostLabels</span><br>（字串）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>Website Metrics,</code><p><code>Sales Analytics</code></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">指定 AppServiceHosts 條目的顯示名稱。用逗號分隔名稱。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">CustomHostsTitle</span><br>（字串）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>My Company's Tableau Servers</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">為登入時顯示的預設伺服器清單設定標題。如果您未指定此值，則會顯示「自訂伺服器」。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">DisableAppUsageUploads</span><br>（布林值）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">防止將應用程式使用情況資料和損毀記錄檔傳送到 Tableau。有關 Tableau 如何收集和處理使用情況資料的詳細資訊，請參閱 <a href="https://www.tableau.com/zh-tw/product-usage-data" target="_blank">Tableau 產品使用情況資料</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">DisableCopyPaste</span><br>（布林值）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">防止使用者從 Tableau Mobile 複製內容並將外部內容貼上到 Tableau Mobile 中。還可防止使用者下載資料和複製連結以共用內容。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">DisableDataDownload</span><br>（布林值）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">在行動裝置上存取的工作簿中，停用工具提示的「檢視資料」選項，以及「下載」功能表中的所有選項（「影像」、「資料」、「交叉表」和「PDF」）。<blockquote><p>[!TIP]</p><p><b>提示：</b>若要設定套用至行動裝置<i>和</i>桌上型電腦裝置的下載權限，請使用<a href="https://help.tableau.com/current/server/zh-tw/permissions.htm" target="_blank">標準 Tableau 管理選項</a>。</p></blockquote></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">DisablePasswordAutofill</span><br>（布林值）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">即使在裝置上啟用該設定，也阻止使用 iOS 的密碼自動填入功能。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">DisableSystemAccessWhenLocked</span><br>（布林值）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">防止 iOS 應用程式在裝置鎖定時存取檔案系統和金鑰鏈。停用系統存取時，行動裝置小工具無法與 Tableau 資料同步。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">HideServerNameField</span><br>（布林值）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">阻止使用者在登入過程中鍵入伺服器名稱。<p>Tableau Mobile 也支援此鍵以前的名稱，即「RestrictServers」。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol"><a name="override-browser"></a>OverrideDeviceBrowser </span><br>（字串）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>Safari</code> （僅限 iOS）， <code>OS Default</code> （預設使用 iOS 或 Android）， <code>Edge</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="#require-device-browser">RequireSignInWithDeviceBrowser</a> 設置為 true 時變更用於身份驗證的瀏覽器。有關詳細資訊，請參閱 <a href="https://help.tableau.com/current/mobile/mobile-admin/zh-tw/admin_mobile_sso.htm#override-browser" class="xref">覆寫用於身份驗證的預設瀏覽器</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">RemoveTableauOnlineButton</span><br>（布林值）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">從登入選項中移除 Tableau Cloud 按鈕。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">RequireAppLock</span><br>（布林值）</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">強制執行應用程式鎖定功能，要求使用者使用生物特徵辨識或密碼開啟應用程式。<blockquote><p>[!TIP]</p><p><b>提示：</b>對於伺服器版本 2019.4 及更新版本，您還可以藉由網站設定強制執行應用程式鎖定功能。請參閱<a href="https://help.tableau.com/current/mobile/mobile-admin/zh-tw/admin_mobile_sso.htm#app_lock" class="xref">啟用應用程式鎖定可提高安全性</a>。若啟用網站設定或將 RequireAppLock 設定為 True，就會強制執行應用程式鎖定功能。</p></blockquote></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol"><a name="require-device-browser"></a>RequireSignInWithDeviceBrowser</span><br>（布林值）</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>True</code></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">允許 Tableau Mobile 使用裝置的瀏覽器（Safari、Chrome）以供驗證使用。為 OpenID Connect/Google 和相互 SSL 驗證方式所需。有關詳情，請參閱<a href="https://help.tableau.com/current/mobile/mobile-admin/zh-tw/admin_mobile_sso.htm#device-browser" class="xref">使用裝置瀏覽器進行驗證</a>。<p>覆寫使用者設定「使用裝置瀏覽器登入」。</p></td></tr></tbody></table>

## XML 屬性清單範例結構

MobileIron、Citrix Endpoint Management 和 Microsoft Intune 會使用 XML 屬性清單 (.plist) 檔案來設定 AppConfig 值。以下是使用 Tableau Mobile 支援的一些機碼值組的範例 XML 結構。您可以複製此範例，然後對您的組織進行自訂。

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
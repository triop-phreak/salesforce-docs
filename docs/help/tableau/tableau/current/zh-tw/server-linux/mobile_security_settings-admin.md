---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc48c0c0ed820bca5868c4e77f6542ce262dfc15b5c170e24e36ee785a6c31a7
title: Tableau Mobile 應用程式安全設定
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/mobile_security_settings-admin.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/mobile_security_settings-admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 808415c90680b6b687e561b3a5ca57b78f34f0ff6c0d060e6cc5ecdadd471357
description: Configure Tableau Mobile app security settings for a Tableau Cloud site.
---
[跳至主要內容](#main-content)

# Tableau Mobile 應用程式安全設定

調整 Tableau Server Tableau Mobile 應用程式的安全性原則。這些原則通過檢查行動裝置是否受到威脅以及限制與 Tableau Mobile 應用程式的某些交互，幫助確保您的資料安全。

這些原則僅適用於 Tableau Mobile 的標準版本，不適用於應用程式的 MAM 版本。如果已部署 MAM 應用程式，除 MAM 系統設定外，還請使用具體 Tableau Mobile 的 保護該應用程式。

## 安全設定

在 Tableau Server 的站台設定頁面上或使用 REST API 設定 Tableau Mobile 安全設定。有關 REST API 的詳情，請參閱 Tableau REST API 說明中的 [行動設定參考](https://help.tableau.com/current/api/rest_api/zh-tw/REST/rest_api_ref_mobile_settings.htm)。

要存取該站台設定頁面：

1. 請作為管理員登入您的 Tableau Server。
2. 在巡覽窗格中，選取「設定」。
3. 選取「行動裝置」索引標籤。

從開始，提供與行動裝置安全相關的Server 2023.1 設定。

這些設定包括檢測以下條件：

- 越獄偵測
    
    預設情況下，處於 Critical 級別時啟用此設定，並檢測應用程式是否在已越獄或獲得 Root 權限的裝置中執行。
- 惡意程式碼偵測（僅限 Android 裝置）
    
    預設情況下，處於 Critical 級別時啟用此設定，並檢測裝置中是否有惡意程式碼。
    
    > [!IMPORTANT]
    > 
    > 2025 年 9 月，Tableau Mobile 已淘汰對惡意程式碼偵測設定的支援。惡意程式碼偵測設定已於 2025 年 9 月從 Tableau Cloud 設定頁面移除，並在 Tableau Server 版本 2025.2.3 中從 Tableau Server 設定頁面移除。在先前版本的 Tableau Server 上對惡意程式碼偵測設定的任何設定均不會影響 Tableau Mobile 應用程式。
- 不重新整理原則的最大離線天數
    
    預設情況下，此設定在 Critical（危急）層級啟用，預設最長為 14 天。它確定應用程式是否可以在離線時間超過設定的最大值的裝置上使用（因此沒有原則重新整理）。
- 防止偵錯
    
    預設情況下此設定處於啟用狀態，無法停用。它會偵測裝置是否附加了偵錯工具。
- 螢幕畫面分享與螢幕擷取畫面（僅限 Android 裝置）
    
    預設情況下啟用此設置並確定 Tableau Mobile 應用程式數據之間是否可以分享螢幕擷取畫面或使用應用程式分享的螢幕畫面。

可以變更「越獄偵測」設定的嚴重層級：

- **警告**：執行該原則，如果失敗，則顯示可忽略的阻止消息。
- **錯誤**：執行該原則，如果失敗，則顯示一條阻止消息，直到問題得到解決。
- **關鍵**：執行原則，如果失敗，顯示阻止消息，應用程式決定如何通過提供商處理註銷/清除會話。這是預設值。
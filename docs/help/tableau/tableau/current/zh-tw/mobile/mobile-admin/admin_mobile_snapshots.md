---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1a125cb7b0a729f79eb1a20af87d1088a0dc1dbe5f158d866ecc7c18758026d
title: 管理裝置上的 Tableau Mobile 資料
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/mobile/mobile-admin/admin_mobile_snapshots.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/zh-tw/admin_mobile_snapshots.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8659c36d90e16033d6206bc4ff4527d91189fae49424df7c01370e6ac6e4685c
description: 當行動裝置使用者與 Tableau Server 或 Tableau Cloud 上的內容互動時，伺服器會處理基礎業務資料，Tableau Mobile 應用程式會轉譯資料以供顯示。為了更快地顯示內容，Tableau Mobile 會快取以下使用者裝置上的內容：
---
[跳至主要內容](#main-content)

# 管理裝置上的 Tableau Mobile 資料

## 瞭解快取的預覽和中繼資料

當行動裝置使用者與 Tableau Server 或 Tableau Cloud 上的內容互動時，伺服器會處理基礎業務資料，Tableau Mobile 應用程式會轉譯資料以供顯示。為了更快地顯示內容，Tableau Mobile 會快取以下使用者裝置上的內容：

- 設定為開始頁面的工作簿和檢視的預覽、最愛的工作簿和檢視的預覽，以及最愛的集合中的工作簿和檢視的預覽
- 關於最愛的工作簿和檢視的中繼資料，例如名稱和上次與伺服器同步的時間

此內容與其他敏感資料一起由 Tableau Mobile 加密。有關詳細資訊，請參閱[行動裝置上的資料加密](https://help.tableau.com/current/mobile/mobile-admin/zh-tw/admin_mobile_secure_communication.htm#encryption-at-rest)。

為了提供進一步保護，以下情況下都會完全刪除儲存在本機的資料：

- 使用者登出伺服器或卸載 Tableau Mobile 應用程式。
- 您從 Tableau Server 或 Tableau Cloud 中移除使用者帳戶，並且該使用者嘗試使用 Tableau Mobile 登入。

為了充分控制裝置，我們建議使用 MDM 或 MAM 系統來管理裝置，以便使您能刪除 Tableau Mobile 應用程式以及其所有離線內容。

## 停用網站的離線預覽

預設情況下，所有網站皆已啟用離線預覽功能。Tableau 管理員可以停用特定網站的離線預覽，防止工作簿和檢視儲存在使用者的裝置上。停用離線預覽後，Tableau Mobile 會以低解析度縮圖影像顯示預覽，資料細節會經過模糊處理。

1. 在 Web 瀏覽器中，以管理員身份登入到伺服器和網站。
2. 從巡覽窗格中，選取設定。
3. 在 Tableau Mobile 的設定下，取消核取啟用離線預覽。

**附註：**個人使用者也可以在[應用程式設定](https://help.tableau.com/current/mobile/mobile-user/zh-tw/tableau_mobile_get_started.htm#Change)中停用離線預覽。

## 使用 Tableau Server 最佳化用戶端呈現

如果您是 Tableau Server 管理員，可以控制在伺服器上呈現檢視的時機，而不是在行動裝置上呈現，使效能呈現最佳狀態。如何選擇取決於檢視的複雜程度，而複雜程度又由標記數、列數、欄數以及其他等因素決定。如果檢視比較單純，則藉由行動裝置來呈現檢視會比較快速。如果檢視較為複雜，則傳送請求至 Tableau Server，並利用伺服器更理想的運算能力來呈現會比較快速。

伺服器管理員可以透過調整行動裝置的複雜程度閾值，來設定要在行動裝置上執行用戶端呈現的時機。例如，如果您發現檢視在行動裝置上的顯示速度緩慢，則可以降低行動裝置的閾值。或者，您可以提高閾值以減少傳送至 Tableau Server 的請求數。

預設情況下，行動裝置的複雜程度閾值為 60。若要調整複雜程度閾值，請在 Tableau 服務管理員的命令列介面中輸入下列命令：

`tsm configuration set -k vizqlserver.browser.render_threshold_mobile -v [new value]`

例如，若要將行動裝置閾值變更為 40，您可以輸入下列命令：

`tsm configuration set -k vizqlserver.browser.render_threshold_mobile -v 40`

有關詳情，請參閱 Tableau Server 說明中的相關主題：

- [設定用戶端呈現](https://help.tableau.com/current/server/zh-tw/browser_rendering.htm)
- [TSM configuration set 選項](https://help.tableau.com/current/server/zh-tw/cli_configuration-set_tsm.htm)
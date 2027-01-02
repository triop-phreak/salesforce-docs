---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c2df260a1d75fa528dd9eb051ccba7426192b48c31828fb274c750452ee63b39
title: 設定與分析擴充功能的連線
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/config_r_tabpy.md
canonical_url: https://help.tableau.com/current/online/zh-tw/config_r_tabpy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ae43b615bf0dcf9e2adac3dec62b6ce24deb36e1bec470d88233f3c28a7574b
description: Configure analytics extension connections for R, Python, and Einstein Discovery in Tableau Cloud.
---
[跳至主要內容](#main-content)

# 設定與分析擴充功能的連線

Google Analytics (分析) 擴充可使用 R 和 python 等語言、Einstein Discovery 以及其他工具和平台在工作簿中擴展 Tableau 動態計算。這些設定端點可讓您在 Tableau Cloud 中為您的站台設定分析擴充功能。有關詳情，請參閱 [分析延伸模組 API](https://tableau.github.io/analytics-extensions-api/)。

有關使用者情境和在 Tableau Desktop或 Web 製作中設定分析連線的詳情，請參閱 _Tableau Desktop 和 Web 製作說明_中的[透過分析擴充傳遞運算式](https://help.tableau.com/current/pro/desktop/zh-tw/r_connection_manage.htm)。

**附註：**從 2021 年 6 月開始，可以為一個站點建立多個分析擴充連線，包括為同一類型的擴充建立多個連線（目前每個站點僅限單個 Einstein Discovery 分析擴充）。有關詳情，請參閱[Tableau Cloud 版本說明](https://help.tableau.com/current/online/zh-tw/whatsnew_online.htm#2021-2-multiple-analytics-ext-per-TOLsite)。

本主題說明如何透過分析延伸模組設定 Tableau Cloud 的站點。

## 安全要求和組態

為了增強安全性，Tableau Cloud 需要加密通道和用於分析延伸模組的外部服務的驗證存取權。

### 認證

執行分析延伸模組外部服務的伺服器必須透過受信任第三方憑證授權單位 (CA) 的有效 TLS/SSL 憑證設定。Tableau Cloud 不會與設定自簽章憑證、來自私人 PKI 的憑證或不受已建立第三方 CA 信任的外部伺服器建立連線。

### 防火牆組態允許清單

許多組織部署的防火牆要求對網路外的已知主機設定的允許清單例外。在這種情況下，需要指定兩個 Tableau Cloud IP 位址作為例外。用於分析延伸模組伺服器連線的 Tableau Cloud IP 位址為 `44.224.205.196` 和 `44.230.200.109`。

## 設定分析擴充功能

1. 以網站管理員身分登入 Tableau Cloud。
2. 按一下 \[設定\]。
3. 在「設定」頁面上，按一下「擴充」索引標籤，然後捲動至「分析擴充」。
4. 選取「為站點啟用分析延伸模組」。
5. 按一下「建立新連線」。
6. 在「新連線」對話方塊中，按一下要新增的連線類型，然後輸入分析服務的組態設定：
    
    ![顯示「新增連線」對話方塊，其中包含四種連線類型選取選項：TabPy、Einstein Discovery、RServe 和分析擴充功能 API。](/tableau/current/zh-tw/online/zh-tw/Img/analytics-extension-site-cx-type.png)
7. 設定選項取決於選擇的連線類型：
    
    - 要進行 Einstein Discovery 連線，請按一下「啟用」。
    - 對於 TabPy、Rserve 和分析擴充功能 API 連線，請輸入以下資訊：
        - 連線名稱：指定要連線的伺服器類型。RSERVE 支援使用 RServe 套件連線至 R。TABPY 支援 TabPy 連線至 Python 或連線至其他分析擴充。
        - 需要 SSL：選取此選項以加密與分析服務的連線。若在主機名稱欄位中指定 `HTTPS` URL，則必須選取此選項。
        - 主機名稱：指定執行分析服務的電腦名稱或 URL。此欄位區分大小寫。
        - 連接埠：指定服務的連接埠。
        - 使用使用者名稱和密碼登入：選取此選項以指定用於對分析服務進行驗證的使用者名稱和密碼。
    
    **重要提示：**從 2026.3.0 版本開始，新的 Rserve 連線預設為 HTTP，而非 TCP。您仍然可以透過 TCP 設定 Rserve 連線，雖然目前沒有 TCP 連線的棄用日期，但這些連線最終_將_會被棄用。
    
    棄用後，與 Rserve 的所有連線都需要 HTTP。我們建議您在棄用前將現有 Rserve TCP 連線移轉至 HTTP。若您現在執行此操作，在 Rserve TCP 被完全棄用後，您就無需進行任何其他變更。有關如何將現有 Rserve 連線從 TCP 切換到 HTTP 的詳細資訊，請參閱 [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/rserve_tcp_to_http.htm) 或 Tableau Server 文件 ([Windows](https://help.tableau.com/current/server/zh-tw/rserve_tcp_to_http.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-tw/rserve_tcp_to_http.htm)) 中的
8. 按一下「儲存」。

### 編輯或刪除分析擴充連線

若要編輯或刪除設定，請巡覽至站點「擴充」索引標籤上的「分析擴充」。

![「分析擴充功能」選項中醒目提示編輯和刪除圖示。](/tableau/current/zh-tw/online/zh-tw/Img/analytics-extension-edit-delete.png)

按一下「編輯」或「刪除」圖示，然後按照提示變更組態。

## 指令碼錯誤

Tableau 無法驗證使用分析延伸模組的工作簿是否會在 Tableau Cloud 上正確呈現。可能會有這樣的情形：必要的統計庫在使用者電腦上可供使用，但在 Tableau Cloud 使用的分析延伸模組執行個體上無法使用。

若工作簿包含使用分析擴充的檢視，則在您發佈工作簿時將顯示警告。

此工作表包含外部服務指令碼，除非管理員設定外部服務連線，否則無法在目標平台上檢視這些指令碼。

## 此區段的其他文章
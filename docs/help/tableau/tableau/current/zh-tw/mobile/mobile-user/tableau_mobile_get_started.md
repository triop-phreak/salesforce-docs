---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2125626e0390eaee774ee39dfa55ae782168cba962fe0052f4eaf125d5e0bed
title: Tableau Mobile 入門指南
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/mobile/mobile-user/tableau_mobile_get_started.md
canonical_url: https://help.tableau.com/current/mobile/mobile-user/zh-tw/tableau_mobile_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e7d25a81b7758e6fcf61d793d3fa1f35539a7b0fd1e2a213e642288c8ea25b9a
description: 提示：是否要為組織部署 Tableau Mobile？請參閱 Tableau Mobile 部署指南。
---
[跳至主要內容](#main-content)

# Tableau Mobile 入門指南

> [!TIP]
> 
> **提示**：是否要為組織部署 Tableau Mobile？請參閱 [Tableau Mobile 部署指南](https://help.tableau.com/current/mobile/mobile-admin/zh-tw/admin_mobile_intro.htm)。

## 版本說明

### 新增日期：2026 年 10 月

#### 使用語音控制 Tableau Mobile

現在可以使用語音命令來導覽 Tableau 內容，並查看通知與警示。這些命令目前僅適用於 iOS。要使用這些命令，請先開啟 iOS 版旁白。有關語音命令的完整清單，請參閱 [使用語音命令巡覽（僅限 iOS）](https://help.tableau.com/current/mobile/mobile-user/zh-tw/tableau_mobile_explore.htm#voice)。

**警告：** 升級至 iOS 27 可能會導致您無法登入 Tableau Server 或 Tableau Cloud。如需詳細資訊，請參閱 [在 iOS 27 上 Tableau Mobile 登入可能會失敗](https://help.salesforce.com/s/articleView?id=005460854&type=1)。

### 2026 年 8 月的新增功能

#### 使用螢幕助讀程式摘要了解指標圖表

透過螢幕閱讀器的 AI 摘要設定，Tableau Mobile 使用裝置上的 AI 功能產生 Tableau Pulse 指標的走勢圖描述。說明包括有關圖表視覺成員的關鍵詳情，以便在 iOS 上使用 VoiceOver 或在 Android 上使用 TalkBack 時了解資料。任何資料都不會傳送到 AI 提供者。這些描述已加密並安全地儲存在裝置上。要了解如何調整 Tableau Mobile 的設定，請參閱[變更設定或切換網站](#Change)。

#### 為適用於 Workspace ONE 的 Tableau Mobile 應用程式淘汰做好準備

針對行動應用程式管理系統的適用於 Workspace ONE 的 Tableau Mobile 應用程式正在被淘汰。若您正在使用適用於 Workspace ONE 的 Tableau Mobile 應用程式，請與您的管理員聯絡，以取得轉換至其他應用程式的協助。有關應用程式淘汰的詳情，請參閱[透過行動應用程式管理部署應用程式](https://help.tableau.com/current/mobile/mobile-admin/zh-tw/admin_mobile_intro.htm#deploy-the-app-with-mobile-application-management)。

### 2026 年 7 月的新增功能

#### 在深色模式下查看指標

「Tableau Pulse」索引標籤現在使用您為 Tableau Mobile 設定的主題。可以在 Tableau Mobile 設定中變更主題。

1. 選取畫面左上角的功能表圖示 (☰) 。
2. 選取「設定」。
3. 在「主題」下，選取「深色」。

![包含深色模式下的指標的 Pulse 索引標籤](/tableau/current/zh-tw/mobile/mobile-user/zh-tw/Img/pulse_dark_mode_mobile.png)

#### 調查資料詳細資訊

現在可以在 Tableau Mobile 上存取資料詳細資訊。資料詳細資訊包含有關檢視使用的資料來源和欄位的資訊，以及該檢視的使用情況資訊。要存取資料詳細資訊，請在檢視上選取「動作」 (⋯) 功能表，然後選取「檢視資料詳細資訊」。

資料詳細資訊是 Tableau Catalog 的一部分。若要檢視資料詳細資訊，Tableau 授權必須包含資料管理，並且管理員必須為站台啟用 Tableau Catalog。有關詳情，請參閱[關於 Tableau Catalog](https://help.tableau.com/current/online/zh-tw/dm_catalog_overview.htm)。

![儀表板上的資料詳細資訊功能表選項](/tableau/current/zh-tw/mobile/mobile-user/zh-tw/Img/mobile_data_details1.png)![顯示工作表檢視的資料詳細資訊](/tableau/current/zh-tw/mobile/mobile-user/zh-tw/Img/mobile_data_details2.png)

#### 在裝置鎖定時同步指標（僅限 iOS）

為系統存取開啟新的 Tableau Mobile 設定，以允許 Pulse 指標小工具與您的資料同步，即使您的裝置已鎖定。若未開啟此設定，則只有在裝置解鎖時才能同步小工具。有關小工具的詳情，請參閱[設定 Tableau 小工具以在主畫面上顯示指標](https://help.tableau.com/current/mobile/mobile-user/zh-tw/tableau_mobile_interact.htm#widget)。

管理員可以使用 `DisableSystemAccessWhenLocked` AppConfig 設定。有關詳情，請參閱[使用 AppConfig 自訂 Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/zh-tw/admin_mobile_ace.htm)。

此設定適用於 iOS 裝置。Android 裝置可在鎖定時與您的資料同步，而無需任何額外設定。

1. 選取畫面左上角的功能表圖示 (☰) 。
2. 選取「小工具選項」。
3. 選取畫面左上角的設定圖示。
4. 開啟「系統存取」 切換。

![小工具設定畫面上的系統存取設定](/tableau/current/zh-tw/mobile/mobile-user/zh-tw/Img/mobile_system_access.png)

### 2026 年 5 月新增

#### 在工作簿中內左右滑動切換工作表

您現在可以在包含多個工作表的工作簿上使用三個手指在工作表之間切換。如果要切換到特定工作表，仍然可以使用標題中的檢視圖示來選取該工作表。

![在 Superstore 工作簿中的工作表之間切換](/tableau/current/zh-tw/mobile/mobile-user/zh-tw/Img/mobile_switch_sheets.gif)

### 2026 年 4 月新增

#### 在主畫面上監視 Pulse 指標

若要密切關注您最愛的 Pulse 指標，請將 Tableau 小工具新增至主畫面。要讓小工具顯示 Pulse 指標，需要將指標新增為我的最愛，並調整應用程式設定，以便小工具可以存取您的資料。若要瞭解如何為小工具進行設定和選取指標，請參閱[設定 Tableau 小工具以在主畫面上顯示指標](https://help.tableau.com/current/mobile/mobile-user/zh-tw/tableau_mobile_interact.htm#widget)。

![顯示通話時間和等待指標的小工具](/tableau/current/zh-tw/mobile/mobile-user/zh-tw/Img/pulse_mobile_widget.png)

### 新增於 2026 年 1 月

#### 為指標關閉通知

如果您追蹤的指標進入不利的閾值範圍或具有新的不利趨勢時，您會收到通知。如果不想收到具體指標的通知，請關閉該指標的通知。要關閉通知，請選取該指標的動作 （⋯） 功能表，然後選取 「關閉通知」。或在通知上向左滑動，然後選取「關閉」。

![向左滑動以關閉通知](/tableau/current/zh-tw/mobile/mobile-user/zh-tw/Img/pulse_mobile_turn_off_alert.png)

要查看已關閉通知的指標清單，請選取 Pulse 首頁螢幕右上角的通知圖示，然後選取「 關閉通知 」索引標籤。如果決定要再次接收通知，請在指標上向左滑動，然後選取「開啟」。

### 2025 年 11 月新增

#### 接收指標重要變更的推送通知

現在，Tableau Mobile 會在偵測到您追蹤的指標發生不利變更時，以推送通知的形式向您傳送通知。這些通知包括指標進入不利閾值範圍以及偵測到新的不利趨勢時。點選通知即可深入瞭解這些資料變更。

![不利趨勢的行動通知](/tableau/current/zh-tw/mobile/mobile-user/zh-tw/Img/pulse_mobile_push_notification.png)

若要接收推送通知，必須在裝置上為 Tableau 應用程式開啟通知。即使 Tableau Mobile 應用程式已關閉，只要您已開啟通知，即可接收這些通知。若您有 Android 裝置，安裝 Tableau 應用程式時，這些通知預設為關閉狀態。

##### 在 Android 上開啟通知

1. 在 Android 裝置上，瀏覽到設定 > 通知 > 應用程式通知。
2. 從功能表中選取所有應用程式。
3. 選取 Tableau。
4. 在「通知類別」下，選取顯示未使用的類別。
5. 選取其他。
6. 確保 Tableau Pulse 切換已開啟。

##### 在 iOS 上開啟通知

1. 在 iOS 裝置上，瀏覽到設定 > 通知。
2. 選取 Tableau。
3. 確保允許通知切換已開啟。

### 2025 年 8 月的新增功能

#### 探索 Tableau Pulse 建議

查看 Pulse 索引標籤上的「為您建議」區段，探索趨勢指標。選取建議標頭將進入包含更多建議的螢幕。在具有 Tableau+ 授權版本的站台上，還會看到要搭配增強式問答提出的建議問題。有關這些建議可見性的資訊，請參閱[隱藏和顯示 Tableau Pulse 建議](https://help.tableau.com/current/mobile/mobile-user/zh-tw/tableau_mobile_interact.htm#pulse-recommendations)。

![Tableau Pulse 指標建議](/tableau/current/zh-tw/mobile/mobile-user/zh-tw/Img/pulse_mobile_recommendations.png)

#### 輕鬆存取連線到 Snowflake 的視覺效果

對於提示連線到Snowflake資料來源的視覺效果，Tableau Mobile 現在會在應用程式中處理驗證，因此無需開啟瀏覽器即可進行驗證。有關設定 Snowflake 連線的資訊，請參閱[為 Snowflake 連線設定 OAuth](https://help.tableau.com/current/pro/desktop/zh-tw/snowflake_oauth.htm)。

### 2025 年 5 月新增

#### 新增和移除指標追蹤者

現在，可以在 Tableau Mobile 中的「Pulse」索引標籤上管理指標的追蹤者。先前，可以自行追蹤或取消追蹤指標，但無法將其他人新增為追蹤者。

變更現有 Tableau Pulse 指標的篩選器時，若尚不存在指標，則會使用該篩選器集建立新指標。先前指標的追蹤者不會延續到新指標。新增追蹤者，以便其他人可以追蹤新指標。有關更多資訊，請參閱[管理追蹤者](https://help.tableau.com/current/mobile/mobile-user/zh-tw/tableau_mobile_interact.htm#followers)。

### 2025 年 4 月的新增功能

#### 在見解摘要中靜音指標

Tableau Pulse 在索引標籤頂部顯示見解摘要，突出顯示您追蹤指標中的關鍵見解。若不要 Tableau Pulse 在此摘要中包含有關特定指標的資訊，可以將這些指標靜音。在已關注的指標區段和摘要中仍會顯示靜音的指標，並且可以隨時取消靜音。

要將指標靜音，請在「Tableau Pulse」索引標籤上，點按該指標的（...） 功能表，然後選取「在見解摘要中靜音」。下次重新整理見解摘要時會靜音該指標。此變更適用於電子郵件和 Slack 摘要中的見解摘要，以及 Tableau Mobile 和 Tableau Cloud 上顯示的摘要。有關詳情，請參閱[自訂首頁和摘要](https://help.tableau.com/current/online/zh-tw/pulse_explore_metrics.htm#Grouping)。

![靜音指標選項](/tableau/current/zh-tw/mobile/mobile-user/zh-tw/Img/pulse_mobile_muting.png)

#### 調整指標的篩選器

現在可以按維度篩選 Tableau Pulse 指標。以前，您可以在 Tableau Mobile 上查看這些篩選器，但無法對其進行調整。有關詳情，請參閱[調整指標的篩選器](https://help.tableau.com/current/mobile/mobile-user/zh-tw/tableau_mobile_interact.htm#time-filter)。

![調整指標篩選器](/tableau/current/zh-tw/mobile/mobile-user/zh-tw/Img/pulse_mobile_filters.png)

### 2025 年 3 月的新增功能

#### 取得新的不利趨勢通知

如果 Tableau Pulse 偵測到追蹤的指標資料中出現了新的不利趨勢，您會在行動裝置上收到通知。有關詳情，請參閱[獲得關於 Tableau Pulse 見解的通知](https://help.tableau.com/current/online/zh-tw/pulse_alerts.htm)。

![Tableau Pulse 新的不利趨勢通知](/tableau/current/zh-tw/mobile/mobile-user/zh-tw/Img/pulse_mobile_alert.png)

#### 透過增強式問答功能探索更多見解（Tableau+，僅限英語）

增強式問答（探索）可以更輕鬆地發現跨業務關鍵指標分組的見解，然後在探索頁面上進行更深入的挖掘。由於它由 Tableau 中的 AI 提供支援，因此可以用自己的語言提出問題來獲得有關資料的答案。

Tableau Pulse 中的指標按資料來源、定義或時間範圍分組時，探索會使用統計演算法查看分組指標並發現相關、有趣且值得研究的見解。

增強式問答是 Tableau+ 的 Premium 功能。若要存取 Tableau Mobile 上的增強式問答，請選取指標群組上的探索更多。有關詳情，請參閱[在 Tableau Pulse 中提出問題並探索見解](https://help.tableau.com/current/online/zh-tw/pulse_ask_discover_qa.htm)。

![Tableau Pulse 增強式問答](/tableau/current/zh-tw/mobile/mobile-user/zh-tw/Img/pulse_mobile_discover.png)

### 2024 年 12 月新增

#### 在電話上查看更多 Pulse 指標

Pulse 索引標籤的改進版面配置會在畫面上顯示更多指標，以便您可以快速取得您的資料概觀。這種緊湊的版面配置適用於電話。

![Tableau Mobile Pulse 索引標籤，顯示 5 個指標](/tableau/current/zh-tw/mobile/mobile-user/zh-tw/Img/pulse_mobile_home_revamp_multi_metrics.png)

### 2024 年 10 月的新增功能

#### 在 Tableau Cloud 站台之間切換

站台切換器現在可供是多個 Tableau Cloud 站台成員的使用者使用。要了解如何切換站台，請參閱[變更設定或切換網站](#Change)。要了解如何在您管理的站台之間進行切換，請參閱 [讓使用者輕鬆在 Tableau Cloud 上切換站台](https://help.tableau.com/current/mobile/mobile-admin/zh-tw/admin_mobile_sso.htm#switch)。

### 2024 年 9 月的新增功能

#### 自訂「Pulse」標籤（僅限 Tableau）

現在，您可以透過對指標進行排序和分組自訂「Pulse」索引標籤，以輕鬆找到對您最重要的指標。更多資訊請參閱[自訂「Pulse」索引標籤](https://help.tableau.com/current/mobile/mobile-user/zh-tw/tableau_mobile_interact.htm#sort)。

### 2024 年 7 月的新增功能

#### 設定 Pulse 為開始頁面

現在可以將「Pulse」、「Explore」或「Home」索引標籤設定為 Tableau Mobile 中的開始頁面。有關詳情，請參閱[設定開始頁面](https://help.tableau.com/current/mobile/mobile-user/zh-tw/tableau_mobile_explore.htm#start)。

#### 變更指標的時間篩選器

現在檢視追蹤的指標時，可以調整時間篩選器以查看不同時段的資料。有關詳情，請參閱[調整指標的篩選器](https://help.tableau.com/current/mobile/mobile-user/zh-tw/tableau_mobile_interact.htm#time-filter)。

### 2024 年 6 月的新增功能

#### Tableau Pulse 提醒

曾經忘記檢查您的資料嗎？現在，如果最近沒有開啟 Tableau Pulse，Tableau Mobile 會傳送提醒，這樣您就不會錯過任何見解。可以透過調整裝置的 Tableau Mobile 通知設定來開啟或關閉此提醒。

2024 年 3 月的新增功能

#### 使用 Tableau Pulse 追蹤資料並發現見解

現在所有 Tableau Cloud 站台均提供 Tableau Pulse。在 Tableau Mobile 中會看到您追縱的 Tableau Pulse 計量，讓您可以隨時隨地存取個人化見解。更多資訊請參閱 [隨時瞭解 Tableau Pulse 指標](https://help.tableau.com/current/mobile/mobile-user/zh-tw/tableau_mobile_interact.htm#pulse)。請注意，要在 Tableau Mobile 中存取 Tableau Pulse，您的管理員需要為您的站台啟用 Tableau Pulse。

2024 年 1 月的新增功能

#### 試用 Tableau Pulse 測試版

Tableau Pulse 現已推出適用於 Tableau Mobile 的測試版。可透過 Tableau Pulse 追蹤所關注的指標、發現見解並獲得有關您資料問題的答案。更多資訊請參閱 [隨時瞭解 Tableau Pulse 指標](https://help.tableau.com/current/mobile/mobile-user/zh-tw/tableau_mobile_interact.htm#pulse)。

2023 年 3 月的新增功能

#### 將主題變更為深色模式

我們在 Tableau Mobile 這新增了一個新的深色模式主題。要開啟深色模式，請選取「 設定 > 主題」。從系統預設中選擇，如果在系統層級、淺色模式和深色模式下設定，則將根據您的偏好選擇深色模式。

![主題設定](/tableau/current/zh-tw/mobile/mobile-user/zh-tw/Img/mobile_dark_mode.png)

#### 與基礎資料互動

如果要在 Tableau Mobile 中檢視可視化的基礎資料時，現在會得到一個可以按欄位篩選的互動式表格。要檢視基礎資料，請從檢視中的動作 (…) 功能表中選取 「下載 > 資料」。

在 Tableau Mobile 中的「檢視資料」選項與 Tableau Cloud 或 Tableau Server 的選項相同，但針對移動裝置螢幕進行了最佳化。必須連線到 Tableau Cloud 或 Tableau Server 版本 2023.1 或更高版本才能看到新的「檢視資料」體驗。有關「檢視資料」顯示的資料以及如何對其進行自訂的資訊，請參閱 [檢視基礎資料](https://help.tableau.com/current/pro/desktop/zh-tw/inspectdata_viewdata.htm)。

2022 年 10 月的新增功能

#### 更迅速開啟連結的方法

現在，開啟指向檢視或指標的連結時，將自動取得登入相關站台的選項，然後再轉到內容。之前，若沒有登入，會看到錯誤訊息，並需要手動登入該站台。有關更多资讯，請參閱[開啟檢視和指標的外部連結](https://help.tableau.com/current/mobile/mobile-user/zh-tw/tableau_mobile_interact.htm#deep-links)。

## 關於 Tableau Mobile

Tableau Mobile 是 Tableau Cloud 和 Tableau Server 的隨附應用程式，方便您隨時隨地存取 Tableau 站台。Tableau Mobile 適用於 Android 和 iOS，即使您處於離線狀態，也可以透過該應用程式與網站上的內容進行互動，並探索資料見解。

![手機主畫面](/tableau/current/zh-tw/mobile/mobile-user/zh-tw/Img/mobile_home.png)

Tableau Mobile 用於檢視視覺效果，但不能建立視覺效果。要建立視覺效果，請在網頁瀏覽器中使用 Tableau Cloud 或者 Tableau Server。

### 取得 Tableau Mobile

[![從 Google Play 獲得](https://help.tableau.com/tableau/current/zh-tw/mobile/mobile-user/zh-tw/Img/mobile_google_play.png)](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp)[![在 App Store 下載](https://help.tableau.com/tableau/current/zh-tw/mobile/mobile-user/zh-tw/Img/mobile_app_store.png)](https://apps.apple.com/us/app/tableau-mobile/id434633927)

檢查 [Tableau Mobile 的技術規格](https://www.tableau.com/zh-tw/products/techspecs#mobile)，以查看作業系統和 Tableau 版本需求。

## 登入

要使用 Tableau Mobile，必須由 Tableau Server 或 Tableau Cloud 登入帳戶。若沒有帳戶，則可以[註冊 Tableau Cloud 試用版](https://www.tableau.com/zh-tw/products/cloud-bi)。

登入之前，如有必要，請確保已連線至公司的 VPN。若登入時反復遇到問題，請與 Tableau 管理員聯絡。驗證的方式可能會因 Tableau 環境而異。

### Tableau Server 與 Tableau Cloud 對比

使用 Web 瀏覽器，造訪您的 Tableau 網站。要確定是否使用 Tableau Server 或 Tableau Cloud，請將網址列中的 URL 與以下範例進行比較。

- Tableau Server 上的網站：`https://my-server/#/site/my-site/home`
- Tableau Cloud 上的網站：`https://10az.online.tableau.com/#/site/my-site/home`

您無法使用 Tableau Mobile 應用程式登入 Tableau Public (https://public.tableau.com)。但是，您可以使用行動瀏覽器造訪 [Tableau Public 網站](https://public.tableau.com)。

### 登入到 Tableau Server

1. 在 Tableau Mobile 中，若找不到「登入」畫面，請選取「開始使用」。
2. 在伺服器 URL 欄位中，輸入 Tableau Server 的位址。以 `https://` 或 `http://` 開頭，並以 `/#` 符號結束。例如，`https://my-server`。
    
    **注意：**如果您的 URL 省略 `https://` 或 `http://`，Tableau Mobile 只會嘗試安全的 (HTTPS) 連線。
    
    當您省略 `http://` 時，將不會使用 HTTP，因為缺少伺服器驗證，以及讓通訊維持機密的功能。如果您的伺服器使用 HTTP，您必須在 URL 開頭輸入 `http://` 以連線至該伺服器。
    
    您也會看到管理員加入的自訂伺服器清單。選取其中一個伺服器登入。
3. 選取「連線至伺服器」。
    
    您將進入伺服器的登入畫面。如果無法登入，請聯絡您的 Tableau 管理員以尋求協助。

### 登入到 Tableau Cloud

1. 在 Tableau Mobile 中，若找不到「登入」畫面，請選取「開始使用」。
2. 選取連線到 Tableau Cloud。
3. 您會進入 Tableau Cloud 登入畫面。如果無法登入，請聯絡您的 Tableau 管理員以尋求協助。

## 變更設定或切換網站

1. 選取畫面左上角的功能表圖示。
2. 選取設定，以變更應用程式預設值。
    
    ![正在開啟 Tableau Mobile 設定](/tableau/current/zh-tw/mobile/mobile-user/zh-tw/Img/tableau_mobile_settings.gif)
3. 選取「切換站台」，然後選取要切換到的站台。如果要切換到的站台未列出，請選取「登出」，然後登入新站台。
    
    ![網站切換功能表選項](/tableau/current/zh-tw/mobile/mobile-user/zh-tw/Img/tableau_mobile_site_switch.png)
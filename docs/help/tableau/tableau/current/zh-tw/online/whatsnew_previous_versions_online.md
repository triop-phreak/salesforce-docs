---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b92ee663448cbf84902cfe81565656487723ee914926816c3663fb0e1bc05c20
title: Tableau Cloud 先前版本中引入的功能
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/whatsnew_previous_versions_online.md
canonical_url: https://help.tableau.com/current/online/zh-tw/whatsnew_previous_versions_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d9f26a7d7a8f88c897941f64f352447a9af77538a86568b05ac59ff1ffa55ac0
description: Browse features introduced in previous versions of Tableau Cloud.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# Tableau Cloud 先前版本中引入的功能

> [!TIP]
> 
> 要查看自 2022 年 6 月以來最新的 Tableau Cloud 新增功能，請使用 [Tableau Cloud 版本說明](https://help.tableau.com/current/online/zh-tw/whatsnew_online.htm)中的 Tableau 版本導覽。

瀏覽先前發行版本的功能摘要。

[所有 Tableau Cloud 版本說明](https://www.tableau.com/zh-tw/support/releases/online "所有 Tableau Cloud 版本說明") | [所有已知問題](https://issues.salesforce.com/ "所有已知問題")

## 先前版本中的新增功能

2022 年 6 月的新增功能

### 使用 Azure Active Directory 預配使用者和群組

站台管理員現在可以自動化使用者管理、預配分組並透過 Azure Active Directory 指派 Tableau Cloud 站台角色。有關詳細資訊，請參閱[使用 Microsoft Entra ID 設定 SCIM](https://help.tableau.com/current/online/zh-tw/scim_config_azure_ad.htm)。

### 使用 Tableau 已連線應用程式授權存取 Tableau REST API

透過已連線應用程式，可以使用 JSON Web 權杖 (JWT) 代表使用者以程式控制方式授權存取 REST API。

有關詳細資訊，請參閱[已連線應用程式的存取範圍](https://help.tableau.com/current/online/zh-tw/connected_apps_scopes.htm)。

### 每個站點預設啟用「資料詮釋」

預設情況下，站點管理員可以使用站點設定和「資料詮釋」權限啟用「資料詮釋」。作者不再需要在「資料詮釋」設定對話方塊中設定工作簿選項線上檢視時允許在工作簿中使用「資料詮釋」（已移除工作簿設定）。在檢視模式下，對「資料詮釋」的存取基於站點設定、站點角色和「資料詮釋」權限。

有關詳情，請參閱[控制資料詮釋的存取](https://help.tableau.com/current/online/zh-tw/explain_data_control_access.htm)。

### 調整指標的比較和日期範圍

現在可以編輯指標的設定以變更比較、日期範圍和狀態指示器。以前，只能在建立指標時設定這些選項。有關更多資訊，請參閱[編輯指標的設定](https://help.tableau.com/current/online/zh-tw/metrics_create.htm#config)。

### 將 Tableau 資料故事新增到儀表板

現在可以在 Tableau Cloud 中建立資料故事，且僅可使用英文。資料故事會在儀表板中自動產生敘事見解，從而節省時間並呈現相關見解。與儀表板互動時，資料故事寫出的故事會進行調整，讓您能夠更深入地研究資料，並更快地識別關鍵見解。有關詳細資訊，請參閱[建立 Tableau 資料故事（僅限英文）](https://help.tableau.com/current/online/zh-tw/data_stories.htm)。

### 編輯發佈的資料來源

自 6 月起，現在可以編輯更多類型的連線，包括 Amazon Athena、OData、Databricks 和 SharePoint 清單。有關詳情，請參閱[編輯已發佈資料來源](https://help.tableau.com/current/online/zh-tw/edit_datasources.htm)。

### 自動暫停加速檢視

現在可以為消耗不必要資源的檢視自動暫停加速。可以設定加速自動暫停前加速工作每天、每週或每月可失敗的次數臨界值。有關詳情，請參閱[「檢視加速」](https://help.tableau.com/current/server/zh-tw/data_acceleration.htm)。

### 瞭解 ICU 68.2 升級

為提高安全性和提供更好的語言支援，我們正在升級到目前的國際統一碼部件 (ICU) 程式庫 68.2。此更新可解決排序問題，並更好地處理新的 Unicode 字元。此更新可能會影響儀表板排序、篩選和計算。若在計算欄位中使用字串比較，請確認計算仍按預期工作。有關詳情，請參閱[字串函數](https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_string.htm)。

### Tableau Catalog - 資料管理的一部分

**「資料問答」濾鏡出現在歷程中** - 歷程窗格現在包含濾鏡資訊。有關詳情，請參閱[使用歷程進行影響分析](https://help.tableau.com/current/online/zh-tw/dm_lineage.htm)。

### 虛擬連線 - 資料管理的一部分

**虛擬連線支援修訂歷程記錄**\- 修訂歷程記錄可讓您檢視對連線的變更、刪除修訂或將連線還原到以前的版本。

**針對資料原則測試的增強篩選器功能**\- 在虛擬連線編輯器中，預覽已套用資料原則的資料時，現在可以查看原則允許的值和被篩選掉的值。

### Tableau Bridge 支援 OAuth

Tableau Bridge 現在支援將 OAuth 作為驗證方法連線到：Snowflake、Google BigQuery、Google 雲端硬碟、Salesforce 和 OneDrive。相比基本的使用者名稱和密碼驗證，使用 OAuth 可提供更好的安全性，並且更易於管理。有關更多資訊，請參閱[發佈已啟用 Oauth 私有基於雲端的資料來源。](https://help.tableau.com/current/online/zh-tw/to_bridge_vpc.htm#oauth_bridge)。

2020 年 5 月新增

### 管理員洞察作業效能資料來源

憑藉管理員洞察獲取您站台的更多可見度您現在可以連線到作業效能資料來源，查看站台後台作業的事件和執行階段資訊。作業包括擷取重新整理、Bridge 重新整理和流程執行。有關詳情，請參閱[使用管理員洞察建立自訂檢視](https://help.tableau.com/current/online/zh-tw/adminview_insights.htm)。

2022 年 3 月的新增功能

### Bridge 集區的 IPv4 位址支援

將網域對應到 Bridge 集區時，站台管理員可以在專用網路允許清單中指定 IPv4 位址，以重新整理在其連線中使用 IPv4 位址的資料來源和虛擬連線。有關詳情，請參閱[設定集區](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm#ip)。

### 加快檢視的載入時間

工作簿所有者、站台管理員和伺服器管理員現在可以加快其檢視的載入時間。「檢視加速」會預先計算長時間執行的查詢，因此加速工作簿的載入速度更快。有關詳情，請參閱[「檢視加速」](https://help.tableau.com/current/server/zh-tw/data_acceleration.htm)。

![「檢視加速」視窗](/tableau/current/zh-tw/online/zh-tw/Img/view_acceleration.png)

### 自訂「檢視資料」視窗

在工作表中，可以在「檢視資料」視窗中自訂資料的表格顯示。從預設檢視中移除欄、變更欄順序、對欄進行排序或新增欄以提供更深入的內容。然後，可以將基礎資料的自訂檢視下載為 CSV 檔案以與團隊共用。

附註：自訂「檢視資料」視窗時，變更僅在「檢視資料」視窗開啟時保留。

Tableau Cloud、Tableau Server 和 Tableau Desktop 中提供了新的「檢視資料」視窗和自訂選項。有關詳情，請參閱[檢視基礎資料](https://help.tableau.com/current/pro/desktop/zh-tw/inspectdata_viewdata.htm)。

Tableau Cloud、Tableau Server 和 Tableau Desktop 中的鍵盤瀏覽和螢幕助讀程式可以存取「檢視資料」視窗及其選項。有關詳細資訊，請參閱「Tableau 的鍵盤協助工具」中的[「檢視資料」視窗](https://help.tableau.com/current/pro/desktop/zh-tw/access_keyboard_navigation.htm#view-data-window)。

### 在 Web 上開啟工作簿的工作表描述

現在 Tableau Cloud 和 Tableau Server 提供「工作表說明」。在 Web 上編輯工作簿時，在「工作表」功能表中，選取「工作表說明」。欄位描述也可在 Web 上找到。有關詳情，請參閱[取得工作簿中欄位和試算表的詳細資訊](https://help.tableau.com/current/pro/desktop/zh-tw/inspectdata_describe.htm)。

### 變更為 Tableau 中的搜尋行為

從 2022 年春季版本開始，變更了 Tableau 中「搜尋結果」頁面上的「搜尋」功能。在此版本之前，為內容編製索引以允許「部分權杖比對」。即，可以搜尋部分字串。例如，如果要搜尋「super」，結果可能包括標題、描述或者欄中含有單詞「Superstore」的內容，即使並不包含「super」這個詞。

從 2022 年春季開始，以一種新的方式建立索引，同時支援支持「完整權杖比對」和「模糊權杖比對」。即，您看到的結果將基於完整的字串，並且不會進行部分比對。模糊比對提供對完整字符串的部分比對。要尋找「Superstore」，您需要搜尋「superstore 」或整個字串的某些變體，例如「supertor」、 「sperstore」、或者「superstores」。僅搜索「super」不會返回該相符項。這種方法的目標和好處是減少干擾，將結果限制為與您的搜尋字串更相符的內容。

利用此變更的建議：

- 在查詢中使用完整的單詞
- 搜尋出現在內容標題或描述中的詞

#### 快速搜尋

快速搜尋的行為沒有變更，因此仍然支援部分權杖對比，但這意味著「快速搜尋」著的結果可能與「搜尋結果」頁面中的結果不同。

### Tableau Catalog - 資料管理的一部分

**虛擬連線的認證和資料質量警告**\- 現在可以認證和設定虛擬連線的資料質量警告。

**譜系中出現虛擬連線 -** 譜系窗格現在包含虛擬連線和虛擬連線表格資訊。有關詳情，請參閱[使用歷程進行影響分析](https://help.tableau.com/current/online/zh-tw/dm_lineage.htm)。

#### 開發人員資源

**中繼資料 API 中的**虛擬連線 - 虛擬連線和虛擬連線表現在可以使用中繼資料 API 進行尋址，並且可以在使用時出現在輸出中。有關詳情，請參閱 [Tableau 中繼資料 API 中的使用者可見參考性](https://help.tableau.com/current/api/metadata_api/zh-tw/docs/meta_api_model.html)。

### 虛擬連線 - 資料管理的一部分

**Salesforce 連接器支援虛擬連線** \- 可以將 Tableau 連線到 Salesforce 資料，並建立實作資料列層級安全性的虛擬連線和資料原則。有關虛擬連線的詳細資訊，請參閱[關於虛擬連線和資料原則](https://help.tableau.com/current/online/zh-tw/dm_vconn_overview.htm)。

**添加到空間使用檢視**的虛擬連接 - 虛擬連接作為對像類型添加到“空間使用統計”檢視中，因此管理員可以查看虛擬連接使用了多少磁盤空間。

2022 年 1 月的新增功能

### 為 Salesforce CDP 設定 OAuth

作為 Tableau Cloud 站台管理員，您可以為 Salesforce CDP 設定 OAuth。如需詳細資訊，請參閱[將 Tableau Cloud Web 製作連線到 Salesforce Data Cloud](https://help.tableau.com/current/online/zh-tw/config_oauth_sfdc_cdp_online.htm)。

### 更新管理員洞察資料來源

作為 Tableau Cloud 站台管理員，您現在可以指定管理員洞察資料來源在您的站台上更新的頻率。有關詳情，請參閱[管理管理員洞察](https://help.tableau.com/current/online/zh-tw/adminview_insights_manage.htm)。

### Tableau Cloud 登入更新

對於新增到多個 Tableau Cloud 站台的使用者，登入流程現在將提示使用者輸入他們嘗試存取站台的站台 URI。有關詳情，請參閱[登入 Tableau Cloud](https://help.tableau.com/current/online/zh-tw/to_signin.htm)。

### 使用管理員洞察取得檢視載入時間

使用新的管理員洞察資料來源更深入地瞭解您的 Tableau Cloud 站台。現在可以連線到視覺效果載入時間，以查看您站台上發佈的檢視的載入時間資訊。有關詳情，請參閱[使用管理員洞察建立自訂檢視](https://help.tableau.com/current/online/zh-tw/adminview_insights.htm)。

2021 年 12 月的新增功能

### 重設 MFA 驗證方法

站台管理員現在可以為遺失所有常用 MFA 驗證方法並被鎖定在站台之外的使用者重設 MFA。有關詳情，請參閱 [多重要素驗證和 Tableau Cloud](https://help.tableau.com/current/online/zh-tw/to_security_mfa.htm#mfa_locked_out)。

### 支援 IdP 啟動的 SLO

除了支援服務提供者 (SP) 啟動的單一登出 (SLO) 外，Tableau Cloud 還支援身份提供者 (IdP) 啟動的 SLO。有關適用於 Tableau Cloud 的 SAML 的設定和要求詳情，請參閱 [Tableau Cloud 的 SAML 要求](https://help.tableau.com/current/online/zh-tw/saml_online_requ.htm)。

### 使用 Tableau 連線的應用程式為內嵌內容啟用 SSO

從 2022 年 1 月初開始，站台管理員可以使用 Tableau 連線的應用程式建立和管理 Tableau Cloud 站台與內嵌 Tableau 內容的自訂應用程式之間的明確信任關係。使用連線的應用程式可以限制可內嵌的內容以及可內嵌內容的位置，並讓使用者能夠使用單一登入 (SSO) 存取內嵌內容，而無需與身份提供者 (IdP) 整合。詳細資訊，請參見[使用 Tableau 已連線應用程式進行應用程式整合](https://help.tableau.com/current/online/zh-tw/connected_apps.htm) 。

### 在多個私人網路中保持更多資料為最新

站台管理員現在可以配置多個 Bridge 集區來負載平衡資料新鮮度任務。集區可以對應到網域，使您能夠限制對私人網路中受保護域的存取，將集區專用於保持特定資料的新鮮和維護安全。有關詳情，請參閱[設定集區](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm)。

### 直接在 Tableau Cloud 中排程和管理基於檔案的資料來源重新整理

在 2021.4.3 版本中，使用 Bridge 的檔案型資料來源的重新整理將與線上排程整合。發佈者可以直接從 Tableau Cloud 排程和管理基於檔案的資料來源的重新整理排程。有關詳情，請參閱[設定私人網路重新整理排程](https://help.tableau.com/current/online/zh-tw/to_sync_schedule.htm)。

**附註：**您的站台管理員必須在映射到檔案型資料來源所在網域的集區中至少擁有一個 Bridge 2021.4.3 用戶端。

### 虛擬連線的資料新鮮度支援

使用 Bridge 使連線到私人網路資料的新虛擬連線保持新鮮。必須為站台啟用資料管理才能建立和使用虛擬連線。有關虛擬連線的詳細資訊，請參閱[關於虛擬連線和資料原則](https://help.tableau.com/current/online/zh-tw/dm_vconn_overview.htm)。

### 編輯發佈的資料來源

在 Tableau Cloud 中，現在可以編輯已發佈的資料來源。以前，只能編輯內嵌在工作簿中的資料來源。

無論是建立新的已發佈資料來源還是編輯現有的已發佈資料來源，都可以從「資料來源」頁面建立聯結並編輯架構。然後在發佈資料來源之前使用 Scratchpad 測試變更、建立資料夾、組織層次結構以及重新命名欄位和別名——所有這些動作都無需離開 Tableau。有關詳情，請參閱[編輯已發佈資料來源](https://help.tableau.com/current/online/zh-tw/edit_datasources.htm)。

![「編輯資料來源」按鈕](/tableau/current/zh-tw/online/zh-tw/Img/edit_published_data_source.png)

### 複製並貼上儀表板物件

現在可以在目前儀表板內或從其他工作表和檔案中的儀表板複製並貼上物件。但是請注意，無法複製儀表板中的工作表、依賴於特定工作表的項目（例如篩選器）或裝置配置上的物件。有關不受支援項目的完整清單和詳細說明，請參閱[複製物件](https://help.tableau.com/current/pro/desktop/zh-tw/dashboards_create.htm#Copy)。

![展開的儀表板物件內容功能表，並選取了「複製儀表板項目」選項。](/tableau/current/zh-tw/online/zh-tw/Img/dashboard_copy_object.png)

### 在儀表板、故事和工作表中重播動畫

現在，無論在何處使用 Tableau，都可以在儀表板、故事和工作表中重放動畫。按一下「重播」按鈕可倒帶並重播最近的動畫。還可以選擇要重播動畫的速度：實際速度、2 倍速度或 1/2 倍速度。動畫可幫助查看資料如何在上下文中變化，以便對資料做出更好的結論。有關詳情，請參閱[設置動畫格式](https://help.tableau.com/current/online/zh-tw/formatting_animations.htm)。

![按一下「重播」按鈕並變更重播速度的動畫](/tableau/current/zh-tw/online/zh-tw/Img/replay_animations.gif)

### 使用 Slack 共用「資料問答」視覺化

如果 Tableau 管理員有配置 Slack 整合，可以與有權存取濾鏡的任何人快速共用「資料問答」視覺化。在瀏覽器的右上角，按一下「共用」圖示，然後在文字方塊中輸入特定的使用者名稱。

![「共用」圖示](/tableau/current/zh-tw/online/zh-tw/Img/ask_data_link.png)

[以電子郵件、Slack 或連結共用「資料問答」視覺化](https://help.tableau.com/current/online/zh-tw/ask_data.htm#Share)。

### 使用先前在資料問答 (Ask Data) 中為分析功能保留的術語

以前，「資料問答」(Ask Data) 會忽略在資料來源欄位名稱和數值中找到的分析術語。但現在它像處理任何其他形式的資料一樣處理「平均」、「群組」、「篩選器」、「限制」、「排序」和「日期」等術語，無需修改其內容即可分析資料來源。

### 「資料問答」中以表計算查詢欄位

「資料問答」現在可讓您使用表計算來查詢欄位請注意，不能在這些計算的查詢運算式中包含篩選器、限制或「年度差異」比較

### 將「資料問答」濾鏡新增到收藏夾

現在可以將「資料問答」濾鏡新增到站台收藏夾清單中，幫助輕鬆返回它們。

### 向資料問答濾鏡作者提供回饋

若您對濾鏡的結構或如何最好地將其與「資料問答」(Ask Data) 結合使用有疑問，可以直接向作者傳送意見反應。

在「資料問答」(Ask Data) 查詢方塊的左側，按一下「i」圖示。

![將滑鼠懸停在顯示「資料問答」提示工具提示的資訊圖示上。](/tableau/current/zh-tw/online/zh-tw/Img/ask_data_tips_button.png)

接著，在提示對話方塊底部按一下聯絡濾鏡作者。

預設啟用此選項，但濾鏡作者可以按照 [讓使用者透過電子郵件向您傳送有關濾鏡的問題](https://help.tableau.com/current/online/zh-tw/ask_data_lenses.htm#Let)中的步驟將其隱藏。

### 在製作「資料問答」濾鏡時重新命名欄位和表格

如果資料來源中的欄位和表名稱不能反映使用者可以識別的術語，濾鏡作者現在可以為每個濾鏡重新命名這些項目。

在左側，將游標暫留在單個表或欄位上，然後按一下鉛筆圖示：

![欄位清單，其中一個值旁有編輯圖示。](/tableau/current/zh-tw/online/zh-tw/Img/ask_data_synonyms.png)

接著按一下右側的鉛筆圖示，提供更具代表性的名稱。

![含編輯圖示的欄位詳細資訊。](/tableau/current/zh-tw/online/zh-tw/Img/ask_data_rename.png)

有關詳情，請參閱[在 Tableau 網站上建立或設定濾鏡頁面](https://help.tableau.com/current/online/zh-tw/ask_data_lenses.htm#Create)。

### 將指標內嵌網頁

用內嵌指標在相關的網頁和應用程式中包含指標。要內嵌指標，請複製 Tableau 站台上提供的內嵌程式碼或編寫自己的內嵌程式碼。內嵌指標遵循與 Tableau Cloud 及 Tableau Server 上內嵌指標的站台相同的登入和權限限制，因此指標資料是安全的。有關詳情，請參閱[將指標內嵌到網頁](https://help.tableau.com/current/pro/desktop/zh-tw/embed_metrics.htm)。

### 為指標配置新的比較和狀態

建立指標時，現在可以調整日期範圍、配置歷史比較和設定狀態指標。設定的比較和狀態顯示在指標卡上，為使用者提供易於理解的指標，表明與之前的時間點或定義的特定值相比，指標的表現如何。有關詳情參閱，請參見[建立指標並進行疑難排解（已淘汰）](https://help.tableau.com/current/online/zh-tw/metrics_create.htm)。

![具有良好和不良狀態的利潤指標網格](/tableau/current/zh-tw/online/zh-tw/Img/metrics_grid.png)

### Salesforce 管理員洞察和 Nonprofit Cloud

連線到 Salesforce 後，現在可以為 Salesforce 管理員洞察和 Nonprofit Cloud 發佈其他工作簿和資料來源。內容是為組織自訂，讓您可以在 Tableau Cloud 瀏覽 Salesforce 資料。有關詳情，請參閱[使用 Salesforce 資料建立工作簿](https://help.tableau.com/current/online/zh-tw/to_connect_salesforce.htm)。

### 資料管理

### 虛擬連線和資料原則 - Data Management 的一部分

虛擬連線和資料原則包含在單獨許可的 Tableau Cloud 資料管理中。這些新的資料管理功能使您能夠為使用者提供單一、集中式的資料庫連線，並使用資料原則在連線中的表上定義列層級安全性。更多資訊，請參閱[關於虛擬連線和資料原則](https://help.tableau.com/current/online/zh-tw/dm_vconn_overview.htm)。

#### 使用虛擬連線可以獲得快速說明

在建立和測試新的虛擬連線時，只需按一下即可獲得說明。產品中提供的「快速說明」會根據在虛擬連線編輯器中的位置，或正在執行的操作顯示相關的即時說明內容。只需按一下「？」圖示以開啟可移動的說明視窗。

![產品中出現快速說明窗格](/tableau/current/zh-tw/online/zh-tw/Img/dm_vconn_quick_help.png)

### Tableau Catalog - 資料管理的一部分

**C內容歷程頁面上的自訂 SQL 資訊** - 目錄歷程頁面顯示的資訊可幫助使用者更了解其內容中的自訂 SQL。

- 歷程頁面上的橫幅標識使用自訂 SQL 的內容。
- 可以查看自訂 SQL 查詢。
- 對於可能導致歷程不完整的自訂 SQL 查詢，會顯示警告。

有關詳情，請參閱 Tableau Desktop 與 Web 製作説明中的[支援的歷程](https://help.tableau.com/current/pro/desktop/zh-tw/customsql.htm#supported-lineage)。

**Tableau Catalog 在自訂 SQL 查詢中支援 T-SQL 方言** - 支援 T-SQL 方言代表 Tableau Catalog 在使用自訂 SQL 時可以提供更完整的歷程。有關詳情，請參閱 Tableau Desktop 與 Web 製作説明中的[支援的查詢](https://help.tableau.com/current/pro/desktop/zh-tw/customsql.htm#supported-queries)。

**電子郵件中的資料品質警告連結會自動開啟「資料詳細資訊」窗格** - 按一下訂閱電子郵件中的資料品質警告時，該檢視將開啟並顯示「資料詳細資訊」窗格。此外，新的內嵌參數 showDataDetails 可用於開啟顯示「資料詳細資訊」窗格的檢視。有關詳情，請參閱 Tableau Desktop 與 Web 製作說明中的[內嵌程式碼的參數](https://help.tableau.com/current/pro/desktop/zh-tw/embed_list.htm)。

**歷程葉面上的欄位清單中出現繼承性描述**\- 當欄位的描述存在於該欄位的上游時，現在歷程葉面上的欄位清單中會有資訊顯示該描述承自何處。有關詳情，請參閱 Tableau Desktop 與 Web 製作說明中的[欄位描述如何被繼承](https://help.tableau.com/current/pro/desktop/zh-tw/qs_content_page.htm#how-field-descriptions-are-inherited-if-tableau-catalog-is-enabled)。

**基於外部資產輕鬆建立 Prep 流程** - 現在可以使用資料庫和表格作為 Prep Web 製作中新流程的起點。有關詳情，請參閱 Tableau Prep 說明中的[新增新流程](https://help.tableau.com/current/prep/zh-tw/prep_startflow.htm#start-a-new-flow)。

2021 年 9 月的新增功能

### 在 Slack 中分享、協作和追踪資料

現在，可以在 Slack 中使用 Tableau for Slack 應用程式查看 Tableau 通知，讓 Tableau Cloud 站台管理員連線到 Slack 工作區。一旦連線後，授權的 Tableau 使用者可以在評論中被提及時、團隊成員與他們分享內容時，或是資料達到資料驅動型警示中的指定閾值時，在 Slack 中收到通知。有關詳情，請參閱[整合 Tableau 與 Slack 工作區](https://help.tableau.com/current/online/zh-tw/slack_admin.htm)。

### 在個人空間中儲存工作簿

現在，Creator 和 Explorer 可以編輯內容並將其儲存到「個人空間」，這是 Tableau 網站上每個網絡作者的私人位置。儲存到「個人空間」的內容對使用者而言是私人的，並由新增的資源管理所控制。在「設定」中，可以啟用「個人空間」並設定使用者的儲存限制。管理員可以繼續存取和管理所有內容，包括「個人空間」內容。有關詳情，請參閱[在個人空間中建立和編輯私人內容](https://help.tableau.com/current/online/zh-tw/personal_space.htm)。

### 設定工作簿的資料新鮮度原則

使用工作簿資料新鮮度原則在效能和資料新鮮度之間取得平衡。雖然快取資料對於即時連線工作簿的效能非常有用，但在視覺效果中看到過時的快取資料可能會讓工作簿使用者感到困惑和沮喪。現在有了資料新鮮度原則，工作簿擁有者或管理員可以選擇精細的資料新鮮度原則，以便在業務需要時顯示最即時的資料。

從 Tableau Cloud 或 Tableau Server 的「工作簿詳細資料」對話方塊中，選擇「**編輯資料新鮮度原則」**。然後在下列選擇其中一種：

- **站台預設值**（在 Tableau Cloud 中為 12 小時）
- **始終實時**（Tableau 會一直取得最新資料。）
- **每隔一段時間來確保資料的新鮮度**...然後，設定時間間隔，例如每 12 小時一次。
- **以時間點來確保資料的新鮮度**...然後，設定日期和時間，例如星期一、星期三和星期五。太平洋時間上午 09:00。

資料新鮮度原則能在符合業務需求的計劃上優化工作簿效能。有關詳情，請參閱[為查詢快取設定資料最新狀態原則](https://help.tableau.com/current/online/zh-tw/data_freshness_policy.htm)。

![編輯資料新鮮度原則的動畫](/tableau/current/zh-tw/online/zh-tw/Img/data_freshness.gif)

### 重新命名發佈的資料來源

在 Tableau Cloud 及 Tableau Server 中，現在可以重新命名有「**儲存」**權限的已發佈資料來源。要重新命名已發佈資料來源，請按一下**更多動作**功能表，然後選擇**重新命名** ——就像重新命名工作簿一樣。您也可以使用[更新資料來源 REST API](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_data_source)重新命名已發佈資料來源。重新命名已發佈資料來源後，使用該資料來源的所有工作簿將在下一次資料來源重新整理完成後使用新名稱。有關詳情，請參閱[已發佈資料來源的最佳做法](https://help.tableau.com/current/pro/desktop/zh-tw/publish_datasources_about.htm)。

### 使用軸動畫查看和瞭解刻度變化

現在，可以在 Tableau Desktop、Tableau Cloud 和 Tableau Server 中使用軸動畫。例如，當要篩選包含新資料群組的視覺效果時，會看到軸的刻度因新增數值而發生變化。軸動畫可用來查看上下文中的刻度變化，以便對資料做出更好的結論。有關詳情，請參閱[設定動畫格式](https://help.tableau.com/current/pro/desktop/zh-tw/formatting_animations.htm)。

![篩選類別時軸發生變更的動畫](/tableau/current/zh-tw/online/zh-tw/Img/axes_animations.gif)

### 使用進階篩選

無論在何處使用 Tableau，現在都可以使用以前在 Tableau Desktop 中才有的進階篩選功能。使用「萬用字元」篩選功能來篩選符合篩選條件的字串。或者，製作適用於「條件」或「前 N 個」篩選器的「公式」。有關詳情，請參閱 [篩選分類資料 (維度)](https://help.tableau.com/current/pro/desktop/zh-tw/filtering.htm#filter-categorical-data-dimensions)。

### 為指標設定新的權限功能

已為工作簿新增「建立/重新整理指標」權限功能。有關詳情，請參閱「權限」主題中的[權限功能和範本](https://help.tableau.com/current/online/zh-tw/permissions_capabilities.htm)。

在 2021.3 之前，「建立/重新整理指標」功能是由「下載完整資料功能」所控制。在 2021.3 之前建立的工作簿上，具有「下載完整資料功能」的使用者將擁有「建立/重新整理指標」功能。

這一新功能為資料提供更精細的控制，允許您授予使用者建立指標的能力，同時拒絕查看或下載檢視完整資料的能力。

### 使用新網站設定和「執行資料詮釋」權限功能，控制存取「資料詮釋」

現在，Tableau 管理員可以在網站設定中控制「資料詮釋」的使用。在 2021.3 之前，只能在伺服器層級使用 tsm 組態集選項 ExplainDataEnabled，控制啟用或停用「資料詮釋」的能力。

作者現在可以使用「執行資料詮釋」權限功能在工作簿層級控制「資料詮釋」的可用性。有關詳情，請參閱「權限」主題中的[資料詮釋](https://help.tableau.com/current/online/zh-tw/permissions.htm#explain-data)。

**附註**：要在檢視模式下使用「資料詮釋」，工作簿作者還必須在「資料詮釋設定」對話方塊中，選擇**允許線上檢視此工作簿時使用資料詮釋**選項。有關詳情，請參閱[控制資料詮釋的存取](https://help.tableau.com/current/online/zh-tw/explain_data_control_access.htm)。

### 限制每個項目的標籤數量

新的設定可用來限制使用者新增到 Tableau 內容（例如工作簿和指標）以及外部資產（例如資料庫和資料表）的標籤數量。此設定可確保標籤不會造成資源消耗問題。當降低標記限制時，可避免新增超過限制的標記，但不會移除項目上超過限制的現有標記。有關詳情，請參閱[站點設定參考](https://help.tableau.com/current/online/zh-tw/sites_add.htm)。

### 確保 Bridge 使用 JDBC 或 ODBC 自訂連線

若 [Tableau 資料來源自訂 (TDC) 檔案](https://help.tableau.com/current/pro/desktop/zh-tw/connect_customize.htm)用於自訂一般 JDBC 或 ODBC 連線，則可以使用[將 .tdc 檔案用於一般 JDBC 或 ODBC 連線](https://help.tableau.com/current/online/zh-tw/to_sync_client_settings.htm#tdc)中描述的步驟來確保 Bridge 也使用這些自訂項。

### 使用 JSON 記錄監控 Bridge 重新整理

使用連線到 Bridge 用戶端的 JSON 記錄檔建立資料來源和檢視以監控重新整理作業。有關詳情，請參閱[設定集區](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm#json)。

### 向資料問答濾鏡作者提供回饋

如果對濾鏡的結構，或是如何將其與「資料問答」(Ask Data) 做出最佳利用有疑問，可以直接向作者傳送反饋意見。

1.在「資料問答」(Ask Data) 查詢方塊的左側，按一下「i」圖示。

![將滑鼠懸停在顯示「資料問答」提示工具提示的資訊圖示上。](/tableau/current/zh-tw/online/zh-tw/Img/ask_data_tips_button.png)

3.在提示對話方塊底部，按一下聯絡濾鏡作者。

預設啟用此選項，但濾鏡作者可以按照 [讓使用者透過電子郵件向您傳送有關濾鏡的問題](https://help.tableau.com/current/online/zh-tw/ask_data_lenses.htm#Let)中的步驟將其隱藏。  

### 使用先前在資料問答 (Ask Data) 中為分析功能保留的術語

以前，「資料問答」(Ask Data) 會忽略在資料來源欄位名稱和數值中找到的分析術語。但現在它像處理任何其他形式的資料一樣處理「平均」、「群組」、「篩選器」、「限制」、「排序」和「日期」等術語，無需修改其內容即可分析資料來源。

### 在資料問答 (Ask Data) 中存取表計算

如果發佈的資料來源含有匯總或排序表計算的計算欄位，「資料問答」(Ask Data) 現在可以像其他欄位一樣對這些欄位進行索引和分析。（不支援篩選或限制資料的表計算。）

### 在資料問答 (Ask Data) 中使用更長的欄位值

現在，「資料問答」(Ask Data) 可對長度最多為 200,000 個字元的欄位值進行索引，遠高於之前的 10,000 個字元限制。

### 為 Dremio 設定自訂 OAuth

從版本 2021.3 開始，可以為 Dremio 設定自訂 OAuth。有關詳情，請參閱 [OAuth 連線](https://help.tableau.com/current/online/zh-tw/protected_auth.htm#custom)。

### 資料管理

#### Tableau Catalog - 資料管理的一部分

**Web 製作出現繼承性描述**\- 當欄位的描述存在於該欄位的上游時，現在 web 製作會有資訊顯示該描述承自何處。有關詳情，請參閱 Tableau Desktop 與 Web 製作說明中的[在已發佈資料來源描述欄位](https://help.tableau.com/current/pro/desktop/zh-tw/qs_content_page.htm)。

**個人空間中的資產已編入索引**\- Tableau Catalog 為個人空間中的資產編制了索引，但透過歷程工具瀏覽的使用者會看到**所需的權限**，而不是有關個人空間中工作簿的資訊。

**在訂閱電子郵件中顯示資料品質警告**－如果工作簿或檢視的上游資產有警告，則訂閱電子郵件可以包含工作簿或檢視的資料品質警告。有關詳情，請參閱[訂閱中的資料品質警告](https://help.tableau.com/current/online/zh-tw/dm_dqw.htm#subscriptions)。

2021 年 8 月的新增功能

### 在「資料問答」(Ask Data) 中查看以色彩編碼的資料類型和簡化的限制用語

在「資料問答」(Ask Data) 中建立查詢時，可以查看以色彩編碼的有用圖示，這些圖示可識別資料類型，例如數字、文字字串、表格等。篩選範圍和排序的用語也已經簡化，使「資料問答」(Ask Data) 對查詢的詮釋更加清晰。

![「資料問答」 UI，顯示具有欄位名稱的模組化措辭。 ](/tableau/current/zh-tw/online/zh-tw/Img/ask_data_simple_phrasing.png)

### 識別在「資料問答」(Ask Data) 的詮釋中使用的元素

「資料問答」(Ask Data) 新增了關於如何在詮釋中使用輸入資料的視覺回饋。忽略的詞彙會變成灰色；將滑鼠停放在剩餘詞彙上會突顯它們是如何被納入上述詮釋的。

![「資料問答」(Ask Data) 對應。](/tableau/current/zh-tw/online/zh-tw/Img/ask_data_mapping.gif)

### 編輯「資料問答」(Ask Data) 濾鏡的欄位描述

當使用者將滑鼠停放在欄位上時，濾鏡作者現在可以自訂顯示的描述，更好地向濾鏡使用者的受眾解釋其目的。若要變更「說明」項目，請按一下欄位名稱右側的鉛筆圖示 。

![儀表板，其中選取值「訂單是否盈利？」，並醒目提示以下描述：計算每個訂單盈利能力的詳細資料層級運算式。](/tableau/current/zh-tw/online/zh-tw/Img/ask_data_description.png)

2021 年 6 月的新增功能

### 具有 MFA 的 Tableau

隨著安全形勢的發展，可能危及使用者認證的威脅變得越來越普遍，實施強大的安全措施，來保護您的組織和使用者非常重要。若組織不直接使用單一登入 (SSO) 身分識別提供者 (IdP)，則可以使用 Tableau 身分驗證啟用多重要素驗證 (MFA) ，在登入過程提供使用者更佳的安全保護。

有關詳情，請參閱以下內容之一：

- 若您是站台管理員，請參閱[關於多重要素驗證和 Tableau Cloud](https://help.tableau.com/current/online/zh-tw/security_auth.htm#mfa_requirement) 。
- 使用者請參閱[註冊多重要素驗證](https://help.tableau.com/current/online/zh-tw/to_signin.htm#mfa_register_user)。

### 簡化的「資料問答」(Ask Data) 站台設定

簡化的「資料問答」(Ask Data) 站台設定，現在可以為所有資料來源禁用或啟用全站台功能。如果啟用全站台，每個資料來源仍然可以自訂索引頻率。有關詳情，請參閱[為網站停用或啟用「資料問答」(Ask Data)](https://help.tableau.com/current/online/zh-tw/ask_data_enable.htm)。

### 在集合中組織項目

集合就像播放清單，讓使用者以有意義的方式組織內容。Viewers、Explorers 和 Creators 都可以建立和分享集合。有關詳情，請參閱[在集合中組織項目](https://help.tableau.com/current/pro/desktop/zh-tw/collections.htm)。

請注意，如果參與了集合的限制預覽，則用於控制公共集合的站台設定將不再存在。現在，集合權限的控制方式與其他類型的內容相同。有關詳情，請參閱[集合權限](https://help.tableau.com/current/online/zh-tw/permissions.htm#collections)。

### 使用 Salesforce 資料建立工作簿

現在可以將 Salesforce 資料整合到 Tableau Cloud 中，為您站台上的使用者建立入門內容。連接到 Salesforce 後，Tableau 會發佈即用型工作簿和資料來源，可快速啟動「銷售和服務雲」分析。有關詳情，請參閱[使用 Salesforce 資料建立工作簿](https://help.tableau.com/current/online/zh-tw/to_connect_salesforce.htm)。

### 配置設定 Web 製作中的擷取

現在可以配置設定 Web 製作中所建立的擷取。（可選）設定選項來指示 Tableau 如何儲存、定義篩選器並限制擷取的資料量：有關詳情，請參閱[在 Web 上建立擷取](https://help.tableau.com/current/online/zh-tw/datasource_extract.htm)。

### 將 Einstein Discovery 預測帶進網路上的準備流程

從版本 2021.2 開始，可以將在 Einstein Discovery 中構建的預測模型直接帶網路上的準備流程中。

**附註**：必須擁有用於存取 Einstein Discovery 的 Salesforce 授權和使用者帳戶，才能使用此功能。

借助機器學習和人工智慧的力量，您可以對流量資料進行批量評分，並在行的層級為預測結果產生新欄位，還可以新增最高預測因子和建議改進欄位，包含有關哪些欄位影響預測結果的資料。將「預測」步驟加入流程當中，登入 Einstein Discovery 並從部署的模型進行選擇，將其應用於流程資料中。然後產生流程輸出並在 Tableau 中使用新資料來源分析預測結果。此功能最初是在 Tableau Prep Builder 版本 2021.1.3 中推出的。有關詳情，請參閱 Tableau Prep 說明中的[新增 Einstein Discovery Prediction 到您的流程中](https://help.tableau.com/current/prep/zh-tw/prep_predictions.htm)和[在 Web 上建立流程並與之互動](https://help.tableau.com/current/online/zh-tw/web_author_flows.htm)。

### 站台中的多個分析擴充功能

從版本 2021.2 開始，現在可以為每個站台建立多個分析擴充功能連線。這表示具有不同語言或連線要求的組織可以在同一個 Tableau Server 站台上使用分析擴充功能，在不同的工作簿使用不同的連線。有關為站台設定分析擴充功能的更多資訊，請參閱[設定與分析擴充功能的連線](https://help.tableau.com/current/online/zh-tw/config_r_tabpy.htm)。有關使用分析擴充功能的詳細資訊，請參閱[使用分析擴充功能傳遞運算式](https://help.tableau.com/current/pro/desktop/zh-tw/r_connection_manage.htm)（Tableau Desktop 和 Web 製作說明）。  
  
**附註：**自 2021.2 起，Einstein Discovery 分析擴充功能每個站台仍僅限一個。

### 在已發佈儀表板中分享「資料詮釋」的詳細說明

「資料詮釋」具有重新設計的使用者介面，針對更廣泛的商業受眾進行優化。作者（具有編輯權限的 Creators 或 Explorers）現在可以在已發佈工作簿中，為儀表板和工作表的 viewer 啟用「資料詮釋」。Viewer 可以在檢視中選擇感興趣的標記並執行「資料詮釋」，能比以往更加深入地探索他們的資料。

在視圖模式下，預設的「資料詮釋」為不啟用，因此作者需要啟用此選項。有關如何在視圖模式下啟用「資料詮釋」的詳細資訊，請參閱[控制資料詮釋的存取](https://help.tableau.com/current/online/zh-tw/explain_data_control_access.htm#EnableExplainData)。

有關「資料詮釋」的詳情，請參閱[透過資料詮釋加速發現洞察力](https://help.tableau.com/current/online/zh-tw/explain_data.htm)、[開始使用資料詮釋](https://help.tableau.com/current/online/zh-tw/explain_data_basics.htm)和[使用資料詮釋的要求和注意事項](https://help.tableau.com/current/online/zh-tw/explain_data_requirements.htm#Control)。

### 設定自訂的 OAuth

身為站台管理員，現在可以為站台設定自訂的 OAuth 客戶端，來覆寫預設的 OAuth 客戶端。有關詳情，請參閱 [設定自訂的 OAuth](https://help.tableau.com/current/online/zh-tw/protected_auth.htm#custom_oauth_server)。

### 使用 Bridge 讓資料維持在最新狀態

Bridge 新增支援以下連接器：

- Alibaba AnalyticDB for MySQL
- 阿里雲 Data Lake Analytics
- Databricks
- Denodo
- Impala
- Kyvos

有關 Bridge 連接性的詳情，請參閱[與 Bridge 的連線](https://help.tableau.com/current/online/zh-tw/to_sync_local_data.htm)。

### 探索新的管理員洞察資料來源

使用新的管理員洞察資料來源，來深入了解 Tableau Cloud。現在可以連線到「群組」資料來源，以識別使用者的組員身份，或者連線到「站台內容」資料來源，以獲取有關站台內容項目的管理資訊。有關詳情，請參閱[使用管理員洞察建立自訂檢視](https://help.tableau.com/current/online/zh-tw/adminview_insights.htm)。

### Tableau Catalog - 資料管理的一部分

**新增欄位描述**\- 可以在已發佈資料來源中的欄位新增描述，然後顯示在資料來源頁面 Lineage 索引標籤上的 Description 列中。在構建視覺效果時，也能在「資料」索引標籤上查看描述。有關詳情，請參閱 Tableau Desktop 與 Web 製作說明中的[在已發佈資料來源描述欄位](https://help.tableau.com/current/pro/desktop/zh-tw/qs_content_page.htm#describe-fields-in-a-published-data-source)。

**資料品質警告更新**

- **警訊支援的文字格式**\- 建立或編輯資料品質警訊時，文字格式可使用粗體、底線和斜體，以及包括連結或影像。有關詳情，請參閱[設定資料品質警告](https://help.tableau.com/current/online/zh-tw/dm_dqw.htm#how-to-set-a-quality-warning)。
- **警告所需的訊息**\- 建立資料品質警告時，現在需要輸入顯示給使用者的訊息。（當設定 Tableau 監視擷取重新整理或流程故障時，則不會產生警告。）有關詳情，請參閱[設定資料品質警告](https://help.tableau.com/current/online/zh-tw/dm_dqw.htm#how-to-set-a-quality-warning)。

**Tableau Desktop 出現繼承性描述**\- 當欄位的描述存在於該欄位的上游時，現在 Tableau Desktop 會顯示該描述承自何處的資訊。有關詳情，請參閱 Tableau Desktop 與 Web 製作說明中的[在已發佈資料來源描述欄位](https://help.tableau.com/current/pro/desktop/zh-tw/qs_content_page.htm#describe-fields-in-a-published-data-source)。

**顯示完整的表名稱**\- 表格的完整名稱已新增到表格頁面。

**使用標籤篩選**\- 現在可以在「連線到」對話方塊中使用標籤篩選資料庫、檔案和表格。

**使用嵌入或非嵌入篩選**\- 在「外部資產」頁面上，可以使用資產類別 (嵌入或非嵌入) 來篩選資料庫、檔案和表格。

### 在網路上建立參數動作

現在可以在 Tableau Cloud 及 Tableau Server 中建立參數動作。建立參數動作時，可以自訂資料在視覺效果中的顯示方式。使用者可與視覺效果以直接互動的方式來變更參數值。有關詳情，請參閱[參數動作](https://help.tableau.com/current/pro/desktop/zh-tw/actions_parameters.htm)。

### 在網路上建立集合動作

現在可以在 Tableau Cloud 及 Tableau Server 中建立集合動作。使用集合定義資料子集，然後使用集合動作來控制集合中的成員與檢視中其他資料的比較。有關詳情，請參閱[集合動作](https://help.tableau.com/current/pro/desktop/zh-tw/actions_sets.htm)。

2021 年 4 月的新增功能

### Salesforce 身份驗證

若貴組織使用 Salesforce，則可以啟用 Tableau Cloud 使用透過 OpenID Connect 進行單一登入的 Salesforce 帳戶。啟用 Salesforce 驗證時，系統會將使用者導向 Salesforce 登入頁面，以便輸入由 Salesforce 儲存並管理的認證。可能需要最小的組態。請參閱 [Salesforce 身份驗證](https://help.tableau.com/current/online/zh-tw/security_auth_sfdc.htm)。

2021 年 3 月新增的功能

### 在重新設計的通知中心中查看新的留言和共用通知

使用者現在可以透過選取 Tableau 網站右上角的鈴鐺圖示來查看有關新留言和共用的通知。重新設計的通知中心還會顯示流程和擷取作業的更新。進行此更新後，舊的通知將繼續透過電子郵件傳送，但不會出現在通知中心中。要繼續透過電子郵件接收較早的通知，請巡覽至網站設定。在「管理通知」下，為每種通知類型選取「電子郵件」。有關詳情，請參閱[瀏覽 Tableau 網站](https://help.tableau.com/current/pro/desktop/zh-tw/navigating.htm)。有關設定資訊，請參閱[站點設定參考](https://help.tableau.com/current/online/zh-tw/sites_add.htm)。

### Tableau Catalog - 資料管理的一部分

**自動資料品質警告** - 可以將 Tableau 設定為監視擷取重新整理失敗和流程執行失敗。失敗發生時，Tableau 會產生向使用者顯示的資料品質警告。有關詳情，請參閱[設定資料品質警告](https://help.tableau.com/current/online/zh-tw/dm_dqw.htm)。

**快速搜尋結果已擴充** - 快速搜尋結果現在包括外部資產上的標籤。

#### 在 Tableau 儀表板中新增 Einstein Discovery 預測

透過新的 Einstein Discovery 儀表板擴充功能，使用者在檢視中選取標記時，他們會看到動態的預測更新和建議，以改善預測結果。作者可以將擴充功能物件拖動到儀表板畫布上，並從擴充功能庫中選取 Einstein Discovery，然後在 Tableau Cloud 中設定該擴充功能。有關詳情，請參閱[使用 Einstein Discovery 儀表板擴充功能探索 Tableau 中的預測](https://help.tableau.com/current/pro/desktop/zh-tw/einstein_discovery_dashboard_extension.htm)。

有關 Salesforce 和 Tableau 中所需授權、存取和權限的資訊，請參閱[存取要求](https://help.tableau.com/current/pro/desktop/zh-tw/einstein_discovery_predictions.htm#Requirem)。

有關 Tableau 中的 Einstein Discovery 簡介，請參閱 [Einstein Discovery](https://www.tableau.com/zh-tw/products/add-ons/einstein-discovery) 頁面和 [tableau.com](https://www.tableau.com/zh-tw/) 上的[示範](https://www.tableau.com/zh-tw/learn/webinars/einstein-discovery-tableau-demo)。

有關啟用 Einstein Discovery 儀表板擴充功能所需的設定步驟的詳細資訊，請參閱[設定 Einstein Discovery 整合](https://help.tableau.com/current/online/zh-tw/config_einstein_extensions.htm)。

2020 年 12 月新增功能

### 在 Web 上建立擷取

現在可以在 Web 製作過程中建立擷取，而無需使用 Tableau Desktop。有關詳情，請參閱[在 Web 上建立擷取](https://help.tableau.com/current/online/zh-tw/datasource_extract.htm)。除了現有工作簿之外，還可以擷取新的工作簿。或者，建立擷取可以在背景執行，並會在完成後通知您。這將允許您在建立擷取時時關閉製作工作階段，這可能有助於可能需要很長時間的大規模擷取。

### 建立流程並在 Web 上與其進行互動

現在可以使用 Tableau Prep Builder、Tableau Server 或 Tableau Cloud 建立流程，以清理和準備資料。連線到資料、建立新流程或編輯現有流程，您的工作每隔幾秒鐘會自動儲存一次。建立僅有您可用的草稿流程，或發佈您的流程讓其他人使用。如果您有資料管理功能，則從 Web 執行單一流程，或者使用 Tableau Prep Conductor 按排程自動執行流程。有關詳情，請參閱[在 Web 上建立流程並與之互動](https://help.tableau.com/current/online/zh-tw/web_author_flows.htm)。

### 在集合中組織項目（有限預覽）

集合就像播放清單，允許您組織 Tableau 內容。建立個人參考的私人集合，或建立可由您網站上其他使用者查看的公開集合。有關詳情，請參閱[在集合中組織項目](https://help.tableau.com/current/pro/desktop/zh-tw/collections.htm)。

身為 Tableau 管理員，您可以透過變更網站設定「允許公開集合」來控制使用者是否可以將集合設定為公開。

集合可為 Tableau Cloud 提供有限預覽。除非您的網站是預覽的一部分，否則您不會看到集合。如果您是希望加入預覽版功能的 Tableau 管理員， [請在此處註冊](https://www.surveymonkey.com/r/WPJSL6D)。

### Tableau Catalog 更新 - 資料管理的一部分

Tableau Catalog 包含在適用於 Tableau Server 和 Tableau Cloud 單獨授權資料管理功能中。有關詳情，請參閱[關於 Tableau Catalog](https://help.tableau.com/current/online/zh-tw/dm_catalog_overview.htm)。

此版本包括以下特色：

**資料品質警告歷史記錄管理員檢視** - 網站管理員可以使用預先內建的管理員檢視「資料品質警告歷史記錄」 查看網站上資料品質警告的使用情況。有關詳情，請參閱[資料品質警告歷程記錄](https://help.tableau.com/current/online/zh-tw/dm_adminview_dqw.htm)。

**在 Tableau Desktop 中檢視品質警告詳細資訊**\- Tableau Desktop 使用者可以將滑鼠停在「資料」索引標籤的警告圖示上，以檢視影響其工作簿中資料的資料品質警告詳情。有關詳情，請參閱[設定資料品質警告](https://help.tableau.com/current/online/zh-tw/dm_dqw.htm)。

**指標在歷程中顯示並顯示資料品質警告** \- 資料品質警告現在顯示在受警告影響的指標上。指標也會顯示在「歷程」工具中，使您能夠在執行影響分析時查看指標可能受到資核更改的那些影響。有關詳情，請參閱[建立指標並進行疑難排解（已淘汰）](https://help.tableau.com/current/online/zh-tw/metrics_create.htm#metrics-appear-in-tableau-catalog)。

### Tableau Prep Conductor 更新 - Data Management 的一部分

現在，只有在使用 Tableau Prep Conductor 來排程和監視流程時需要資料管理。其他流程相關的工作不再需要資料管理。如需詳細資訊，請參閱 [Tableau Prep Conductor](https://help.tableau.com/current/online/zh-tw/prep_conductor_online_intro.htm)。

### 分析擴充

分析擴充可使用 R 和 python 等語言，以及其他工具和平台在工作簿中擴展 Tableau 動態計算。這些設定端點可讓您在 Tableau Cloud 中為您的站台設定分析擴充功能。請參閱[設定與分析擴充功能的連線](https://help.tableau.com/current/online/zh-tw/config_r_tabpy.htm)。

### 使用「資料問答」(Ask Data) 並採用管理檢視

現在，您可以使用權新「資料問答」(Ask Data) 使用量管理員檢視來了解使用者如何與站點上的「資料問答」(Ask Data) 交流。儀表板反白顯示排名最高的「資料問答」(Ask Data) 使用者、資料來源和來源擁有者以及總體值指標。有關詳情，請參閱[資料問答使用情況](https://help.tableau.com/current/online/zh-tw/adminview_ask_data_usage.htm)。

2020 年 9 月和 10 月的新增功能

### Bridge（舊版）排程已移至新位置

對於需要使用 Bridge（舊版）排程將資料保持為最新狀態的擷取資料來源，可以從資料來源頁面上動作功能表中的新位置尋找並設定 Bridge（舊版）排程。有關詳情，請參閱[設定私人網路重新整理排程](https://help.tableau.com/current/online/zh-tw/to_sync_schedule.htm)。

![Tableau Bridge 下拉式功能表，其中包含使用 Bridge 進行排程的選項。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_schedule_leg_actions_menu.png)

**附註：**建議排程未變更位置，並繼續與線上重新整理排程整合在一起。但是，建議排程不再標示為「建議」，以更好地反映整合。此處描述的所有與 Bridge 相關的更新均已完成，以支援新的線上[排程體驗](https://help.tableau.com/current/online/zh-tw/schedule_add.htm#Add)。

### 自訂擷取重新整理排程

現在可完全自訂擷取重新整理排程，不再需要從預先填入的排程清單中選取。現在可以為擷取重新整理建立和管理每小時、每日、每週和每月的自訂排程。

詳情請參閱[「在 Tableau Cloud 中排程重新整理」](https://help.tableau.com/current/online/zh-tw/schedule_add.htm)。

### 關閉網頁物件

為防止儀表板中的網頁物件顯示目標 URL，請在站點設定中取消選取「啟用網頁物件」。

2020 年 8 月的新增功能

### 設定擷取的網站時區

在網站中，以擷取為基礎的資料來源會以國際標準時間 (UTC) 作為預設時區。網站管理員現在可以選擇設定不同的時區。

有關詳情，請參閱[變更時間設定](https://help.tableau.com/current/online/zh-tw/tz_for_extracts.htm)。

### 自動暫停非使用中工作簿的擷取重新整理

為了節省資源，Tableau 可以自動暫停非使用中工作簿的擷取重新整理工作。此功能僅適用於完整擷取重新整理，不適用於累加式擷取重新整理。此功能僅適用於每週或更頻繁執行的重新整理排程。

有關詳情，請參閱[為非使用中工作簿與資料來源自動暫停擷取重新整理](https://help.tableau.com/current/online/zh-tw/extract_auto_suspend.htm)。

### 透過登入時的授予角色來管理使用者群組的授權

管理員可以為使用者群組設定最低網站角色，並在建立或修改該使用者群組時選擇「登入時授予角色」。啟用「登入時授予角色」可減少管理授權的手動作業，因為管理員可依群組指定網站角色功能，並在使用者實際需要時佈建授權。透過等到使用者登入時才授與授權，管理員可簡化授權佈建，而不需要將授權授予給停用中的使用者。有關詳情，請參閱[登入時授權](https://help.tableau.com/current/online/zh-tw/grant_role.htm)。

### 為封存標記過時內容

2020.2 中引入的「過時內容管理」檢視現在具有一項新增功能，可讓您將內容標記為過時。然後，您可以選擇封存已標記的內容。如需詳細資訊，請參閱過時內容。

### Tableau Catalog 更新 - 資料管理的一部分

Tableau Catalog 包含在適用於 Tableau Server 和 Tableau Cloud 單獨授權資料管理中。有關 Tableau Catalog 的詳細資訊，請參閱[關於 Tableau Catalog](https://help.tableau.com/current/online/zh-tw/dm_catalog_overview.htm)。

此版本包括以下特色：

**在 Tableau Desktop 查看資料品質警告** - 當您在 Tableau Desktop 中開啟具有資料品質警告的工作簿時，警告圖示（藍色圓圈或帶有驚嘆號的黃色三角形）會出現在工作簿之資料表頁面上的「資料」索引標籤中。有關詳情，請參閱[設定資料品質警告](https://help.tableau.com/current/online/zh-tw/dm_dqw.htm)

**已新增「敏感資料」警告類型** - 您可以使用此新警告類型為組織中的敏感資料設定資料品質警告。有關詳情，請參閱[設定資料品質警告](https://help.tableau.com/current/online/zh-tw/dm_dqw.htm)

**內嵌資產列在外部資產中** - 您現在可以看見內嵌資產列在「外部資產」頁面中。有關詳情，請參閱[使用歷程進行影響分析](https://help.tableau.com/current/online/zh-tw/dm_lineage.htm#embedded-asset-appears-in-external-assets)。

**標記外部資產** - 為資料庫、資料表和欄新增標籤，此外，也可讓您使用個人身分資訊 (PII) 標記資料表和欄。有關詳情，請參閱 Tableau Desktop 與 Web 製作説明中的[標記項目](https://help.tableau.com/current/pro/desktop/zh-tw/tags.htm)。

### Web 製作和與檢視交互

與 Web 製作和與 Web 上的檢視交互相關的新功能及增強功能列在[Tableau 中針對使用者的新增功能和 Web 製作](https://help.tableau.com/current/pro/desktop/zh-tw/whatsnew_previous_versions_desktop_webauthor.htm#version-20203)和 [Tableau Desktop 功能比較](https://help.tableau.com/current/pro/desktop/zh-tw/server_desktop_web_edit_differences.htm)中。有關 Web 製作以及與檢視互動的主題，請參閱[在 Web 上使用 Tableau](https://help.tableau.com/current/pro/desktop/zh-tw/web_author_home.htm)。

2020 年 6 月新增的功能

### Tableau Bridge

**無需升級或安裝 Bridge – 發行者**

若您是只使用連線到內部部署相關資料來源的發行者，您將不再需要維護目前的用戶端或升級到最新版本。只要您使用「建議排程」移轉重新整理排程（下一個要點），您的管理員已經安裝並設定了至少一個 Bridge 2020.2 用戶端就沒問題。有關詳情，請參閱[設定私人網路重新整理排程](https://help.tableau.com/current/online/zh-tw/to_sync_schedule.htm)。

**整合的重新整理排程**

Bridge 的重新整理排程現在會與 Tableau Cloud 重新整理排程整合。給發行者的整合更新排程，稱之為建議排程，這代表：

- 您可以在管理自己的資料來源上擁有更大的控制權和靈活性。
- 針對特定的資料來源管理工作，像是更新連線認證，您對網站管理員依賴性會降低。

![排程擷取重新整理對話方塊，其中包含建議的重新整理排程。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_schedule_rec.png)

有關詳情，請參閱[Bridge 重新整理排程對比 Bridge 舊版排程](https://help.tableau.com/current/online/zh-tw/to_sync_schedule.htm#schedules)。

**保持私有雲資料更新**

使用 Bridge 存放雲端資料，僅可從私人網路內部存取，藉以保持資料更新。有關詳情，請參閱[連線到私人雲端資料](https://help.tableau.com/current/online/zh-tw/to_bridge_vpc.htm)。

**為擷取重新整理啟用共用**

在網路中所有 2020.2 用戶端中，除了即時查詢之外，用戶端還可以共用擷取重新整理。對網站管理員來說，擷取重新整理集區代表：

- 您可以專注於提供可用性、輸送量和延遲。
- 您可以最佳化用戶端集區的組成，以符合即時查詢的特徵與擷取重新整理的工作負載。

有關詳情，請參閱[設定集區](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm)。

**已更新的「設定」頁面**

對網站管理員來說，簡化的 Bridge 設定頁面讓您可以設定要在集區中包括或排除那些用戶端，讓瞭解那些用戶端需要更新至最新版本更輕鬆。有關詳情，請參閱[設定集區](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm#registered)。

![顯示用戶端連線狀態的資料表。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_settings_pooling_warning.png)

**附註：**當有較新的用戶端可供下載時，警告圖示才會顯示。警告圖示並不表示用戶端或相關 Bridge 資料來源有問題。

2020 年 5 月的新增功能

### 擷取重新整理的網站容量更新

為提高網站效能並確保一致的排程體驗，系統會為網站指派每日和同時擷取重新整理容量。有關詳情，請參閱 [Tableau Cloud 容量](https://help.tableau.com/current/online/zh-tw/to_site_capacity.htm)。

### 使用關係來合併資料以進行多資料表分析

關係是在 Tableau 中一種充滿彈性的新方式，可以合併多資料表分析的資料。現在資料來源可在新邏輯層中支援多表資料模型。Tableau 可識別資料來源中的各別資料表，並在原生層級為每個資料表執行彙總。

建立者可以使用關係合併表。使用邏輯資料表之間的關係即可更方便地以正確的詳細層級瀏覽與分析多資料表的資料，無需編寫專用計算來控制平均值和總計等彙總。

不需要為關係指定聯結類型；Tableau 會在分析期間依據工作表中的分析欄位和內容自動選取適當的聯結類型。

**附註：**您的工作簿必須使用嵌入式資料來源方可在 Tableau Server 或 Tableau Cloud 中編輯 Web 製作中的「資料來源」關係。您無法編輯發行資料來源中的資料模型。

為支援多資料表分析，已變更 Tableau 介面中的多個部分。工作表中的「資料來源」頁面（畫布、資料網格）、「檢視資料」視窗與「資料」窗格均已更新，以支援多資料表分析體驗。有關詳細資訊，請參閱[介面的各部分變更](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_datamodel_whatschanged.htm#data-source-page-changes)。

**附註**：在 Tableau 2020.2 和更高版本中，「檢視資料」欄順序已變更。為支援關係和邏輯資料表，需要進行此變更。有關詳情，請參閱 Tableau 2020.2 和更高版本中的[「檢視資料」欄順序變更](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_datamodel_whatschanged.htm#ViewDataColOrderChange)。

有關關係和資料來源變更的詳情，請參閱以下主題：

- [2020.2 中資料來源和分析的變更](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_datamodel_whatschanged.htm)
- [2020.2 中的關係、資料模型和資料來源的相關問題](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_datamodel_faq.htm)
- [Tableau 資料模型](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_datamodel.htm)
- [與您的資料建立關聯](https://help.tableau.com/current/pro/desktop/zh-tw/relate_tables.htm)及[使用效能選項最佳化關係](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_relationships_perfoptions.htm)
- [使用關係的多表資料來源的分析方式](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_multitable_analysis_overview.htm)
- [疑難排解多資料表分析](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_multitable_analysis_overview.htm#Troubles)
- [演練：善加運用關係](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_dont_be_scared.htm)

另請參閱此 Tableau 部落格文章：[關係，第 1 部分：在 Tableau 中導入新的資料建模](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)

### 建立指標以追蹤資料

指標有助於使用者追蹤資料變更。使用者可以從檢視創建指標，並使用它們來監視金鑰編號（如每日銷售額）。有關使用者如何建立指標的詳情，請參閱[建立指標並進行疑難排解（已淘汰）](https://help.tableau.com/current/online/zh-tw/metrics_create.htm)。

![網格中的多個指標](/tableau/current/zh-tw/online/zh-tw/Img/metrics_grid.png)

Tableau Cloud 管理員可確保使用者能夠為該站台建立指標或停用指標。有關詳情，請參閱[為指標設定](https://help.tableau.com/current/online/zh-tw/metrics_admin.htm)。

### 新增集合控制項以便使用者快速修改集合的成員

透過「集合控制項」，您的受眾無需編輯模式即可選擇集合的成員。使用者只需直接與檢視中的卡片互動，即可新增或刪除集合成員。再加上「集合動作」，您便擁有兩種功能強大的輔助功能，可讓您輕鬆視覺化所關注的集合。

有關詳情，請參閱[建立集合](https://help.tableau.com/current/pro/desktop/zh-tw/sortgroup_sets_create.htm)，或查看此部落格文章，[運用集合控制項在易於使用的套件中進行強大的分析](https://www.tableau.com/about/blog/2020/4/powerful-analytics-user-friendly-package-set-control)。

### 透過直接與視覺效果互動，從集合新增或刪除值

現在，使用「集合動作」，您和您的受眾即可使用視覺效果本身為集合新增值或從集合中刪除值。與視覺效果互動並選取要加入或排除的標記即可。再加上新的「集合控制項」功能，您便擁有兩種強大的方法可深入了解資料。

有關詳情，請參閱[集合動作](https://help.tableau.com/current/pro/desktop/zh-tw/actions_sets.htm)。

### 使用瀏覽器上傳並開啟工作簿

使用者現在無需透過 Tableau Desktop、REST API 或 TabCmd 發佈，即可將 Tableau 工作簿上傳到 Tableau 網站。在 Tableau 網站中，擁有 Creator 或 Explorer（可以發佈）站台角色的使用者可以選取「新建 > 上傳工作簿」將 .twb 或 .twbx 檔（最多 50 MB）上傳至專案。有關詳情，請參閱[將工作簿上傳到 Tableau 站台](https://help.tableau.com/current/pro/desktop/zh-tw/upload.htm)。

![功能表，其中包含建立新專案、工作簿或流程，或上傳現有工作簿的選項。](/tableau/current/zh-tw/online/zh-tw/Img/uploadworkbook.png)

### 從 Tableau Cloud 首頁存取儀表板啟動器

站台管理員建立者現在可以從 Tableau Cloud 首頁存取儀表板啟動器。使用這些預先設計的儀表板快速視覺化來自常見業務應用程式（如 Salesforce 或 ServiceNow ITSM）的資料。有關詳情，請參閱[使用加速器快速視覺化資料](https://help.tableau.com/current/online/zh-tw/accelerators.htm)。

### Tableau Catalog 更新 - 資料管理的一部分

Tableau Catalog 包含在適用於 Tableau Server 和 Tableau Cloud 單獨授權資料管理功能中。有關 Tableau Catalog 的詳細資訊，請參閱[關於 Tableau Catalog](https://help.tableau.com/current/online/zh-tw/dm_catalog_overview.htm)。

此版本包括以下特色：

**提高重要警告的可見性** \- 您可以將資料品質警告設定為高度可見，以便受警告影響的視覺效果使用者看到通知，且警告在 Tableau 的其他位置會以更明顯的黃色顯示。有關詳情，請參閱[設定資料品質警告](https://help.tableau.com/current/online/zh-tw/dm_dqw.htm)以及 Tableau Desktop 與 Web 製作說明內[瀏覽和分析檢視中的資料](https://help.tableau.com/current/pro/desktop/zh-tw/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information)中的「使用資料詳細資訊查看視覺效果資訊」。

**儀表板顯示在「歷程」窗格中** - 當您選擇歷程中的「儀表板」項目時，可以看到下游儀表板的清單。有關詳情，請參閱[使用歷程進行影響分析](https://help.tableau.com/current/online/zh-tw/dm_lineage.htm)。

**依照「認證」和資料品質警告篩選外部資產** \- 除了使用搜尋來縮小外部資產的選擇之外，您現在還可以依照「已認證」和資料品質警告篩選資料庫、檔案和表。

**連線時提供更多的篩選條件** \- 連線到資料時，您可以依照連線類型篩選資料庫和表。

### 有關新增功能的詳情

其他與 Web 製作和與 Web 上的檢視交互相關的新功能及增強功能列在 [Tableau 新增功能](https://help.tableau.com/current/pro/desktop/zh-tw/whatsnew_previous_versions_desktop_webauthor.htm#version-20202)和 [Web 製作和 Tableau Desktop 功能比較](https://help.tableau.com/current/pro/desktop/zh-tw/server_desktop_web_edit_differences.htm)中。有關 Web 製作以及與檢視互動的主題，請參閱[在 Web 上使用 Tableau](https://help.tableau.com/current/pro/desktop/zh-tw/web_author_home.htm)。

2020 年 2 月的新增功能

### 使用動態參數自動重新整理參數

現在，您可以將參數的目前值設定為單值、與檢視無關之計算的結果。此外，您還可以依據資料來源欄來重新整理參數的值（或網域）清單。這表示，每次開啟工作簿且 Tableau 連線到參數引用的資料來源時，工作簿中引用該參數的每個位置都會使用最新的值或網域。

有關詳情，請參閱[建立參數](https://help.tableau.com/current/pro/desktop/zh-tw/parameters_create.htm)。

### 透過外部身分提供程式自動化使用者佈建和群組同步

您可以使用身分識別提供者 (IdP)，自動從 Tableau Cloud 中新增或移除使用者，或從群組中新增或移除成員。Tableau Cloud IdP 使用者管理使用跨域身分管理 (SCIM) 標準，這是一種用於自動交換使用者身分資訊的開放式標準。目前我們支援 SCIM 與以下 IdP 一起使用：

- Okta
- OneLogin

SCIM 用於對諸如 Tableau Cloud 等雲端應用程式中的使用者進行設定。雲端 IdP 集中管理使用者身分，包括將使用者指派給應用程式和群組。IdP 使用 SCIM 標準來確保 \[下游\] 應用程式與使用 IdP 設定的這些設定指派保持同步。透過這種方式管理使用者可以提高安全性，且可大幅減少 Tableau Cloud 網站管理員管理網站使用者和群組成員需執行的手動工作。

如需詳細資訊，請參閱[SCIM](https://help.tableau.com/current/online/zh-tw/scim_config_online.htm)。

### 支援登入型授權管理

以登入為基礎的授權管理 可協助您在 Tableau Server 和 Tableau Cloud 上管理具有 Creator 角色之使用者的授權。具有 Explorer 或 Viewer 角色的使用者不能使用此功能。如果使用角色型訂閱搭配 Tableau Server 或 Tableau Cloud，您就可以使用 以登入為基礎的授權管理 來簡化授權管理，藉此免除使用個別的 Tableau Desktop 和 Tableau Prep Builder 產品金鑰。您只需要為內部 Tableau Server 管理一或多個產品金鑰；如果是 Tableau Cloud，則完全不需要管理任何產品金鑰。

有關詳情，請參閱[透過登入型授權管理來啟用 Tableau](https://help.tableau.com/current/online/zh-tw/license_lblm.htm)。

### 權限對話方塊的更新

使用新的權限對話方塊更快速設定權限。新的權限[範本](https://help.tableau.com/current/online/zh-tw/permissions.htm#templates)和功能分組可配合常見使用者案例。使用直接編輯功能（按兩下進入編輯模式），編輯權限規則變得比以往更容易。在不預先選取選項的情況下，同時搜尋群組和使用者。[複製](https://help.tableau.com/current/online/zh-tw/permissions.htm#copy-and-paste-permissions)自訂權限規則，並為其他群組或使用者貼上。使用新的設定，能以更符合直覺的操作將專案管理交給[專案主管](https://help.tableau.com/current/online/zh-tw/permissions.htm#set-a-project-leader)。有關權限的詳情，請參閱[權限](https://help.tableau.com/current/online/zh-tw/permissions.htm)。

### 鎖定巢狀專案

現在能以更加靈活的方式規範權限。可以單獨鎖定巢狀專案的專案權限。頂層專案可以作為具有不同權限模型的專案之組織容器。非管理員可以建立新的鎖定專案。有關詳情，請參閱[鎖定內容權限](https://help.tableau.com/current/online/zh-tw/permissions.htm#lock-content-permissions)。

### **「立即執行」**設定

這個新設定可讓管理員設定允許或封鎖使用者手動執行擷取重新整理、流程執行和訂閱。「立即執行」設定位於「常規」設定頁面上，且預設為選取，以允許使用者手動執行作業。

### Tableau Catalog 更新 - 資料管理的一部分

Tableau Catalog 包含在適用於 Tableau Server 和 Tableau Cloud 單獨授權資料管理功能中。有關 Tableau Catalog 的詳細資訊，請參閱[關於 Tableau Catalog](https://help.tableau.com/current/online/zh-tw/dm_catalog_overview.htm)。

此版本包括以下特色：

**新增連接器** - 從外部資產連接到更多資料。我們新增了對以下連接器的支援：Google Big Query、Google 雲端硬碟、Google 試算表、Box、Dropbox 和 OneDrive。

**建立工作簿** - 從「外部資產」頁面或從資料庫或表格頁面建立工作簿，以便進行目錄支援的連線。有關詳情，請參閱 Tableau Desktop 與 Web 製作說明內 [Creator：Web 製作入門](https://help.tableau.com/current/pro/desktop/zh-tw/getstarted_web_authoring.htm#tableau-catalog-users-create-workbooks-from-external-assets)中的「Tableau Catalog 使用者從外部資產建立工作簿」。

**篩選已認證和資料品質警告** \- 依「認證」來篩選資料來源、資料庫、檔案和表格，依連線來篩選資料來源，以及依資料品質警告來篩選資料庫和表格。詳情請參閱 Tableau Desktop 與 Web 製作說明內 [Creator：連線到 Web 上的資料](https://help.tableau.com/current/pro/desktop/zh-tw/creator_connect.htm#open-the-connect-to-data-page)中的「開啟『連線至資料』頁面」，或是[使用 Tableau Server 或 Tableau Cloud 至資料](https://help.tableau.com/current/pro/desktop/zh-tw/examples_tableauserver.htm#connect-from-tableau-desktop)中的「從 Tableau Desktop 連線」。

**增強「資料詳細資訊」窗格** -

- 您會看到一張迷你圖，顯示過去 12 週內檢視過工作表或儀表板窗格的次數。
- 很容易看到檢視上有警告。
- 展開欄位可查看其中繼資料，例如說明或計算。
- 若工作簿中的欄位繼承其說明時，請查看說明的來源。
    
    有關詳情，請參閱 Tableau Desktop 與 Web 製作說明內[瀏覽和分析檢視中的資料](https://help.tableau.com/current/pro/desktop/zh-tw/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information)中的「使用資料詳細資訊查看視覺效果資訊」。

2019 年 10 月的新增功能

### Web 製作和與檢視交互

與 Web 製作以及與 Web 上的檢視互動相關的新功能和增強功能的完整清單，請參閱 [Tableau Server 新增功能](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#whatsnew_desktop.htm)和 [Web 製作和 Tableau Desktop 功能比較](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#server_desktop_web_edit_differences.htm)中「在 Web 上準備、製作和檢視資料」列出的功能。有關 Web 製作以及與檢視互動的主題，請參閱[在 Web 上使用 Tableau](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#web_author_home.htm)。

### 檢視建議

Tableau Cloud 提供檢視建議，以幫助使用者發現相關內容。要瞭解有關這些建議的詳細資訊，請參閱[發現建議的檢視](https://help.tableau.com/current/pro/desktop/zh-tw/recommendations.htm)。

透過調整「設定」頁上的「檢視建議」下的選項，可以控制建議是否顯示在您的網站上，或者使用者名是否顯示在建議工具提示上。

### 資料表視覺效果增強功能

作者現在可以建立最多包含 50 個欄位的寬資料表。具有離散欄位的寬資料表現在還可以水準捲動。有關更多詳細資料，請參閱[定義資料表結構](https://help.tableau.com/current/pro/desktop/zh-tw/formatting_tableoptions.htm)。另外，請參見 [datavis.blog](https://datavis.blog/) 上 Tableau Public 大使 Marc Reid 的有關 [50 欄資料表](https://datavis.blog/2019/10/07/50-column-tables/)的帖子。

### 在 Web 上建立擷取

現在，您可以在瀏覽器中建立擷取，而無需使用 Tableau Desktop。有關詳情，請參閱[在 Web 上建立擷取](https://help.tableau.com/current/online/zh-tw/datasource_extract.htm)。您還可以使用 tabcmd 中新的 `createextracts` 和 `deleteextracts` 命令，為發行工作簿或資料來源建立或刪除擷取。有關詳情，請參閱 [tabcmd 命令](https://help.tableau.com/current/online/zh-tw/tabcmd_cmd.htm)。

### 使用管理員洞察（Beta 版）獲取檢視載入時間

最新版本的管理員洞察包括視覺效果載入時間向下切入儀表板和 TS Web 要求資料來源。您可以使用這兩種資源來幫助製作檢視的使用者更好地瞭解使用這些檢視的使用者的體驗。有關詳細資訊，請參閱[探索預先組建的工作簿](https://help.tableau.com/current/online/zh-tw/adminview_insights.htm#dashboards)以及[使用管理員洞察建立自訂檢視](https://help.tableau.com/current/online/zh-tw/adminview_insights.htm#datasources)。

儀表板和資料來源可_按要求_作為發行中的 Beta 版功能提供。要加入 Beta 版或提供有關新管理員洞察內容的想法和創意，請登入到[早期回饋](https://prerelease.tableau.com/key/online_admin)網站。

### 在 Tableau Bridge 用戶端未執行時停用電子郵件通知

如果排定的重新整理似乎未按排程執行，或者要停止收到有關用戶端未執行的通知，則可以停用電子郵件通知。有關詳情，請參閱[變更 Bridge 用戶端設定](https://help.tableau.com/current/online/zh-tw/to_sync_change_computer_site.htm#notrunning)。

### 要求存取

使用者現在可以要求存取權限以查看他們沒有檢視權限的專案、工作簿或檢視。當有人要求存取內容時，Tableau 會將電子郵件路由傳送給控制該內容權限的人員，其中包含有關要求的資訊以及有關變更存取權限的說明。有關管理權限的資訊，請參閱 [權限](https://help.tableau.com/current/online/zh-tw/permissions.htm)。

### 限制使用者資訊的可見性

「使用者可見性」網站設定可讓管理員管理具有 Viewer 和 Explorer 網站角色的使用者是否可以查看該網站上的其他使用者和群組，這對於多個用戶端使用的網站而言可能很重要。當「使用者可見性」設定為受限時，Explorer 和 Viewer 無法看到有關其他使用者的資訊，包括別名、專案擁有權、注釋等。建立者和管理員（包括網站管理員 Explorer）仍可以檢視使用者資訊。預設情況下，「使用者可見性」設定為「完全」。有關詳情，請參閱[管理站台使用者可見性](https://help.tableau.com/current/online/zh-tw/user_visibility.htm)。

### 啟用或停用網站的「資料問答」(Ask Data)

作為網站管理員， 您可以在網站設定的一般區域中控制「資料問答」(Ask Data) 的可用性。有關詳情，請參閱[為網站停用或啟用「資料問答」(Ask Data)](https://help.tableau.com/current/online/zh-tw/ask_data_enable.htm)。

### 管理沙箱化擴充

Tableau 現在支援沙箱化擴充，這是一種在 Tableau 託管的受保護環境中執行的新型儀表板擴充。與啟用網路的擴充一樣，沙箱化擴充是一些 Web 應用程式，這些應用程式在自訂儀表板區域中執行，並可使用 [Tableau Extensions API](https://tableau.github.io/extensions-api/) 與儀表板的其他部分交互。雖然啟用網路的擴充具有對 Web 的完全存取權限，但沙箱化擴充無法在 Tableau 之外共用資料或進行網路呼叫。沙箱化擴充為 Tableau 使用者和管理員提供新的安全層級。

若要瞭解有關控制擴展程式的更多資訊，請參閱[在 Tableau Cloud 中管理儀表板和視覺效果擴充功能](https://help.tableau.com/current/online/zh-tw/dashboard_extensions_server.htm)。如需擴充安全性和部署策略的更多資訊，請參閱 Tableau Server 說明中的[擴充安全性](https://help.tableau.com/current/server/zh-tw/security_extensions.htm)。

2019 年 9 月的新增功能

### 新增義大利文支援

Tableau 已新增支援義大利文。現在可從十一種語言中擇一設定 Tableau 顯示的使用者介面：

- 中文（簡體）
- 中文（繁體）
- 英文（英國）
- 英文（美國）
- 法文
- 德文
- 義大利文
- 日文
- 韓文
- 葡萄牙文
- 西班牙文

如需更多資訊，請參閲 Tableau 使用者説明中的[「變更語言及地區設定」](https://help.tableau.com/current/pro/desktop/zh-tw/useracct.htm#change-language-and-locale)。

除了在所有 Tableau 產品中新增義大利文之外，「說明」也同樣支援這些語言。若要以您偏好的語言讀取說明，請巡覽至 Tableau 網站上的[「Tableau 說明」](https://www.tableau.com/zh-tw/support/help)頁面底部，然後從頁尾選取語言。

![語言選項功能表](/tableau/current/zh-tw/online/zh-tw/Img/language_footer_generic.png)

### Tableau Data Management

資料管理功能是新的授權，可協助客戶管理 Tableau Server 或 Tableau Cloud 環境中的 Tableau 內容和資料資產。Tableau Prep Conductor 和 Tableau Catalog 包含在資料管理中。有關詳情，請參閱[關於 資料管理](https://help.tableau.com/current/online/zh-tw/dm_overview.htm)。

### Tableau Prep Conductor — 資料管理 的一部分

適用於 Tableau Server 和 Tableau Cloud 單獨授權資料管理附加元件中包含 Tableau Prep Conductor。Tableau Prep Conductor 採用 Tableau Cloud 的排程和追蹤功能，因此在資料發生變更時，可以自動執行流程以更新流程輸出，而不需要登入 Tableau Prep 手動執行各個流程。如需詳細資訊，請參閱 [Tableau Prep Conductor](https://help.tableau.com/current/online/zh-tw/prep_conductor_online_intro.htm)。

### Tableau Catalog 功能 — 資料管理 的一部份

Tableau Catalog 包含在單獨授權的 Tableau Server 和 Tableau Cloud 資料管理中，可為您提供在資料管理空間中使用的各種功能。您可以使用 Tableau Catalog 探索資料、統籌管理資料資產、傳達資料品質、執行影響分析，以及追蹤用於 Tableau 內容中的資料歷程。有關詳情，請參閱[關於 Tableau Catalog](https://help.tableau.com/current/online/zh-tw/dm_catalog_overview.htm)。

### Tableau 中繼資料 API

如果您是開發人員，並且對於存取透過 Tableau Catalog 編制索引或顯示的中繼資料感興趣，請參閱 [Tableau 中繼資料 API 說明](https://help.tableau.com/current/api/metadata_api/zh-tw/index.html)。

### 使用「資料詮釋」功能探索並檢查檢視

使用「資料詮釋」功能檢查、發現和深入剖析視覺效果中的標記。「資料詮釋」功能藉由對統計標記提出統計詮釋為您提供瞭解資料的新視窗（包括不在目前檢視中的資料來源處的潛在相關資料）。

具有編輯權限的 Creator 和 Explorer 在桌面上編輯檢視或是在 Tableau Cloud 或 Tableau Server 中編輯網頁上的檢視時可以使用「資料詮釋」功能。

詮釋會提供有關資料點可能如何影響標記值的資訊和視覺效果。您可以開啟視覺效果以進一步探索。有關詳情，請參閱 Tableau 使用者說明中的[使用「資料詮釋」檢查檢視](https://help.tableau.com/current/pro/desktop/zh-tw/explain_data.htm)。

![選取一個標記，並選取「資料詮釋」，以深入瞭解完整資料。](/tableau/current/zh-tw/online/zh-tw/Img/explaindata_overview.gif)

### 「資料問答」(Ask Data) 改進

使用者現在可以將「資料問答」(Ask Data)內嵌到 HTML 頁面、調整相對日期篩選器，以及在內容中查看最大和最小異常值。如需更多資訊，請參閱 Tableau 使用者說明中的[「透過「資料問答」(Ask Data) 自動建立檢視」](https://help.tableau.com/current/pro/desktop/zh-tw/ask_data.htm)。

![儀表板部分中醒目提示的內嵌圖示。](/tableau/current/zh-tw/online/zh-tw/Img/ask_data_embed.png)

資料來源擁有者和 Tableau 管理員現在除了欄位名稱外，可以新增欄位值的同義字。如需更多資訊，請參閱 Tableau 使用者說明中的[「優化「資料問答」(Ask Data) 的資料」](https://help.tableau.com/current/pro/desktop/zh-tw/ask_data_optimize.htm)。

![含 85 個唯一值，擴充以顯示行業值及其同義詞的範例的行業欄位詳細資料視窗。例如，貸方和信用合作社被顯示為銀行業的同義詞。](/tableau/current/zh-tw/online/zh-tw/Img/ask_data_value_synonyms_expanded.png)

### 作業管理

網站管理員現在可以檢視、監視及管理作業。有關詳情，請參閱[在 Tableau Cloud 中管理背景作業](https://help.tableau.com/current/online/zh-tw/server_backgrounder_job_management.htm)。  

2019 年 5 月的新增功能

### Tableau 支援十種不同的語言供您選用

Tableau 已新增支援兩個語言：繁體中文和英文（英國）。您現在可將 Tableau 顯示的使用者介面設定為下列十種語言之一：

- 中文（簡體）
- 中文（繁體）
- 英文（英國）
- 英文（美國）
- 法文
- 德文
- 日文
- 韓文
- 葡萄牙文
- 西班牙文

如需更多資訊，請參閲 Tableau 使用者説明中的[「變更語言及地區設定」](https://help.tableau.com/current/pro/desktop/zh-tw/useracct.htm#change-language-and-locale)。

除了在所有 Tableau 產品中提供兩種新語言之外，「說明」也同樣支援這些語言。若要以您偏好的語言讀取說明，請巡覽至 Tableau 網站上的[「Tableau 說明」](https://www.tableau.com/zh-tw/support/help)頁面底部，然後從頁尾選取語言。

![語言選項功能表](/tableau/current/zh-tw/online/zh-tw/Img/language_footer.png)

### 說明設計

每個「說明」頁面的右下角都會顯示一個藍色的「傳送意見反應」圖示，讓您能夠更輕鬆地傳送關於主題內容的意見反應。按一下該圖示，讓我們知道主題是否對您有幫助，您也可以對需要改善的內容發表評論。  

### 使用管理員洞察建立自訂管理檢視

為您的網站啟用管理員洞察專案，以建立有關Tableau Cloud採用、網站資料流、授權分配等的自訂管理檢視。有關詳情，請參閱[使用管理員洞察建立自訂檢視](https://help.tableau.com/current/online/zh-tw/adminview_insights.htm)。

### 為未完成的擷取重新整理設定電子郵件警示

作為由 Tableau Bridge 執行排程重新整理的擷取資料來源擁有者，您可以設定 Tableau Cloud 以向您傳送未完成重新整理的電子郵件警示。有關詳情，請參閱[變更 Bridge 用戶端設定](https://help.tableau.com/current/online/zh-tw/to_sync_change_computer_site.htm#refresh-alert)。

### Tableau Bridge 改進功能

以下是 Tableau Bridge 用戶端和工作流程的一些額外改進。

- 從用戶端功能表存取 Tableau Bridge 相關的管理檢視。
- 快速確定是否直接從用戶端支援實時查詢。
    
    ![Tableau Bridge 連結到資料來源，但站台上停用即時連線。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_client_livequery_disabled.png)
- 當由於用戶端未執行，導致排定的重新整理無法開始時接收電子郵件警示。  
    **附註：**Tableau Cloud 升級至 2019.2 後，某些資料來源擁有者可能會看到有關 Tableau Bridge 用戶端未執行的通知。有關詳情，請參閱[排程的重新整理似乎會未按排程執行：](https://help.tableau.com/current/online/zh-tw/to_bridge_troubleshoot.htm#notrunning)。

### 「資料問答」(Ask Data) 改進

對於使用者，「資料問答」(Ask Data)現在允許您以對話方式提問、套用簡單計算並建立多個工作表。如需更多資訊，請參閱 Tableau 使用者說明中的[「透過「資料問答」(Ask Data) 自動建立檢視」](https://help.tableau.com/current/pro/desktop/zh-tw/ask_data.htm)。

![向視覺效果中新增欄位或篩選器的搜尋欄位。](/tableau/current/zh-tw/online/zh-tw/Img/ask_data_adjust_textbox.png)

對於資料管理員與網站管理員：

- 「年份」和「日期」等單詞保留用於分析函數，應避免出現在欄位名稱中。
- 現在，為欄位名稱新增同義詞的功能僅限於資料來源擁有者和 Tableau 管理員，從而為使用者提供更一致的體驗。
- 使用情況分析儀表板會顯示最常用的查詢、熱門使用者和其他有用資訊。
    
    ![儀表板顯示「資料問答」使用情況分析，例如唯一使用者、使用者查詢、建議結果、一段時間內的使用情況、主要使用者和熱門欄位。](/tableau/current/zh-tw/online/zh-tw/Img/ask_data_usage_viz.png)

如需更多資訊，請參閱 Tableau 使用者說明中的[「優化「資料問答」(Ask Data) 的資料」](https://help.tableau.com/current/pro/desktop/zh-tw/ask_data_optimize.htm)。

### 主頁和巡覽改進功能

對於使用者和管理員，新的巡覽變更和頁面可讓您更容易開始使用及尋找相關內容：

- 請使用新的主頁存取最近的檢視，尋找我的最愛內容，以及查看網站上的熱門內容。歡迎橫幅及動作是根據網站角色量身定制的，以幫助使用者開始使用。

![首頁內容概述](/tableau/current/zh-tw/online/zh-tw/Img/home_overview.png)

- 專用的「我的最愛」及「最近」頁面可讓使用者存取所有最重要的內容。使用每個頁面右側上的排序和篩選條件選項來找到相關內容。
- 透過新的左側巡覽面板，使用者可以在網站上的重要頁面之間快速跳轉，包括「探索」頁面，在此頁面上他們可以於一個位置查看所有網站內容。面板與螢幕大小相對應，並且可以折叠。

![巡覽面板摺疊](/tableau/current/zh-tw/online/zh-tw/Img/Site_menu.gif)

- 當使用者檢視或建立視覺效果時，左側的巡覽面板就會消失，以提供更多空間供分析之用。緊湊的標題可輕鬆巡覽專案階層、搜尋網站並根據需要存取我的最愛內容。

如需瞭解詳情，請參閱 Tableau 使用者說明中的[「瀏覽 Tableau 網站」](https://help.tableau.com/current/pro/desktop/zh-tw/navigating.htm)。

### 警示側面板

當使用者選取任何檢視中的「警示」時，新的面板會顯示 viz 已存在的警示。若要建立對其他人可見的警示，請在建立警示時選取「對其他人可見」。在 2019.2 之前建立的警示對其他人不可見，但可以更新為對其他人可見的警示。如需瞭解更多資訊，請參閱 Tableau 使用者說明中的[「從 Tableau Cloud 或 Tableau Server 中傳送資料驅動型警示」](https://help.tableau.com/current/pro/desktop/zh-tw/data_alerts.htm)。

### Viewer 角色支援的自訂檢視

先前建立自訂檢視需要 Creator 或 Explorer 授權，但現在 Viewer 也可以建立。如需瞭解更多資訊，請參閱 Tableau 使用者說明中的[「使用自訂檢視」](https://help.tableau.com/current/pro/desktop/zh-tw/customview.htm)。

### 設定預設網站開始頁面

管理員可以為網站上的每個人設定預設開始頁面。站台使用者登入 Tableau Cloud 後會進入由管理員設定的開始頁面。如需瞭解更多資訊，請參閱[為所有使用者設定預設開始頁面](https://help.tableau.com/current/online/zh-tw/maintenance_startpg.htm)。

### 網頁製作改進功能

- 建立資料來源時，新增帶有參數的已儲存程序。
- 請參閱網頁製作中的狀態列以查找有關檢視的資訊，包括選定的標記與總標記、列和欄以及彙總的比較。如需有關狀態列的更多資訊，請參閱 Tableau 使用者說明中的[「狀態列資訊」](https://help.tableau.com/current/pro/desktop/zh-tw/environment_workspace.htm#StatusBar)。
- 使用拖曳欄位功能表，變更欄位的彙總。在任何卡片或架上右鍵按一下+拖曳（在 macOS 上，左鍵按一下+選項+拖曳），然後選取彙總類型。這會使用選取的彙總將欄位拖曳到卡片或架上。
- 建立、編輯和移除參數。

2019 年 2 月的新增功能

### 改進的內容瀏覽

為您提供一種瀏覽共用內容的新方式。當您開啟專案時，您可以在單個網格或清單中看到專案包含的所有內容 — 工作簿、檢視、資料來源、流程及巢狀專案。尋找內容變得更加簡單，因為您不再需要瀏覽不同內容類型的單獨頁面。有關詳情，請參閱[瀏覽 Tableau 網站](https://help.tableau.com/current/pro/desktop/zh-tw/navigating.htm)。

![顯示內容類型混合的專案](/tableau/current/zh-tw/online/zh-tw/Img/mycontent_project.png)

### 「資料問答」(Ask Data)以自動建立視覺效果

「資料問答」(Ask Data)推出了一種與資料互動的全新方式，讓您可在 Tableau 中鍵入問題並立即得到回應。回答以自動資料視覺效果的形式呈現，不需要手動拖放欄位或了解資料結構的細微差別。

「資料問答」(Ask Data)可讓您自然地提出複雜的問題，支援如時間系列和空間分析等關鍵分析概念以及如「去年」、「最早」和「最熱門」等交談片語的理解。

所有具有資料來源直接存取權限的使用者角色都可以使用「資料問答」(Ask Data)：建立者、檔案總管和互動者。

有關詳情，請參閱 Tableau 使用者說明中的[透過「資料問答」(Ask Data)自動建立檢視](https://help.tableau.com/current/pro/desktop/zh-tw/ask_data.htm)。

![按國家/地區和品種劃分的葡萄酒總價的樹狀圖。](/tableau/current/zh-tw/online/zh-tw/Img/ask_data_intro.png)

### 向量圖塊背景地圖

現在，在 Tableau Cloud 或 Tableau Public 上建立或發佈的地圖可使用向量圖塊更迅速地瀏覽地理資料。當您平移和縮放、標籤和圖示動態調整或調整形狀以適合檢視時，地圖顯示現在更加銳利和平滑。新的向量平鋪地圖可取代支援 Tableau 背景地圖的基礎技術，提供更加流暢和清晰的體驗。Tableau 地圖的背景製圖也已更新。

![放大地圖。](/tableau/current/zh-tw/online/zh-tw/Img/MapZoom.gif)

### 新的 Web 製作雲端連接器

使用 Box、Dropbox、Google 雲端硬碟、Google BigQuery 和 OneDrive 連接器將 Tableau Cloud 或 Tableau Server 連線至您的資料。有關詳情，請參閱 [Creator：連線到 Web 上的資料](https://help.tableau.com/current/online/zh-tw/creator_connect.htm)。

### 專案卡片影像

專案卡片上不再顯示專案卡片影像，除非其在專案描述中新增為最後一個項目並以 **!** （驚嘆號）封裝。有關詳情，請參閱[新增專案影像](https://help.tableau.com/current/online/zh-tw/custom_projectimage.htm)。

### 已擱置訂閱通知

當您訂閱檢視或工作簿時，會定期收到該內容的電子郵件快照。現在，如果您的訂閱因某些原因失敗，您將收到電子郵件通知，其中包含繼續或刪除失敗通知的連結。有關詳情，請參閱[建立檢視或工作簿訂閱](https://help.tableau.com/current/online/zh-tw/subscribe_user.htm)。

### 檢視 Tableau Cloud 和 Tableau Public 中新的人口統計資料

Tableau Cloud 及 Tableau Public 中的人口統計資料來源更新，與 Tableau Desktop 不同。如果您的地圖使用 Tableau Desktop 中的人口統計資料層，則在將該地圖發佈到 Tableau Cloud 或 Tableau Public 時，您可能會注意到一些小差異，包括時間段和圖例中的值中斷。此外，在 Tableau Desktop 中使用「區塊群組」資料層選項的地圖在發佈到 Tableau Cloud 或 Tableau Public 時會自動更新為「人口普查區」。將地圖發佈到 Tableau Cloud 或 Tableau Public 後，Tableau Desktop 中顯示的六個人口統計資料層將缺少：

- 人口增長投影
- 家庭增長投影
- 住宅單元增長投影
- 有效購買所得（中位數）
- 內建年結構（中位數）
- 居住時間（平均年數）

從 Tableau Desktop 向 Tableau Server 發佈地圖不會造成任何差異。

### 篩選條件改善

使用 Ctrl+ 按一下（在 Mac 上為 control-按一下）可在檢視多值篩選器中選取多個值。選取的值可以不連續，並以灰色反白顯示指示。選取值時，您可以按一下其中任意一個核取方塊以同時清除或選擇值。

### Web 製作增強功能

- 新的 Web 製作雲端連接器：使用 Box、Dropbox、Google 雲端硬碟、Google BigQuery 和 OneDrive 連接器將 Tableau Cloud 或 Tableau Server 連線至您的資料。
- 資料改善：Tableau Cloud 或 Tableau Server 中連線至新資料來源的作者現在可以執行初始化 SQL、連線至自訂 SQL 查詢以及新增聯結計算，以解決聯結中的欄位之間不相符的問題。
- 若要更清楚地區分儀表板項目，您現在可以使用「配置」窗格的「專案階層」區域或畫布上每個物件的下拉式功能表來重新命名這些項目。
- 發佈到 Web 之後，按一下瀏覽器中的「預覽裝置配置」以了解您的設計在桌上型電腦、平板電腦和電話上如何顯示。

若要瞭解新功能的相關資訊，請參閱 Tableau Desktop 與 Web 製作說明中的[新增功能](https://help.tableau.com/current/pro/desktop/zh-tw/whatsnew_desktop.htm)。

### 使用管理檢視檢閱和監視 Tableau Bridge 擷取工作

使用管理檢視檢閱和監視由 Tableau Bridge 執行的擷取重新整理工作。有關詳情，請參閱[Bridge 擷取](https://help.tableau.com/current/online/zh-tw/adminview_bridge_extract.htm)。

### 在 Tableau Bridge 中設定擷取重新整理逾時限制

若要確保長時間執行的重新整理工作不會阻止其他擷取重新整理，您可以強制執行由 Tableau Bridge 用戶端執行之工作的逾時限制。有關詳情，請參閱[變更 Bridge 用戶端設定](https://help.tableau.com/current/online/zh-tw/to_sync_change_computer_site.htm#timeout)。

### 在 Tableau Cloud 上尋找 Tableau Bridge 用戶端版本號碼

作為站台管理員，您可以查看 Tableau Cloud 了解與您站台關聯之 Tableau Bridge 用戶端的版本號碼。

![用戶端狀態表，其中醒目提示版本欄。 ](/tableau/current/zh-tw/online/zh-tw/Img/to_sync_admin_client_version.png)

**附註：**如果遺失用戶端的版本號碼，請登入安裝用戶端的電腦，然後從用戶端登入 Tableau Cloud。若執行上述操作後版本號碼未顯示，請考慮升級至最新用戶端。

### 說明設計

已經進行更新以協助您瀏覽我們的內容，包括可用於快速掃描和選取頁面上不同主題的最新右側功能表。

2018 年 10 月的新增功能

### Web 製作增強功能

- 建立密度地圖和圖表。使用密度標記建立可協助您識別資料中的「作用點」的地圖和圖表。
- 將影像物件新增至儀表板。輕鬆調整影像、新增目標 URL 並新增替代文字以改善儀表板的協助工具。
- 將導覽按鈕新增至儀表板。這些按鈕可協助使用者導覽至其他儀表板、工作表或本文。透過您自己的影像選擇性地自訂按鈕，或新增指示工具提示文字。
- 透過將工作表背景色彩設定為「無」，使工作表透明。
- 選取「複製為交叉表」將新的工作表插入工作簿，並用原始工作表中的資料交叉表檢視來填充該工作表。
- 建立、移動並調整點、標記和區域註釋以及調整大小。

若要瞭解新功能的相關資訊，請參閱 Tableau Desktop 與 Web 製作說明中的[新增功能](https://help.tableau.com/current/pro/desktop/zh-tw/whatsnew_desktop.htm)。

### 產品說明搜尋、巡覽和配置改進

產品說明內的搜尋結果已擴展為包括所有 Tableau 產品和說明文章的結果。說明版面設定和巡覽（例如目錄位置和瀏覽路徑）已更新，提供更加一致的跨產品說明體驗。

### 保護列層級擷取資料

在 Tableau 中使用現有方法保護列層級擷取資料以實現列層級安全性。有關詳情，請參閱 Tableau 使用者說明中的[限制資料列層級存取](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#publish_userfilters.htm)。

2018 年 7 月的新增功能

Tableau Cloud 已移轉到 Linux 伺服器。詳情請參閱 Tableau 網站上的[Tableau Cloud Pod 移轉](https://www.tableau.com/zh-tw/support/online-upgrade#tpVxeRf3YBvOXQLW.99)。

### Tableau 說明的變更

產品說明內的搜尋結果已擴展為包括所有 Tableau 產品和說明文章的結果。說明版面設定和巡覽（例如目錄位置和瀏覽路徑）已更新，提供更加一致的跨產品說明體驗。

### 獨立於 Tableau Desktop 安裝 Tableau Bridge

從版本 2018.2 開始，您可以獨立於 Tableau Desktop 安裝 Tableau Bridge。有關 Tableau Bridge 要求、與 Tableau Desktop 以前版本的相容性以及 Tableau Bridge 用戶端安裝的詳情，請參閱[安裝 Tableau Bridge](https://help.tableau.com/current/online/zh-tw/to_bridge_install.htm)。

### Tableau Bridge 不會自動重新啟動

獨立的 Tableau Bridge 用戶端不會使用自動重新啟動間隔來自動重新啟動。有關以前版本的 Tableau Bridge 需要的自動重新開機間隔的詳情，請參閱 Tableau 知識庫中的 [Tableau Bridge 常見問題](https://kb.tableau.com/articles/HowTo/tableau-online-sync-client-frequently-asked-questions?lang=zh-tw)。

**附註：**如果從 Tableau Bridge 2018.1 及更低版本升級到 Tableau Bridge 2018.2，則會忽略組態檔中保留的自動重新啟動間隔。

### Tableau Cloud 中的字型支援

Tableau Cloud 以下「可在 Web 上正常顯示的」字型：Arial、Courier New、Georgia、Tableau、Times New Roman、Trebuchet MS 和 Verdana。

如果視覺效果使用 Tableau Cloud 上沒有的字型，Tableau Cloud 將改用預設系統字型顯示視覺效果。有關詳情，請參閱 Tableau 網站上的[發佈後未按預期顯示字型](http://kb.tableau.com/articles/Issue/fonts-not-displaying-as-expected-after-publishing-to-public?lang=zh-tw)知識庫文章。

### 使用應用程式模式在 Tableau Bridge 中驗證即時連線

您現在可以使用應用程式模式在 Tableau Bridge 中快速驗證即時連線。這意味著，如果網站管理員啟用了此選項，則只有在登入到 Windows 後，您還可以選取執行即時查詢。有關詳情，請參閱 [Tableau Bridge 的工作方式](https://help.tableau.com/current/online/zh-tw/to_sync_local_data.htm#how-sync-works)。

### 在 Tableau Cloud 中管理儀表板擴展程式

儀表板擴展程式是為使用者提供在 Tableau 中直接與其他應用程式資料互動的新方式之 Web 應用程式。您可以控制允許在 Tableau 中執行的儀表板擴展程式並管理擴展程式對資料的存取權限。若要瞭解有關控制擴展程式的更多資訊，請參閱[在 Tableau Cloud 中管理儀表板和視覺效果擴充功能](https://help.tableau.com/current/online/zh-tw/dashboard_extensions_server.htm)。

### 借助 @提及讓同事加入資料對話

若要讓使用者參與到討論您在檢視中找到引人注目的資料的對話中來，請在註解中 @提及他們。在您開始輸入名稱時，組織中具有 Tableau 帳戶的相符使用者將出現在清單中，您可從中進行選取。有關詳情，請參閱 Tableau 使用者說明中的[檢視的註解](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#comment.htm?)。

![用於新增要在註解中提及的個人姓名的欄位。](/tableau/current/zh-tw/online/zh-tw/Img/comment_mention.png)

網站管理員可在網站設定的「常規」部分停用 @提及。

### Web 製作增強功能

- 透過使用儀表板擴展程式連線到外部應用程式來增強儀表板功能。請參閱 Tableau 使用者說明中的[使用儀表板擴展程式](https://help.tableau.com/current/pro/desktop/zh-tw/dashboard_extensions.htm)。
- 將儀表板項目與可視網格對齊。請參閱 Tableau 使用者說明中的[設定儀表板大小和版面配置](https://help.tableau.com/current/pro/desktop/zh-tw/dashboards_organize_floatingandtiled.htm#Grid)。

- 使用鍵盤快速鍵在 Web 上快速建立和編輯檢視。請參閱 Tableau 使用者說明中的[鍵盤快速鍵](https://help.tableau.com/current/pro/desktop/zh-tw/shortcut.htm#Shortcuts_webauth)。
- 建立多連線資料來源並聯接來自不同資料庫的資料（跨資料庫聯接）。請參閱 Tableau 使用者說明中的[聯接資料](https://help.tableau.com/current/pro/desktop/zh-tw/joining_tables.htm)。
    
    ![連線清單和圖表，圖表顯示訂單資料來源如何連線到包含銷售資料的資料來源。](/tableau/current/zh-tw/online/zh-tw/Img/online_crossjoin.png)
- 在 Web 上合併來自同一資料連線的資料。請參閱 Tableau 使用者說明中的[合併資料](https://help.tableau.com/current/pro/desktop/zh-tw/union.htm)。
- 在處理基於檔案的資料來源時，您可以對資料進行透視，從交叉表格式轉換為分列格式。請參閱 Tableau 使用者說明中的[對資料進行透視（從欄到列）](https://help.tableau.com/current/pro/desktop/zh-tw/pivot.htm)。
- 透過按 Ctrl+C (Windows) 或 (Command+C) (macOS) 複製資料網格中的選定值。或者，若要複製中繼資料網格中的選定值，請以右鍵按一下，並選取「複製」。
- 使用結構描述搜尋在「資料」窗格中查找欄位。
    
    ![資料窗格上的搜尋功能。](/tableau/current/zh-tw/online/zh-tw/Img/search_schema_web.png)
- 更好地控制排序。使用嵌套排序在每個區的上下文內對維度值進行排序。您不再需要建立計算欄位或合併維度。有關詳情，請參閱 Tableau 使用者說明中的[對視覺效果中的資料排序](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#sortgroup_sorting_computed_howto.htm#nested)。
    
    此外，您現在可以透過在檢視中的「列」或「欄」架上以右鍵按一下維度欄位來存取「排序」對話方塊。
- 如果變更了檢視（例如，透過調整篩選器），您現在可以建立資料通知，而無需先儲存自訂檢視。
- 現在可透過兩種方式開啟「編輯軸」對話方塊。將遊標暫留在靠近軸頂端（垂直軸）或右側（水準軸）的位置，並按一下出現的下拉箭頭。或者按兩下軸。
    
    ![遊標暫留在散佈圖軸上的向下箭頭圖示上。](/tableau/current/zh-tw/online/zh-tw/Img/editaxis_web_arrow1.png) ![向下箭頭圖示展開，以顯示編輯軸選項。](/tableau/current/zh-tw/online/zh-tw/Img/editaxis_web_arrow.png)
- 為軸選取「對數」標度時，您現在可以選取指定「對稱」以在對數標度軸上顯示包含 0 或負值的資料。有關詳情，請參閱 Tableau 使用者說明中的[編輯軸](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#formatting_editaxes.htm#Scale)。
    
    ![散佈圖說明銷售額和利潤之間的關聯性，並附有「編輯軸」對話方塊，其中醒目提示「刻度」選項。](/tableau/current/zh-tw/online/zh-tw/Img/editaxis_symlog.png)
- 透過以右鍵按一下檢視（在工作表或儀表板中），然後選取點或標記註解來建立和刪除註解。對註解再按一下右鍵，則可編輯或移除註解。
    
    ![顯示具有標記和點的地圖，其中包含標註標記或標註點的選項。](/tableau/current/zh-tw/online/zh-tw/Img/annotate_web1.png) ![醒目提示地圖上的附註圖示，其中包含刪除或編輯註釋的選項。](/tableau/current/zh-tw/online/zh-tw/Img/annotate_web.png)

### 在已發佈到 Tableau Cloud 的擷取中實現計算

如果需要以追溯方式在已發佈到 Tableau Cloud 擷取中實現計算，則可以使用 tabcmd 透過 `--addcalculations` 選項來重新整理發佈的擷取。有關在擷取中具體化計算的詳情，請參閱 Tableau 使用者說明中的[在擷取中具體化計算](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#extracting_optimize.htm#materialize_on_server)。有關 tabcmd 選項的詳情，請參閱[refreshextracts workbook-name 或 datasource-name](https://help.tableau.com/current/online/zh-tw/tabcmd_cmd.htm#id4cdb3410-1c41-4dad-b1d2-306542ac9b32)。

2018 年 4 月的新增功能

### 現正提供全新的使用者定期授權方案

Tableau 現在提供不同類型的使用者定期授權方案，以不同價格授予一系列的 Web 製作及其他功能。這樣，組織將能更靈活地使用適合的授權來滿足不同使用者的資料分析和視覺化需求。有關詳情，請參閱[使用者授權方案](https://help.tableau.com/current/server/zh-tw/license_server_overview.htm#user-based)，若想了解每種授權方案的功能，請參閱[Tableau 定價方案](https://www.tableau.com/zh-tw/pricing)。

### 使用儀表板樣板快速分析以雲端為基礎的資料

儀表板起始範本可幫助您快速製作並對來自基於雲端的系統（比如 Salesforce、ServiceNow、Oracle Eloqua 和 Marketo）的資料進行分析。只需建立一個新工作簿，並選取若干針對關鍵業務指標量身定制的美觀、資訊豐富的設計即可。有關詳情，請參閱[使用加速器快速視覺化資料](https://help.tableau.com/current/online/zh-tw/accelerators.htm)。

### 設定附加 Tableau Bridge 用戶端來平衡即時連線的負載

網站管理員可以在不同電腦上設定附加 Tableau Bridge 用戶端，以便平衡即時查詢的負載。有關詳情，請參閱[允許發佈者維護本機資料的即時連線](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm#set-up-more-clients)。

### 使用 Tableau Bridge 取消正在進行的已排程擷取重新整理

在某些情況下，您可能需要取消正在進行的擷取重新整理。如果已將擷取設定為按排程重新整理，您可以使用 Tableau Bridge 取消正在進行的擷取重新整理。有關詳情，請參閱[為 Tableau Bridge 資料來源建立排程](https://help.tableau.com/current/online/zh-tw/to_sync_schedule.htm#cancel)。

![Tableau Bridge 視窗，其中包含站台、訂單和模式選項。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_cancelrefresh.png)

### 在 Web 上連線到資料

利用 Creator 使用者授權，您可以在瀏覽器中直接連線到資料。上傳 Excel 或文字型資料來源、連線到雲端資料庫中或企業中的伺服器上儲存的資料，或連線到儲存到網站的已發佈資料。有關詳情，請參閱 [Creator：在 Web 上連線到資料](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#creator_connect.htm)。

### 在 Web 上準備資料

透過 Creator 使用授權，使用「資料來源」索引標籤來準備資料進行分析。建立聯結、新增新資料來源、使用 Data Interpreter 清理資料等。有關詳情，請參閱[建立者：在 Web 上準備資料](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#creator_data_prep.htm)。

### 向內嵌檢視中新增可存取工具列

作者可以啟用可存取工具列，以便所有使用者都能新增註解、下載檢視或將其與其他人共用。有關詳情，請參閱[針對協助工具製作檢視](https://help.tableau.com/current/pro/desktop/zh-tw/accessibility_create_view.htm)中的[發佈和內嵌檢視](https://help.tableau.com/current/pro/desktop/zh-tw/accessibility_create_view.htm#Publish)。

### 在較早版本的 Tableau 中下載工作簿

![下載圖示，其中包含選擇下載格式的選項。](/tableau/current/zh-tw/online/zh-tw/Img/export1_92.png)

舉例來說，如果需要在較早版本的 Tableau Desktop 中開啟工作簿，您可能需要將工作簿下載到其他版本的 Tableau。您可以選取下載工作簿的當前版本，或將其降級為較早版本。有關版本相容性的詳情，請參閱[使工作簿在版本之間相容](https://help.tableau.com/current/pro/desktop/zh-tw/publish_version_compatibility.htm)。

### Web 製作增強功能

- 在 Web 上編輯檢視時，您可以調整列標題的寬度和欄標題的高度。
    
    ![Tableau Cloud 調整標頭圖示大小，從左到右調整標頭大小。](/tableau/current/zh-tw/online/zh-tw/Img/online_resizeheader2.png) ![Tableau Cloud 調整標頭圖示大小，上下調整標頭大小。](/tableau/current/zh-tw/online/zh-tw/Img/online_resizeheader1.png)
- 「顯示」現在可用於儀表板。
- 按兩下註解可編輯其文字。
- 隱藏或顯示工具提示內部視覺效果工作表。在用作工具提示內容視覺效果的目標工作表中，按一下「隱藏」。若要再次顯示工具提示內部視覺效果工作簿，請在源試算表中按一下「取消隱藏所有試算表」。
- 透過使用「階層中的所有值」篩選選項來篩選檢視中的階層式資料。
- 透過在「標記」卡中按一下「路徑」屬性，將「線」標記類型變更為階梯線或跳躍線。
- 按兩下軸可編輯軸設定。

2018 年 2 月的新增功能

### 透過刪除註解來簡化討論區對話

如果註解不必要或不準確，您可以快速將其刪除。只需按一下右上角的 X。有關詳情，請參閱 Tableau 使用者說明中的[檢視的註解](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#comment.htm)。

2018 年 1 月的新增功能

Tableau Cloud 伺服器已升級到版本 10.5。

### 推薦的資料來源

推薦的資料來源向 Tableau Desktop 使用者顯示發佈到 Tableau Server 和 Tableau Cloud 的相關資料來源。這些建議基於組織中使用行為與目前使用者類似的其他使用者所使用的已發佈資料來源。

為了保持建議的準確性和最新狀態，伺服器每天都會檢查以下內容：

- 新內容 - 例如新的或更新的資料來源。
- 新的使用資訊 - 例如，Laura Rodriguez 使用「Food Catering」（食品餐飲）資料來源，Henry Wilson 使用「Monthly Sales」（月銷售額）資料來源。

有關推薦的資料來源的資訊，請參閱 Tableau 使用者說明中的[使用已認證和已推薦資料來源及表](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#datasource_recommended.htm)。

### 嵌套項目

如果要將內容分段為更大區域內的小節，您現在可以建立專案階層。例如，您可能會為每個部門建立一個專案。在每個最上層專案中，您可以根據受眾使用內容的方式（例如，正在連線到驗證的資料相對於正在進行協作）分離內容。有關詳情，請參閱以下文章：

- [使用專案管理內容存取權限](https://help.tableau.com/current/online/zh-tw/projects.htm)
- [在 Web 上巡覽 Tableau](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#navigating.htm "在單獨的瀏覽器索引標籤中開啟文章")一文中的「**專案巡覽**」

### 擷取使用新的 .hyper 格式

當您建立擷取時，它將使用新的 .hyper 格式。這種新格式的擷取利用改善的資料引擎，後者支援的分析和查詢效能與之前的資料引擎相同，但適用於更大的擷取。同樣，當您對 .tde 擷取執行擷取工作，擷取將升級為 .hyper 擷取。有關詳情，請參閱[擷取升級為 .hyper 格式](https://help.tableau.com/current/online/zh-tw/extracting_upgrade.htm)。

### 值計算方式的變更

為了提高資料來源效率和可擴展性，並生成與商用資料庫一致的結果，版本 10.5 中資料來源中值的計算方式可能不同。在某些情況下，這些變化可能會導致版本 10.4（及更早版本）與版本 10.5（及更高版本）之間檢視中的值和標記出現差異。這適用於擷取資料來源，並且可能適用於多連線資料來源、使用以檔案為基礎的資料即時連線的資料來源、連線到 Google Sheets 資料的資料來源、以雲端為基礎的資料來源、純擷取資料來源以及 WDC 資料來源。有關詳情，請參閱 Tableau 使用者說明中的[檢視中的值和標記變更](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#extracting_data.htm#semantics)。

### 桌面作業系統需求（64 位元取代 32 位元）

從版本 10.5 開始，Tableau Desktop、Tableau Reader 和 Tableau Public（桌上出版）只能在 64 位元作業系統上執行。版本 10.4 是 Tableau Desktop、Tableau Reader 和 Tableau Public 支援 32 位元 Windows 作業系統的最後一個版本。

### 在 Web 製作中新建

- 向儀表板中新增文字物件並對其進行編輯。
- 編輯工作表和儀表板標題。按兩下標題開啟「編輯標題」對話方塊。
- 編輯趨勢線並檢視趨勢模型的說明。若要檢視趨勢模型，請將遊標暫留在趨勢線的任何部分上。若要在 Web 上編輯趨勢線，請按一下趨勢線並將遊標保持在原處，然後按一下「編輯」功能表。
- 趨勢線現在包括「冪次」選項。
- 透過將一個維度拖到「資料」窗格中的另一個維度上來建立階層。
- 為欄位設定預設色彩屬性。
- 對於定量色彩圖例，提供了進階設定（未包括日期）。
- 在 Web 上編輯軸。若要在 Web 上開啟「編輯軸」對話方塊，請在檢視中按兩下軸。「編輯軸」對話方塊中可用的選項包括**「同步雙軸」**、清除軸範圍（**「重設」**）以及編輯刻度線。您還可以在欄位上下文功能表（在「列」或「欄」架上以右鍵按一下度量欄位）中啟用或停用**「雙軸」**。

### 預設情況下隱藏的經篩選的搜尋

經篩選的搜尋選項現在位於頁面的右側，預設情況下處於隱藏狀態。如果「篩選器」窗格已開啟，則切換圖示為深色 (![篩選器類型滑桿圖示。](/tableau/current/zh-tw/online/zh-tw/Img/qs_content_filters_icon01.png))，如果「篩選器」窗格已關閉，則切換圖示為淺色 (![篩選器類型滑桿圖示。](/tableau/current/zh-tw/online/zh-tw/Img/qs_content_filters_icon02.png))。有關搜尋的詳情，請參閱[搜尋內容](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#search.htm)。

若要使用經篩選的搜尋，請按一下 ![篩選器類型滑桿圖示。](/tableau/current/zh-tw/online/zh-tw/Img/qs_content_filters_icon02.png)。

![切換篩選器，以顯示搜尋方塊。](/tableau/current/zh-tw/online/zh-tw/Img/filtered_search_toggle.gif)

2017 年的新增功能

## 2017 年 9 月的新增功能

Tableau Cloud 伺服器已升級到版本 10.5。

### 資料驅動型通知

當資料達到重要業務閾值時，資料驅動型通知會自動向您指定的關鍵人員傳送電子郵件通知。有關如何建立和管理這些通知的資訊，請參閱 Tableau 使用者說明中的[傳送資料驅動型通知](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#data_alerts.htm)。

### 資料來源認證

認證提供了一種透過策展來提升資料來源的方法。網站管理員和專案負責人可以驗證符合組織安全和合規標準或您定義的任何其他標準的資料來源。有關詳情，請參閱[使用認證來幫助使用者查找受信任的資料](https://help.tableau.com/current/online/zh-tw/datasource_certified.htm)。

### Tableau Bridge 對即時連線的支援

Tableau Bridge 中的即時查詢功能現在可以由網站管理員啟用，而無需向 Tableau 請求存取權限。使用 Tableau Bridge 來維持與本機關係資料的即時連線並執行排程的擷取重新整理。有關詳情，請參閱[使用 Tableau Bridge 擴展資料新鮮度選項](https://help.tableau.com/current/online/zh-tw/to_sync_local_data.htm)。

### 檢視上的增強註解

註解已經完全重新設計，以啟動有關資料發現的對話。新的「註解」窗格顯示在檢視右側，而不是底部，因此您可以同時查看討論和資料。個人資料圖片也會自動顯示，可幫助您快速識別其他使用者。若要與他們共用已篩選的檢視，請新增互動式快照以及您的註解，以反白顯示您要描述的資料。

您在桌上型電腦瀏覽器中新增的任何註解也會出現在 Tableau Mobile 中（反之亦然），因此您可以輕鬆地在行動中與同事溝通。即使修改包含內容的工作簿（只要檢視名稱保持不變），檢視仍將保留註解。有關詳情，請參閱[檢視的註解](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#comment.htm)。

### 瞭解誰查看了檢視

如果您擁有自己的檢視，則可以快速找出組織中何人查看了您的檢視。在主網站頁面頂端，按一下「檢視」。然後將遊標暫留在您感興趣的具體檢視中，從右上角的功能表中選取「誰查看了此檢視？」。

### 內嵌檢視中符合 WCAG 標準的下拉式篩選器

在內嵌檢視中存取時，單值（下拉）和多值（下拉）篩選器現在符合 WCAG 標準。更多資訊請參閱[針對協助工具組建資料檢視](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#accessibility_overview.htm)和[針對協助工具製作檢視](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#accessibility_create_view.htm)。

### Web 製作的新增功能

#### 精確的儀表板間距，帶邊框和背景色彩控制

如果您以前使用空白物件來完善儀表板設定，則您真的會非常喜歡新的間距控制項。利用填補，您可以精確地在儀表板上放置各個項，同時邊框和背景色彩可使其非常醒目。有關詳情，請參閱[在項目周圍新增填補、邊框和背景色彩](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#dashboards_organize_floatingandtiled.htm)。

#### 在 Web 上開啟檢視工具列

在以前的版本中，當在 Web 上製作時，您只能在使用地圖檢視時查看和使用「檢視工具列」。現在，您可以在 Web 製作過程中為工作簿中的任何檢視或儀表板開啟檢視工具列。從頂端功能表中，選取「工作表」\>「顯示檢視工具列」，並選取選項。

#### 編輯群組

從 Tableau 版本 10.4 開始，您可以編輯群組。若要編輯群組，請在「資料」窗格中，以右鍵按一下群組欄位，並選取「編輯群組」。在開啟的「編輯群組」對話方塊中，可以在現有群組中新增或刪除成員，以及在群組欄位中建立新群組。您也可以選取「包括其他群組」。有關詳情，請參閱[對資料進行分組](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#sortgroup_groups_creating.htm)。

#### 建立別名

從 Tableau 版本 10.4 開始，您可以為維度中的成員建立別名，以使其標籤在檢視中以不同方式顯示。若要為欄位建立別名，請在**「資料」**窗格中，以右鍵按一下維度，並選取「別名」。在「編輯別名」對話方塊的**「值（別名）」**以下，選取成員並輸入新名稱。有關詳情，請參閱[在檢視中建立別名以重命名成員](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_fieldproperties_aliases_ex1editing.htm)。

#### 設定線條格式

當您在 Web 上製作時，您可以快速變更工作簿中的所有列。選取「格式」\>「工作簿」，然後展開「設定工作簿格式」中的「線條」部分，並進行選取。有關詳情，請參閱[在工作簿層級設定格式](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#formatting_workbook.htm)。

## 2017 年 7 月的新增功能

### 訂閱排程的使用者特定時區

訂閱排程以前局限於一個時區，但現在使用者可以選取任何時區。在瀏覽器視窗的頂端，按一下您的姓名，然後選取**「我的帳戶設定」**。然後，在**「訂閱時區」**下面，選取您建立的排程的時區。

## 2017 年 6 月的新增功能

### 所有擷取重新整理的預設工作優先順序

為了確保所有 Tableau Cloud 客戶處理的合理分佈，我們將移除站台管理員為排程擷取重新整理設定工作優先順序的能力。所有以前設定的優先順序將恢復為預設值。

## 2017 年 5 月的新增功能

Tableau Cloud 伺服器已升級到版本 10.5。

### Tableau Cloud sync client 進化為 Tableau Bridge

**受限版本，依照請求提供。**Tableau Online sync client 已經獲得了一些新的功能和一個新的名稱。使用 Tableau Bridge 來維持與本機關係資料的即時連線。Bridge 還具有 sync client 中提供的所有功能，以用於排程擷取重新整理。您現有的排程將繼續按照 sync client 中以前定義的方式執行。 

網站管理員只有發出請求才能使用即時查詢功能。有關詳情，請參閱[使用 Tableau Bridge 擴展資料新鮮度選項](https://help.tableau.com/current/online/zh-tw/to_sync_local_data.htm)。

### 身分識別提供者的 SAML 加密判斷提示

Tableau Cloud 現在支援身分識別提供者的 SAML 加密判斷提示。若要瞭解有關設定 SAML 單一登入的更多資訊，請參閱[在網站上啟用 SAML 驗證](https://help.tableau.com/current/online/zh-tw/saml_config_site.htm)。

### 支援使用者的網站存取權限

Tableau Cloud 管理員可以允許核准的 Tableau 支援技術人員存取其 Tableau Cloud 網站，以幫助進行客戶支援案例疑難排解。若要瞭解更多資訊，請參閱[啟用支援存取權限](https://help.tableau.com/current/online/zh-tw/enable_support_access.htm)。

### 說明重新設計

從版本 10.3 開始，Tableau Desktop 說明現在稱為 Tableau 說明。Tableau 說明包含與在 Tableau Desktop、Tableau Server 和 Tableau Cloud 分析和使用資料相關的所有說明主題。此說明適用於建立工作簿或資料來源並發佈它們的人員，以及想要在 Tableau 中查看檢視、與檢視交互和共用檢視的人員。

我們歡迎您提供有關此變更的回饋，以及您可能具有的關於如何使我們的內容更好的任何回饋或想法。請使用任何頁面頂端的回饋欄（「此頁面是否有幫助？」），以開啟註解欄位並提交您的回饋。

[「在 Web 上使用 Tableau」](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#web_author_home.htm)提供了曾位於 Tableau Server 和 Tableau Cloud 中的主題連結。

### Web 製作的新增功能

從版本 10.3 開始，Tableau Server 和 Tableau Cloud Web 製作主題現在位於 [Tableau 說明](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm)中。

#### 儲存資料來源

現在，您可以選取將已發佈工作簿中內嵌的資料來源另存為 Tableau Server 和 Tableau Cloud 其他使用者可以連線到的已發佈的單獨資料來源。儲存資料來源時，可以選取更新工作簿以連線到新儲存的資料來源。

![下拉式功能表，其中包含重新整理、關閉、儲存和檢視目前維度的選項。](/tableau/current/zh-tw/online/zh-tw/Img/datasource_saveonweb1.png) ![對話方塊，詢問您是否要儲存資料來源「銷售目標」，以供伺服器上共用使用。](/tableau/current/zh-tw/online/zh-tw/Img/datasource_saveonweb2.png)

#### 編輯定量色彩圖例

您現在可以在 Web 製作中編輯連續色彩圖例的調色盤。您可以從「標記」卡中或透過按一下圖例上的下拉箭頭開啟「編輯色彩」對話方塊。

<table><tbody><tr><td><b>標記卡片：</b></td><td><b>圖例：</b></td></tr><tr><td><img src="https://help.tableau.com/current/online/zh-tw/Img/editquantiativecolors_markscard.png" alt="標記卡上醒目提示的「編輯色彩」按鈕，以及按一下該按鈕時開啟的「編輯色彩」對話方塊。"></td><td><img src="https://help.tableau.com/current/online/zh-tw/Img/editquantiativecolors_legend.png" alt="「編輯色彩」對話方塊，其中包含自訂利潤圖表中色彩的選項，並且圖表圖例的快照顯示開啟對話方塊的向下箭頭功能表。"></td></tr></tbody></table>

您還可以透過輸入十六進位值為起始和結束色彩設定自訂色彩。

![「編輯色彩」對話方塊，其中包含自訂利潤圖表中色彩的選項。](/tableau/current/zh-tw/online/zh-tw/Img/editquantiativecolors_hex.png)

#### 在分離的圖例上編輯色彩

當您為檢視中的度量建立單獨的色彩圖例時，您不再僅限於從 Tableau Desktop 中發佈檢視後只能使用預設調色盤或指派給每個色彩圖例的調色盤。

在 Web 製作模式下，您可以為每個圖例選取不同的調色盤。按一下圖例上的下拉箭頭以開啟「編輯色彩」對話方塊，然後選取調色盤。您還可以使用十六進位值設定自訂的開始和結束色彩。

![圖例內容功能表展開，以顯示編輯圖例色彩調色盤的選項。](/tableau/current/zh-tw/online/zh-tw/Img/LPM_separatecolor.png)

#### 自訂使用者與您的地圖交互的方式

在 Web 製作模式下，您現在可以使用「地圖選項」對話方塊，透過以下方式來自訂受眾與地圖檢視的對話模式：

- 顯示地圖示度
- 隱藏地圖搜尋
- 隱藏檢視工具列
- 關閉平移和縮放

有關詳情，請參閱[自訂使用者與地圖的對話模式](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#maps_customize_interaction.htm)。

#### 在 Web 上設定數位格式

現在，您可以在 Tableau Server 和 Tableau Cloud 上指定檢視中度量的基本數位格式。有關詳情，請參閱「在 Tableau Server 或 Tableau Cloud 上設定數位和 Null 值的格式」。

![下拉式功能表，其中包含將數字格式設定為自動、標準數字、自訂數字、標準貨幣、自訂貨幣、百分比、科學或自訂的選項。](/tableau/current/zh-tw/online/zh-tw/Img/format_numbers_web2.png)

#### 建立故事

在 Web 製作模式下，您現在可以建立故事以講述資料，提供上下文，示範決策與結果的關係，或者只是建立一個極具吸引力的案例。有關詳情，請參閱[建立故事](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#story_create.htm)。

![Tableau Cloud 上的故事。](/tableau/current/zh-tw/online/zh-tw/Img/story_web.png)

#### 建立和編輯資料桶

在 Tableau Server 和 Tableau Cloud 中依據連續度量建立資料桶並編輯它們，這類似於您在 Tableau Desktop 中的操作方法。有關詳情，請參閱[依據連續度量建立資料桶](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#calculations_bins.htm)。

#### 在檢視中將欄位拖到「顯示」

選取感興趣的維度和度量並將其拖到檢視區域。「顯示」檢視會自動建立。然後，您可以按一下其他「顯示」選項來嘗試不同的檢視類型。

![將欄位拖曳到檢視上，以查看「顯示」方塊。](/tableau/current/zh-tw/online/zh-tw/Img/showme_drag_web.gif)

#### 在檢視中向上和向下切入連續的層次結構

在具有連續層次結構的檢視中，將滑鼠暫留在連續軸上的標題附近以顯示 + 和 - 控制項。按一下以向下或向上鑽取。

![在 Web 上向上切入和向下切入。](/tableau/current/zh-tw/online/zh-tw/Img/drillupdown_web1.gif)

## 2017 年 3 月的新增功能

### Google 驗證

Google 驗證使您能方便地將您的 Google ID 和密碼用於 Tableau Cloud，從而可減少存取 Tableau Cloud 時出現的登入提示的數量。網站管理員可以集中管理這些認證，因此您不再需要重設多個密碼。有關 Google 驗證的詳情，請參閱[驗證](https://help.tableau.com/current/online/zh-tw/security_auth.htm)。

### 自訂訂閱排程

訂閱排程過去常常被限制為一組標準選項，但現在您可以收到有關最適合您的排程的電子郵件。若要瞭解詳情，請參閱[訂閱檢視](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#subscribe_user.htm)。

![資料訂閱表單，提供多種訂閱頻率選項。](/tableau/current/zh-tw/online/zh-tw/Img/self_subscribe_whatsnew.png)

## 2017 年 2 月的新增功能

Tableau Cloud 伺服器已升級到版本 10.5。

[Tableau Server 新增功能](https://help.tableau.com/current/server/zh-tw/whatsnew_server.htm)中的以下各項也適用於 Tableau Cloud。

- 支援協助工具合規性
    
    此項中提到的功能適用於想要建立發佈到 Tableau Cloud 或 Tableau Server 的可存取檢視的 Tableau Desktop 作者。
- Web 製作增強功能

2016 年的新增功能

## 2016 年 11 月的新增功能

Tableau Cloud 伺服器已升級到版本 10.5。

### Web 製作增強功能

- 在檢視中顯示或隱藏標題。
- 檢視儀表板的唯讀裝置版面配置。

### 全螢幕檢視

若要擴展檢視，請按一下工具列最右側的「全螢幕」。若要將檢視恢復為以前的大小，請按 Esc。

![擴充視窗以填滿螢幕的選項。](/tableau/current/zh-tw/online/zh-tw/Img/full_screen.png)

### 傳送高優先順序通知的訂閱

如果您已將檢視設定為僅當存在高優先順序資訊時才包含資料，請選取新的訂閱選項「檢視為空的情況下不傳送」。有關詳情，請參閱[訂閱檢視](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#subscribe_user.htm)和[管理訂閱設定](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#useracct.htm)。

### 用於下載 tabcmd 的新位置

tabcmd 安裝程式現在可從 Tableau 網站上的 [Tableau Server Releases](https://www.tableau.com/zh-tw/support/releases/server) 頁面中獲得。在此位置中，您始終可找到 tabcmd 的最新版本。

tabcmd 下載位於發行說明上的版本號下方。

Tableau Cloud 說明中的連結也已變更。如果將此連結加入書簽，您可以在[安裝 tabcmd](https://help.tableau.com/current/online/zh-tw/tabcmd.htm#tabcmd-install) 時對其進行更新。
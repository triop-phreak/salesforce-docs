---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f7974f0fe385256182e3867b67b640ace1e9db70cf44a8bc93c911ff94f86c1
title: 為站台開啟 Tableau 中的 AI
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/setup_tabAI_site_setting.md
canonical_url: https://help.tableau.com/current/online/zh-tw/setup_tabAI_site_setting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 340e43aac08fb330c80e45601c358db4ce41474d579cebc89fb4b0886c8d2ce7
description: Turn on AI in Tableau for your Tableau Cloud site.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 在 Tableau Cloud 站台中開啟 AI

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名為 Data 360。在此過渡期間，您可能會在我們的應用程式和文件中看到對 Data Cloud 的引用。雖然名稱已變更，但功能和內容保持不變。

Tableau AI 為整套 Tableau 平台帶來可靠的生成式 AI 功能。Tableau 中的 AI 可以透過提供建議的步驟來幫助您在 Tableau Prep 流程中清理資料、為 Tableau Prep 流程或建立視覺效果時建立計算、推薦富有見解的問題來探索資料、總結關鍵指標、直接從資料集建立引人注目的視覺效果來增強資料分析，並協助您在儀表板中探索並收集見解。

Tableau 中的 AI 由生成式 AI 提供支援，並繼承 [Einstein 信任層](https://help.tableau.com/current/tableau/zh-tw/tableau_gai_einstein_trust_layer.htm)與安全性控制項。要深入瞭解 Tableau 中的 AI，請參閱 [Tableau 中的 AI](https://help.tableau.com/current/tableau/zh-tw/about_tableau_gai.htm)。有關 Einstein 生成式 AI 的一般資訊，請參閱 Salesforce 說明中的[關於 Einstein 生成式 AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5)。

本主題包含四種不同情境的程序，並引導您完成在每種情境中設定 AI 以便在 Tableau Cloud 中使用所需的步驟。要執行的步驟取決於您要執行的操作：

- **免費嘗試 AI**：若您是現有 Tableau Cloud 客戶，但沒有 Tableau+，您可以開始為期 60 天的精選 Tableau Agent 功能試用。有關詳細資訊，請參閱 [在現有站台上試用 Tableau Agent](#Try-AI-Discover)。
- **試用客戶：**如果是試用 Tableau 中的 AI，請移至本主題後面的說明： [透過 Tableau Cloud 新站台試用開啟 Tableau 中的 AI](#GenAI_trial)。
- **Tableau Pulse 客戶：**Tableau Cloud 管理員可以在 Tableau Pulse 中為 Ask Q&A 啟用見解摘要和更好的語意配對。有關詳情，請參閱[適用於 Tableau Pulse 的 Tableau 中的 AI](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm#tableau-ai-in-tableau-pulse)。
- **Tableau Cloud+ 與 Tableau+ 客戶：**Tableau Cloud+ 與 Tableau+ 方案客戶，可設定 Pulse 中的 Tableau Agent，以及其他生成式 AI 與 Tableau Agent 相關功能。這些功能需要在 Salesforce 中完成額外的設定步驟，詳情請參閱 [為 AI 設定 Tableau Cloud 站台](#GenAI_config_SF_Tab)。

**在其他應用程式中存取 Tableau Agent**

- **Tableau Desktop** （版本 2025.1 及更高版本）：使用 Tableau Cloud+ 或已啟用 AI 的 Tableau+ 登入 Tableau Cloud 站台的使用者將能夠存取 Tableau Agent 並在儀表板中設定 Tableau Agent 的設定（版本 2026.2.4 及更高版本）。有關詳情，請參閱 Tableau Desktop 和 Web 製作說明中的 [使用 Tableau Agent 組建檢視並探索資料](https://help.tableau.com/current/pro/desktop/zh-tw/desktop_einstein.htm)。
- **Tableau Prep**（2025.2 版與更新版本）：登入已啟用 AI、具備 Tableau Cloud+ 或 Tableau+ 授權之 Tableau Cloud 站台的使用者，可在 Tableau Prep Builder 以及 Tableau Cloud 的 Tableau Prep 網頁編輯環境中使用 Tableau Agent，協助清理與轉換資料。有關此功能的更多詳細資訊，請參閱 Tableau Prep 說明中的[使用 Tableau Agent 建置 Tableau Prep 流程](https://help.tableau.com/current/prep/zh-tw/prep_einstein.htm)。
- **Tableau Server** （版本 2025.3 及更高版本）：在連線到已啟用 AI 的 Tableau Server 時使用 Tableau Agent。有關將 Tableau Agent 與 Tableau Server 結合使用的詳情，請參閱[「在 Tableau Server 站台中啟用 AI」](https://help.tableau.com/current/server/zh-tw/sites_gai_server.htm)。

## 在 Tableau Cloud 中啟用 AI 的先決條件

**附註**：Tableau 中的 AI 不適用於 Government Cloud 使用者。

Tableau Cloud 客戶有一些在其站台中設定生成式 AI 的選項。必要步驟取決於可以存取和想要使用的功能。

- Tableau Pulse 的功能（例如見解摘要和針對 Ask Q&A 的更好的語義配對）需要在 Tableau Cloud 站台設定中啟用，但不需要登入 Salesforce 組織。
- 必須於 Tableau Cloud 站台設定中開啟 Pulse 中的 Tableau Agent，同時需要建立與 Salesforce 組織的連線。有關更多資訊，請參閱[為 AI 設定 Tableau Cloud 站台](#GenAI_config_SF_Tab)和 [適用於 Tableau Pulse 的 Tableau 中的 AI](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm#tableau-ai)。
- 要將生成式 AI 與 Tableau Cloud Web 製作、Tableau Prep 和 Tableau Catalog 等其他功能一起使用，則必須擁有 Tableau Cloud+ 或 Tableau+，並且需要在 Tableau 和 Salesforce 中進行設定。有關說明請參閱[為 AI 設定 Tableau Cloud 站台](#GenAI_config_SF_Tab)。要為這些功能開啟 Tableau 中的 AI，需要以下內容：
    
    - 配備 Tableau Cloud+ 或 Tableau+ 的 Tableau Cloud 站台。有關詳情，請參閱[關於 Tableau Cloud+ 版本](https://help.tableau.com/current/online/zh-tw/to_tab_cloud_plus_features.htm)或[關於 Tableau+](https://help.tableau.com/current/online/zh-tw/to_tab_plus_features.htm)
    - 已設定 Einstein 生成式 AI 的 Salesforce 組織。購買 Tableau Cloud+ 或 Tableau+ 方案時，若尚未持有 Salesforce 組織，系統將自動為您佈建一個；不過您仍需針對 Einstein 生成式 AI 完成相關組態設定。以下說明將引導您完成此操作。
    - Data Cloud 執行個體。購買 Tableau Cloud+ 或 Tableau+ 時，我們會為您提供 Data Cloud 執行個體（如果您還沒有）。
    - Tableau 和 Salesforce 的適當權限與認證。註解如下。
    
    如需完整說明，請移至[為 AI 設定 Tableau Cloud 站台](#GenAI_config_SF_Tab)，如下。

### Tableau 和 Salesforce 的適當權限與認證

要將 Salesforce 組織連線到 Tableau 站台，需要具有下列角色與權限的使用者認證：

- **Tableau**：_Tableau Cloud 站台管理員（Explorer 或 Creator）_角色。有關站台角色和權限的詳情，請參閱[設定使用者的站台角色](https://help.tableau.com/current/online/zh-tw/users_site_roles.htm)。
- **Salesforce**：_自訂應用程式設定檔_權限。有關此權限的詳情，請參閱 Salesforce 說明中的[具有「自訂應用程式」設定檔權限的使用者功能](https://help.salesforce.com/s/articleView?id=000386451&type=1)。
    
    若在嘗試連線到 Salesforce 組織時收到錯誤「API\_CURRENTLY\_DISABLED：此使用者的 API 已停用」，請檢查系統 > 系統權限下的使用者設定檔，並確保已選取 API 已啟用核取方塊。

**附註**：為 Tableau Cloud+ 或 Tableau+ 客戶設定 Salesforce 組織時，建立的管理員使用者應已指派自訂應用程式權限。有關此權限的詳情，請參閱 Salesforce 說明中的[自訂權限](https://help.salesforce.com/s/articleView?id=sf.custom_perms_overview.htm&type=5)和[授予自訂設定權限](https://help.salesforce.com/s/articleView?id=sf.cs_grant_permission.htm&type=5)。

## 為 AI 設定 Tableau Cloud 站台

要充分利用 Tableau 中的生成式 AI，必須在 Salesforce 和 Tableau Cloud 站台中變更設定。這是一個多步驟的過程，以下步驟描述如何執行此操作。Tableau 客戶可以使用這些選項。

簡而言之，設定包括兩個主要部分，在 Salesforce 中設定 Einstein 生成式 AI，然後在您的 Tableau Cloud 站台中進行設定。

**附註**：若有包含 Tableau+ 的現有 Salesforce 執行個體，則需要與 Salesforce 管理員合作，以確保 Salesforce 組織設定正確。在 Salesforce 管理員完成 Salesforce 組織的設定後，他們可以為具有所需權限的 Salesforce 使用者提供一組認證 Tableau 管理員。然後，Tableau 管理員可以使用這些認證為 Tableau 和該 Salesforce 組織中的 AI 啟用連線。

以下是這些步驟的概述，之後是詳細說明：

- 在 Salesforce 中設定 Einstein 生成式 AI：
    
    [步驟 1：啟用 Salesforce 組織](#GenAI_activate_SForg)。
    
    [步驟 2：設定 Data Cloud 結構使用者](#setup_dc_permissions)。
    
    [步驟 3：開啟 Data Cloud](#GenAI_enable_DC)。
    
    [步驟 4：設定 Salesforce 組織](#configure_SF_org)。

- [設定 Tableau 中的 AI](#GenAI_config_Tab)

### 在 Salesforce 中設定 Einstein 生成式 AI：

若要為您的 Salesforce 組織設定 Einstein 生成式 AI，請完成以下步驟。

#### 步驟 1：啟用 Salesforce 組織

購買完成後，Salesforce 將透過電子郵件傳送邀請，以啟用新的 Salesforce 組織。啟用會佈建 Salesforce 組織，並完成建立 Salesforce 組織使用者。

**附註**：若您提供了現有的 Salesforce 組織，請與 Salesforce 管理員合作開啟 Data Cloud 和 Einstein 生成式 AI。如果將您的組織設定為 Data Cloud One Companion，則需要在其連線的首組織中執行設定生成式 AI 步驟。詳情請參閱 Salesforce 說明中的 [Data Cloud One](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one.htm&type=5) 內容。

#### 步驟 2：設定 Data Cloud 結構使用者

若要開啟 Data Cloud，需要具有 Data Cloud 結構權限集。若在設定功能表中沒有看到「Data Cloud 設定」，請完成本部分的步驟。否則，請繼續執行下一部分，以開啟 Data Cloud。

有關 Data Cloud 權限集的更多資訊，請參閱 Salesforce 說明中的 [Data 360 標準權限集](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)。

![Salesforce 設定功能表。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_data_cloud_setup2.png)

##### 為使用者新增 Data Cloud 結構權限集

1. 在右上角，選取設定![Salesforce 設定齒輪圖示](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_sf_setup_icon_19x20.png) 圖示。
2. 從下拉式功能表中選取「設定」。
    
    ![Salesforce 設定功能表選項。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_data_cloud_setup3.png)
3. 在「快速尋找」方塊中，輸入「使用者」，然後從結果中選取**「使用者」**。
    
    ![使用者設定功能表](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_sf_setup_users.png)
4. 在「使用者」頁面上，選取應具有 Data Cloud 權限的使用者。按一下「使用者名稱」、「別名」或「使用者名稱」，以開啟並編輯使用者個人資料。
    
    ![Salesforce 中的管理員使用者清單頁面。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_sf_setup_user_list.png)
5. 若要檢視指派給使用者的權限集，請在使用者個人資料頁面上，將滑鼠暫留在「權限集指派」上，然後選取「編輯指派」。若使用者已被指派「Data Cloud 結構」或「Data Cloud 行銷管理員」權限集，則該權限集會顯示在前 5 個權限集中。
    
    ![](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_sf_setup_user_permissions.png)
6. 在「權限集」頁面中，在「可用權限集」中選取「Data Cloud 結構」權限，然後選取「新增」箭頭，以將其新增至「已啟用的權限集」中。然後選取「儲存」。
    
    ![Salesforce 中的權限集頁面。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_sf_setup_add_permissions.png)

現在應該在「設定」功能表中看到「Data Cloud 設定」。

![Salesforce 設定功能表，醒目提示「Data Cloud 設定」功能表選項](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_data_cloud_setup.png)

#### 步驟 3：開啟 Data Cloud

在佈建的 Salesforce 組織中啟用 Data Cloud。使用者必須擁有指派的 Data Cloud 結構權限集才能啟用 Data Cloud。有關在 Salesforce 中設定 Data Cloud 的更多資訊，請參閱 Salesforce 說明中的[設定和開啟 Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5)。

1. 在 Salesforce 中登入您的 Salesforce 組織。
2. 在右上角，選取設定![Salesforce 設定齒輪圖示](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_sf_setup_icon.png) 圖示。
3. 從下拉式功能表中選取 Data Cloud 設定。若您沒有看到此選項，則您的使用者可能沒有設定 Data Cloud 權限。若是這種情況，請遵循[步驟 2：設定 Data Cloud 結構使用者](#setup_dc_permissions)中的步驟。
    
    ![Salesforce 設定功能表，醒目提示「Data Cloud 設定」功能表選項](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_data_cloud_setup.png)
4. 在「Data Cloud 設定」頁面的左下角，選取「開始」，以開始佈建組織的 Data Cloud。這可能需要幾分鐘的時間。
    
    ![Salesforce 組織中的 Data Cloud 設定頁面。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_sf_setup_datacloud.png)

該流程會自動執行。完成後，您的頁面將類似於以下頁面。

![初始設定完成後，會出現「歡迎使用 Data Cloud」畫面。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_sf_setup_datacloud2.png)

#### 步驟 4：設定 Salesforce 組織

設定您的 Salesforce 組織，以開啟 Einstein 生成式 AI。必須先完成 Data Cloud 設定，然後才能開啟 Einstein 信任層、設定資料遮罩並開啟 Einstein 生成式 AI 資料收集和儲存。

您需要執行以下動作：

- 開啟 Einstein 生成式 AI，以同步 Einstein 和 Data Cloud，並使用生成式 AI 功能。
- 設定 Einstein 信任，並為個人識別資訊 (PII) 設定資料遮罩。
- （可選）開啟 Einstein 資料收集和儲存，將 Einstein 生成式 AI 稽核和意見反應資料儲存在 Data Cloud 中。

有關更多資訊，請參閱 Salesforce 說明中的[設定 Einstein 生成式 AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5)。

##### 開啟 Einstein

1. 在 Salesforce 組織中，若您尚未進入「設定」頁面，請選取頁面右上角的設定![Salesforce 設定齒輪圖示](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_sf_setup_icon.png) 圖示。接著從下拉式功能表中選取「設定」。
2. 在「設定快速尋找」方塊中，輸入 「Einstein 設定」，然後從結果中選取「Einstein 設定」。
    
    ![](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_sf_setup_einstein.png)
3. 啟用「開啟 Einstein」。

![Einstein 設定對話方塊，其中包含啟用 Einstein 生成式 AI、信任和稽核的選項](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_sf_einstein_setup.png)

##### 設定 Einstein 信任層

Einstein 信任層會在將提示傳送到大型語言模型 (LLM) 之前，識別並遮罩其中的敏感資訊。Einstein 信任層使用資料遮罩來保護敏感資料（例如個人識別資訊 (PII)），防止其公開給外部 LLM。完成此步驟以建立對生成式 AI 的信任，並個人化整合到終端使用者體驗中的資料隱私權控制項。

**附註**：必須先完成 Data Cloud 設定，然後才能開啟 Einstein 信任層並設定資料遮罩。

1. 在 Einstein 設定頁面中，在「設定 Einstein 信任層設定」區段，選取 「移至 Einstein 信任層」。
2. 在 Einstein 信任層頁面中，開啟大型語言模型資料遮罩，並為您的組織設定 PII 遮罩選項。
    
    ![Einstin 信任層和 PII 遮罩設定頁面。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_sf_setup_trust_pii.png)
    
    ![](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_sf_setup_trust_pii_2.png "Einstin 信任層 PII 遮罩設定。")

##### 開啟 Einstein 生成式 AI 資料收集和儲存

追蹤 Salesforce 組織中生成式 AI 的使用情況，並確保 AI 使用符合您的安全性、隱私權、監管和 AI 控管政策。此功能可能會消耗 Data Cloud 點數。有關詳情，請參閱 [Tableau 中的 AI 使用情況](https://help.tableau.com/current/tableau/zh-tw/tableau_gai_usage.htm)。

**附註**：必須先完成 Data Cloud 設定，然後才能開啟 Einstein 生成式 AI 資料收集和儲存。

1. 在「設定快速尋找」方塊中，輸入「Einstein 稽核」，然後從結果中選取「Einstein 稽核、分析和監視設定」。
    
    ![Salesforce 組織設定快速尋找方塊，正在搜尋 Einstein 意見反應頁面。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_sf_setup_feedback.png)
2. 在「Einstein 稽核、分析和監視設定」頁面中，啟用「稽核和意見反應」。Einstein 生成式 AI 稽核資料可能需要幾個小時才能在 Data Cloud 中可用。
    
    ![Salesforce 組織中的 Einstein 意見反應頁面。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_sf_setup_feedback2.png)

### 設定 Tableau 中的 AI

請依照下列步驟為 Tableau Cloud 中的具體功能啟用生成式 AI 功能。對於一些功能，可以選擇為單一使用者群組或站台上的所有使用者開啟該設定。有關詳情，請參閱[為群組中的使用者開啟 Tableau 中的 AI](#AI_user_groups)。

**附註：**此功能使用基於 Einstein 信任層的生成式 AI。您的資料可透過無縫整合到使用者體驗中的資料和隱私權控制項保持安全。有關詳情，請參閱[Einstein 信任層](https://help.tableau.com/current/tableau/zh-tw/tableau_gai_einstein_trust_layer.htm)。

1. 以網站管理員身分登入到 Tableau Cloud。
2. 在想要開啟生成式 AI 功能的站台上，選取「設定」。
3. （可選）在 「依功能劃分的 AI 設定」區段中，選取「動作」![動作功能表。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_site_setting_actions_menu_24x13.png)功能表，然後選取 Tableau Pulse 旁邊的「開啟」：總結關鍵指標見解與 Tableau Pulse：使用任何語言提問時，都能獲得更好的見解語義匹配。這些功能不需要 Salesforce 組織。
4. 登入您的 Salesforce 組織。
    
    - 選取「連線至Salesforce」。
    - 在登入|Salesforce 頁面上，輸入 Salesforce 組織的 Salesforce 使用者認證。
        
        - 使用者識別碼必須被指派自訂應用程式設定檔權限。有關詳情，請參閱 Salesforce 說明中的[具有「自訂應用程式」設定檔權限的使用者功能](https://help.salesforce.com/s/articleView?id=000386451&type=1)。
        - Salesforce 組織必須開啟 Einstein 生成式 AI。
        
        ![Salesforce 登入頁面，包含使用者名稱和密碼欄位以及藍色登入按鈕。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_site_login_sf.png)
    - 在「允許存取」頁面，選取「允許」。
    - 成功連線到 Salesforce 組織後，還可以根據需要編輯、測試或刪除連線。
        
        ![Tableau 中的 AI 站台設定顯示「連線」區段。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_site_setting_agent_cloud_connect.png)
5. 對於要開啟的每個 Tableau 中的 AI 功能，選取動作 ![動作功能表](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_site_setting_actions_menu.png) 功能表，然後選取開啟。從以下功能中選取：
    
    - Pulse 中的 Tableau Agent：透過對話式分析，發掘更深層的見解：讓使用者能夠使用 Pulse 中的 Tableau Agent 探索指標群組。Pulse 中的 Tableau Agent 運用統計演算法分析分組指標，並找出具相關性、值得關注與深入探究的見解。有關此功能的更多資訊，請參閱[開啟 Pulse 中對 Tableau Agent](https://help.tableau.com/current/online/zh-tw/%3Chttps://help.tableau.com/current/online/zh-tw/pulse_set_up.htm#turn-on-enhanced-qa- Discover-in-tableau>)。
        
        **附註：**增強型問答（探索）已重新命名為 Pulse 中的 Tableau Agent。功能保持不變。只有名稱已變更。
    - 製作中的 Tableau Agent：透過對話式使用者介面協助建立視覺化圖表或完成各項作業：（2025.1 版以上）使用者可在 Tableau Cloud 網頁編輯環境與 Tableau Desktop 中，藉由 Tableau Agent 協助建立視覺化圖表，並建立及理解運算式。有關 Tableau Agent 的更多資訊，請參閱[使用 Tableau Agent 探索資料](https://help.tableau.com/current/online/zh-tw/web_author_einstein.htm)。
    - 儀表板中的 Tableau Agent：提供儀表板摘要和見解，並讓使用者使用自然語言提出有關其資料的問題：讓儀表板取用者能夠快速取得有關其儀表板的概觀或見解，並查詢基礎資料來源，以提出有關其資料的問題。儀表板作者可以控制對這些功能的存取，以及設定要包含的工作表和見解。有關更多資訊，請參閱[儀表板中的 Tableau Agent](https://help.tableau.com/current/pro/desktop/zh-tw/dashboard_narratives_overview.htm)。
        
        **附註**：儀表板中的 Tableau Agent 要求使用者在要使用 Tableau Agent 的所有工作簿上具有 AI 存取和完整資料查詢權限功能。「完整資料查詢」權限可確保代理程式能夠存取運作所需的基礎資料。作為管理員，您也可以設定選項，讓使用者直接在 Tableau Agent 中請求存取權限。有關詳細資訊，請參閱[讓使用者請求存取儀表板中的 Tableau Agent 的權限](#request_permissions)和[權限](https://help.tableau.com/current/online/zh-tw/permissions.htm#DashboardAgent)。
    - Tableau Prep 中的 Tableau Agent：提供清理與轉換資料的建議步驟：讓使用者能夠清理其資料、建立計算欄位以及藉助 Tableau Agent 建立流程。此功能在 Tableau Cloud 中的 Tableau Prep Web 製作和 Tableau Prep Builder（版本 2025.2 及更高版本）中可用。有關 Tableau Prep 中 Tableau Agent 的更多資訊，請參閱[使用 Tableau Agent 建置 Tableau Prep 流程](https://help.tableau.com/current/prep/zh-tw/prep_einstein.htm)。
    - Tableau Catalog 中的 Tableau Agent：草擬資產描述：可讓使用者自動產生資料來源、工作簿和資料表的描述。有關 Tableau Catalog 中的生成式 AI 詳情，請參閱[管理 Web 內容](https://help.tableau.com/current/pro/desktop/zh-tw/qs_content_page.htm)。
    - Tableau Knowledge：管理並最佳化商業知識，以提升 AI Agent 的準確性：利用 Tableau Knowledge 建立關聯知識圖譜，將可信任的 Tableau Cloud 內容（工作簿、資料來源、試算表）與組織背景及商業喜好設定結合。有關詳情，請參閱「關於 Tableau Knowledge」。
        
        ![在 Tableau 站台設定區段顯示可用的 AI 功能清單。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_site_setting_agent_264.1.png)

#### 為群組中的使用者開啟 Tableau 中的 AI

可以為單一使用者群組或站台上的所有使用者開啟 Tableau 中的 AI 功能。目前，此選項適用於 Pulse 中的 Tableau Agent（已選取功能）、製作中的 Tableau Agent，以及 Tableau Prep 功能中的 Tableau Agent。若要了解如何為 Tableau 中的這些 AI 功能建立使用者群組，請參閱[「建立群組並在其中新增使用者」](https://help.tableau.com/current/online/zh-tw/to_add_users_groups.htm)。

1. 在「Tableau 中的 AI」下，為要設定群組存取權限的功能選取動作功能表![動作功能表。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_site_setting_actions_menu_24x13.png)。
2. 如果未開啟該功能，請選取「開啟」。
3. 再次選取動作![動作功能表。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_site_setting_actions_menu_24x13.png) 功能表，然後選取選取使用者群組。
    
    ![選取使用者群組動作功能表。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_site_setting_actions_group_menu.png)
4. 在選取使用者群組對話方塊中，選取單個使用者組，然後按兩下套用。只有此使用者組中的使用者才能存取選取功能區域 Tableau Agent。所有其他使用者或許能夠按一下 Tableau Agent 圖示，但會收到權限錯誤。
    
    ![選取使用者群組對話方塊。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_site_setting_select_user_groups.png)
5. 按一下頁面頂端的儲存可儲存站台設定。

#### 讓使用者請求存取儀表板中的 Tableau Agent 的權限

若要使用儀表板中的 Tableau Agent，必須在工作簿上同時授與使用者 AI 存取和完整資料查詢權限。您可以允許開啟 Tableau Agent、但沒有這些權限的使用者直接從儀表板檢視請求這些權限。啟用後，使用者在儀表板中開啟 Tableau Agent 時，會看到請求存取權限選項。存取權限請求電子郵件會傳送給內容擁有者或專案擁有者，擁有者隨後可授與使用者必要的權限。

1. 以站台管理員身分登入您的 Tableau Cloud 站台。
2. 在瀏覽窗格中，按一下設定。
3. 在一般索引標籤中，捲動到請求存取 AI 功能區段。
4. 選取讓使用者請求 AI 存取和完整資料查詢權限核取方塊。
    
    ![啟用「請求存取 AI 功能」選項的站台設定對話方塊。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_dashboard_site_settings_request_access.png)
5. 在「設定」頁面的頂端或底端，按一下儲存。

## 透過 Tableau Cloud 新站台試用開啟 Tableau 中的 AI

您可以註冊 Tableau Cloud 免費試用版，在新 Tableau 站台上測試 Tableau 中的 AI。要開始試用，請[填寫註冊表](https://www.tableau.com/zh-tw/products/trial)，或聯絡您的客戶主管。註冊後即可瀏覽新的 Tableau Cloud 站台。

作為試用使用者，系統會為您完成大部分設定。雖然可以免費申請試用版，但每小時可以申請的數量會有限制。

Tableau Cloud 新站台試用版包括以下 Tableau 中的 AI 功能。

- Pulse 中的 Tableau Agent。在提問時使用 Tableau Pulse 見解摘要與語意比對功能，無需搭配 Tableau+，因此不用透過試用站台即可開啟這些功能。
- 網頁編輯、2025.1 版起之 Tableau Desktop，以及 2025.2 版起之 Tableau Prep Builder，皆內建 Tableau Agent 功能。
- 儀表板中的 Tableau Agent。

使用試用體驗時，無法使用以下功能與選項：

- Tableau Catalog 中 Tableau Agent
- Tableau Knowledge
- 自訂資料遮罩
- Data Cloud 中的稽核記錄

> [!TIP]
> 
> **提示：**無法在現有站台中新增 Tableau Agent 試用版。但可在現有站台環境試用 Pulse 中的 Tableau Agent。如需詳細資訊，請參閱[在現有站台上試用 Tableau Agent](#Try-AI-Discover)。

要開始在 Tableau 中使用 AI，需完成下列步驟：

1. 以站台管理員身分登入 Tableau Cloud 站台。
2. 選取 \[設定\] 。
3. 在 Tableau 中的 AI 區段、按功能列出的 AI 設定，選取動作![動作功能表](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_site_setting_actions_menu.png) 功能表，然後選取開啟。
    
    **附註**：對於一些功能，可以選擇為單一使用者群組或站台上的所有使用者開啟該設定。有關詳情，請參閱[為群組中的使用者開啟 Tableau 中的 AI](#AI_user_groups)。
    
    ![Tableau AI 站台設定頁面，可供您為試用站台開啟各項 AI 功能。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_admin_trials_264.1.png)
4. 從以下功能中選取：
    
    - Tableau Pulse 見解摘要：彙總使用者追蹤指標的關鍵見解：讓使用者能夠查看個人化的見解摘要，並快速概觀各項指標的重要變更。有關 Tableau Pulse 中生成式 AI 的詳情，請參閱[適用於 Tableau Pulse 的 Tableau 中的 AI](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm#tableau-ai-in-tableau-pulse)。
    - Tableau Pulse 語意配對：為「詢問問答」功能提供更精準的見解配對，支援多種語言：讓使用者在使用「詢問問答」探索單一指標時，無論使用何種語言，都能取得最佳的語意結果。有關此功能詳情，請參閱[在 Tableau 中為「問答」啟用更好的語意配對](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm#turn-on-better-semantic-matches-for-ask-qa-in-tableau)。
    - Pulse 中的 Tableau Agent：透過對話式分析，發掘更深層的見解：讓使用者能夠利用 Pulse 中的 Tableau Agent 來探索各類指標，並挖掘出有關聯性、有趣且值得深入研究的見解。有關此功能的更多資訊，請參閱[開啟 Pulse 中對 Tableau Agent](https://help.tableau.com/current/online/zh-tw/%3Chttps://help.tableau.com/current/online/zh-tw/pulse_set_up.htm#turn-on-enhanced-qa- Discover-in-tableau>)。
    - 製作中的 Tableau Agent：使用交談式 UI 建立視覺效果或完成工作：讓使用者能夠在 Tableau Agent 的協助下建立視覺效果，並建立和理解計算。有關 Tableau Cloud Web 製作中 Tableau Agent 的詳細資訊，請參閱[使用 Tableau Agent 探索您的資料](https://help.tableau.com/current/online/zh-tw/web_author_einstein.htm)。
    - 儀表板中的 Tableau Agent：提供儀表板摘要和見解，並讓使用者使用自然語言提出有關其資料的問題：讓儀表板取用者能夠快速取得有關其儀表板的概觀或見解，並查詢基礎資料來源，以提出有關其資料的問題。儀表板作者可以控制對這些功能的存取，以及設定要包含的工作表和見解。有關更多資訊，請參閱[儀表板中的 Tableau Agent](https://help.tableau.com/current/pro/desktop/zh-tw/dashboard_narratives_overview.htm)。您必須首先選擇加入才能開啟此功能。
        
        **附註**：儀表板中的 Tableau Agent 要求使用者在要使用 Tableau Agent 的所有工作簿上具有 AI 存取和完整資料查詢權限功能。「完整資料查詢」權限可確保代理程式能夠存取運作所需的基礎資料。有關詳情，請參閱[權限](https://help.tableau.com/current/online/zh-tw/permissions.htm#DashboardAgent)。
    - Tableau Prep 中的 Tableau Agent：建議清理和轉換資料的步驟：讓使用者能夠使用 Tableau Agent 協助其清理資料、建立計算欄位以及建立流程。此功能在 Tableau Cloud 中的 Tableau Prep Web 製作和 Tableau Prep Builder（版本 2025.2 及更高版本）中可用。有關 Tableau Prep 中 Tableau Agent 的更多資訊，請參閱[使用 Tableau Agent 建置 Tableau Prep 流程](https://help.tableau.com/current/prep/zh-tw/prep_einstein.htm)。
5. 巡覽至 Tableau 工作簿、儀表板或 Tableau Prep 流程，並選取 Tableau Agent ![Tableu Agent 圖示。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_desktop_agent_icon.png) 圖示以開啟 Tableau 代理窗格並鍵入要求。在 Tableau Prep Builder 中，使用者必須登入已開啟 Tableau 中的 AI 的雲端站台才能看到該圖示。

**重要資訊**：要在試用期結束後在生產網站中使用 Tableau 中的 AI，則需要購買 Tableau Cloud 或 Tableau+，連線到設定了 Einstein 生成式 AI 的 Salesforce 組織，並完成本文中所述的設定步驟。

## 在現有站台上試用 Tableau Agent

透過「試用 AI」站台設定，您可在現有的 Tableau 站台試用 Pulse 中的 Tableau Agent。此免費試用期為 60 天，僅限於 Pulse 中的 Tableau Agent。要瞭解更多資訊，請參閱[試用 Pulse 中的 Tableau Agent](https://help.tableau.com/current/online/zh-tw/tableau_gai_trial.htm)。Pulse 中的 Tableau Agent 以前稱為增強型問答（探索）。

> [!TIP]
> 
> **提示：**既有 Tableau 站台的 AI 試用功能，無法使用網頁編輯與儀表板內的 Tableau Agent。若要試用其他 Tableau 中的 AI 功能，必須註冊 Tableau Cloud 新站台試用版。有關詳情，請參閱[透過 Tableau Cloud 新站台試用開啟 Tableau 中的 AI](#GenAI_trial)。

若您沒有 Tableau+，但擁有現有 Tableau Cloud 站台，您可以透過「嘗試 AI」站台設定試用 Tableau Agent。

您可以試用下列 Tableau 中的 AI 功能：

- Pulse 中的 Tableau Agent
- Tableau Prep 中的 Tableau Agent（版本 2026.3.1 及更高版本）

此免費試用為期 60 天，僅限於這些 Tableau Agent 功能。Pulse 中的 Tableau Agent 以前稱為增強型問答（探索）。要瞭解更多資訊，請參閱[試用 Pulse 中的 Tableau Agent](https://help.tableau.com/current/online/zh-tw/tableau_gai_trial.htm)。有關 Tableau Prep 中的 Tableau Agent 的詳細資訊，請參閱[免費試用 Prep 中的 Tableau Agent](https://help.tableau.com/current/prep/zh-tw/prep_einstein.htm#try-tableau-agent-in-prep-for-free)。

### 開始試用

**附註**：開始試用 Tableau Pulse 之前，請確保其已在您的站台上完成設定。要瞭解如何開啟 Tableau Pulse，請參閱[為 Tableau Pulse 設定站台](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm)。

試用開始後無法暫停。開始試用會自動為您的站台開啟 Pulse 中的 Tableau Agent 和 Tableau Prep 中的 Tableau Agent。開始試用後，可以關閉個別功能。但試用仍會繼續執行，持續時間為完整的 60 天。

1. 在 Tableau Cloud 瀏覽窗格上，選取設定。
2. 在 Tableau 中的 AI > 嘗試 AI 下，選取開始免費試用。
3. 在設定頁面的頂端，選取儲存。
    
    ![「Tableau 中的 AI」站台設定，用於免費試用 AI。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_admin_try_AI.png "tab_gai_admin")

試用版不需要進一步的設定。Tableau 中的 AI 由 Salesforce 中的 Einstein 生成式 AI 提供支援，但在試用期間無需將 Tableau 站台連線到 Salesforce。試用版會自動連線到共用的 Salesforce 組織。

### 將試用版限於特定使用者

根據預設，Tableau Pulse 和 Tableau Prep 中的 Tableau Agent 可供您站台上的所有使用者使用。若您只希望部分使用者能夠測試 Tableau Prep 中的 Tableau Agent，您可以將存取權限限於特定使用者群組。

1. 在 Tableau Cloud 瀏覽窗格上，選取設定。
2. 在 Tableau 中的 AI > 按功能劃分的 AI 設定下，為功能選取「動作 (...）」功能表。
3. 選取「使用者存取」。
4. 選取要限制存取的使用者群組，然後選取「套用」。
    
    ![選取使用者群組對話方塊。](/tableau/current/zh-tw/online/zh-tw/Img/tab_gai_site_setting_select_user_groups.png)
5. 在設定頁面的頂端，選取**儲存**。
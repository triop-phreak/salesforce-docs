---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f5134701cea54e3a505a71f531a2331f5314b86faa04ddb6c60f9425d23fa7f
title: 檢視點數耗用
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/tableau/tableau_gai_usage_view.md
canonical_url: https://help.tableau.com/current/tableau/zh-tw/tableau_gai_usage_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f491efaed9eed91fb82305b357920a02b838c3903ff7ee438367f918e13cf163
description: How to view Einstein AI credit consumption in Tableau Cloud using Digital Wallet and Data 360.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 檢視點數耗用

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名為 Data 360。在此過渡期間，您可能會在我們的應用程式和文件中看到對 Data Cloud 的引用。雖然名稱已變更，但功能和內容保持不變。

**附註**：從 2025 年 10 月開始，Tableau 中的 AI 不再耗用針對 AI 使用情況的 Einstein 請求點數。其他服務（例如 Data 360 服務）仍可能耗用其他類型的點數。有關更多資訊，請參閱 [Einstein 請求和 Flex 點數費率卡更新常見問題集](https://help.salesforce.com/s/articleView?id=005197697&type=1)。

使用 Tableau 中的生成式 AI 功能時，若使用 Einstein 資料收集和儲存（也稱為稽核線索）功能，則可能會耗用 Data 360 點數。有關此功能的詳情，請參閱 Salesforce 說明中的 [Einstein AI 稽核與回饋資料](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5)。

為幫助您追蹤您的使用情況，可以使用以下選項：

**在 Salesforce Data 360 中**：

- 使用數位錢包檢視已耗用的 Data 360 點數總數以及剩餘請求數。
    
    **附註**：您會在數位錢包中看到 Einstein 請求的餘額。但是，自 2025 年 10 月 6 日起，Tableau 中的 AI 功能將不再使用 Einstein 請求。
- 檢視預先建置的儀表板，以查看使用者數量、請求數量、每週權杖使用情況以及按功能區域劃分的使用者意見反應。

**在 Tableau 中**：

- 連線到 Data 360 並使用數位錢包表中的資料建置視覺效果。有關如何連線到 Tableau 中數位錢包資料表的詳細資訊，請參閱 Salesforce 說明中的[在 Tableau 中查詢數位錢包資料](https://help.salesforce.com/s/articleView?id=sf.wallet_query_tableau_data.htm&type=5)。

## 使用數位錢包檢視額度消耗

數位錢包是 Data 360 中為 Salesforce 組織提供的免費帳戶管理工具。它可提供接近即時的資料與工具，幫助您管理 Einstein 請求使用量。在數位錢包首頁中可以看到消耗的 Einstein 請求數量與剩餘數量摘要。還可以深入瞭解詳細資料，以按類型、日期和時間檢視使用情況明細。有關數位錢包的更多資訊，請參閱 Salesforce 說明中的[關於數位錢包](https://help.salesforce.com/s/articleView?id=sf.wallet_about.htm&type=5)。

![Salesforce Data Cloud 中的數位錢包摘要頁面。](/tableau/current/zh-tw/tableau/zh-tw/Img/tab_gai_sf_digital_wallet_summary.png)

### 權限

要在 Salesforce 組織中存取數位錢包，必須被指派檢視耗用權限。若您的使用者設定檔是系統管理員，則預設啟用此權限，您可以存取數位錢包耗用卡，以檢視額度消耗使用情況。

作為系統管理員，您可以將檢視耗用權限新增至自訂權限集。然後，該權限集可以套用於各種設定檔和個別使用者。有關自訂權限的更多資訊，請參閱 Salesforce 說明中的[自訂權限](https://help.salesforce.com/s/articleView?id=platform.custom_perms_overview.htm&type=5)。

也可以將檢視耗用權限新增至使用者設定檔，以向具有該設定檔類型的所有使用者授與存取權限。有關數位錢包權限的更多資訊，請參閱 Salesforce 說明中的[數位錢包權限](https://help.salesforce.com/s/articleView?id=sf.wallet_permissions.htm&type=5)。

若要為使用者設定檔啟用此權限，請執行下列動作：

1. 在您的 Salesforce 組織中，選取右上角的設定 ![Salesforce 設定齒輪圖示](/tableau/current/zh-tw/tableau/zh-tw/Img/tab_gai_sf_setup_icon_19x20.png) 圖示。
2. 從下拉式功能表中選取「設定」。
    
    ![Salesforce 設定功能表選項。](/tableau/current/zh-tw/tableau/zh-tw/Img/tab_gai_data_cloud_setup3.png)
3. 在「快速尋找」方塊中，輸入「使用者」，然後從結果中選取**「設定檔」**。
    
    ![Salesforce 設定使用者功能表，顯示設定檔選項。](/tableau/current/zh-tw/tableau/zh-tw/Img/tab_gai_sf_setup_user_profile_menu.png)
4. 在「設定檔」頁面上，選取應具有檢視耗用權限的使用者類型的設定檔名稱。按一下設定檔名稱，以開啟並編輯具有該設定檔的所有使用者的權限。
    
    ![Salesforce 使用者設定檔頁面。](/tableau/current/zh-tw/tableau/zh-tw/Img/tab_gai_sf_setup_profiles.png)
5. 在使用者的「設定檔」頁面中，向下捲動到系統區段，然後選取「系統權限」。
    
    ![Salesforce 使用者設定檔設定頁面。](/tableau/current/zh-tw/tableau/zh-tw/Img/tab_gai_sf_setup_sys_permissions.png)
6. 在「系統權限」頁面中，按一下「編輯」。
    
    ![Salesforce 系統權限編輯選項。](/tableau/current/zh-tw/tableau/zh-tw/Img/tab_gai_sf_setup_user_profiles_edit_permissions.png)
7. 向下捲動至權限檢視耗用，並選取「已啟用」核取方塊。然後按一下「儲存」。
    
    ![Salesforce 使用者設定檔頁面，顯示已啟用系統權限「檢視耗用」。](/tableau/current/zh-tw/tableau/zh-tw/Img/tab_gai_sf_set_user_permission_dw.png)

### 檢視數位錢包

可以透過應用程式啟動器中的耗用卡在 Salesforce 組織中瀏覽到數位錢包。有關存取數位錢包的更多資訊，請參閱 Salesforce 說明中的[存取數位錢包](https://help.salesforce.com/s/articleView?id=sf.wallet_access.htm&type=5)。

1. 在您的 Salesforce 組織中，按一下右上角的「應用程式啟動器」。
2. 在搜尋方塊中輸入耗用卡，然後從結果中選取它。
    
    ![Salesforce 應用程式啟動器，在搜尋方塊中顯示耗用卡。](/tableau/current/zh-tw/tableau/zh-tw/Img/tab_gai_sf_view_dw.png)

## 使用預先建置的儀表板監視消耗使用情況

使用 Einstein 生成式 AI 稽核和意見反應儀表板來監視 Tableau 生成式 AI 功能的使用。可以檢視和分析每週請求計數和使用者參與度、使用者意見反應和權杖耗用。

若要存取和使用此儀表板，必須先在 Salesforce 組織中開啟 Einstein 生成式 AI 資料收集和儲存。有關如何在 Salesforce 組織中開啟 Einstein 生成式 AI 資料收集和儲存的更多資訊，請參閱 Salesforce 說明中的[設定您的 Salesforce 組織](https://help.tableau.com/current/online/zh-tw/setup_tabAI_site_setting.htm#configure-your-salesforce-org)和[開啟 Einstein 生成式 AI 資料收集和儲存](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm&type=5)。

**附註**：若在儀表板中沒有看到任何結果，請檢查 Tableau 中的 AI 站台設定，並確保您已登入 Salesforce 組織，並為 Tableau Cloud Web 製作、Tableau Prep 或 Tableau Catalog 開啟 Tableau 中的 AI。請參閱[設定 Tableau 中的 AI](https://help.tableau.com/current/online/zh-tw/setup_tabAI_site_setting.htm#configure-tableau-ai)。結果應在 24 小時內出現。

![Einstein 生成式 AI 稽核和意見反應儀表板。](/tableau/current/zh-tw/tableau/zh-tw/Img/tab_gai_sf_einstein_feedback_dashboard2.png)

若要在 Data 360 中查看稽核和意見反應儀表板，請執行下列動作：

1. 在您的 Salesforce 組織中，按一下應用程式啟動器，然後在搜尋欄位中輸入 Data Cloud。
    
    ![Salesforce 中的應用程式啟動器功能表，顯示應用程式清單。](/tableau/current/zh-tw/tableau/zh-tw/Img/tab_gai_sf_data_cloud.png)
2. 在 Data 360 的右上角，選取下拉式清單，然後從清單中選取儀表板。
    
    ![Salesforce Data Cloud「更多」功能表。](/tableau/current/zh-tw/tableau/zh-tw/Img/tab_gai_sf_data_cloud_more_menu.png)
3. 在儀表板左側窗格的「資料夾」下，按一下「所有資料夾」。
    
    - 在搜尋方塊中，輸入 Einstein。
    - 按一下 Einstein 生成式 AI 稽核和意見反應
        
        ![Salesforce 組織所有儀表板資料夾，顯示 Einstein 生成式 AI 儀表板資料夾。](/tableau/current/zh-tw/tableau/zh-tw/Img/tab_gai_sf_dashboards_all_folders.png)
4. 在 Einstein 生成式 AI 稽核和意見反應資料夾中，按一下 Einstein 生成式 AI 稽核和意見反應資料
    
    ![Einstein 生成式 AI 稽核和意見反應儀表板連結。](/tableau/current/zh-tw/tableau/zh-tw/Img/tab_gai_sf_dashboards_Einstein_AI_dashboard.png)

儀表板會開啟，並新增至您的最近清單。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f50fa97cd505276331934b346b0adc21dad904b282800919d5462f5ca6580d0
title: 在 Tableau Server 上編輯連線
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/connections_modify.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/connections_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7144946e13571ff7e1966760ca6e169ab8a8b89a47f229e758042b8d01890b31
description: Edit published data source connection details like server, port, and credentials on Tableau Server.
---
[跳至主要內容](#main-content)

# 在 Tableau Server 上編輯連線

管理員和資料來源所有者可以管理對發行資料來源如何連線到基礎資料進行描述的資訊。此資訊包括資料庫伺服器名稱或位址、伺服器埠、資料庫使用者名以及是否在連線中嵌入密碼。

**附註：** 是否能編輯連線主要由您的站台角色確定，而不是由您的資料來源權限確定。若要編輯連線，您的站台角色必須是 伺服器管理員、網站管理員 或 創建者。如果您的站臺角色是 創建者，則您還必須是資料來源所有者。

1. 登入到含有要修改的資料來源的網站，在「內容」標籤頁上選取「Explore」\>「資料來源」。
2. 選取您要更新其連線的資料來源的名稱。
    
    顯示篩選條件以搜尋資料來源或縮小資料來源清單的範圍。鍵入到「伺服器名稱」和「資料庫使用者名」欄位中的值將被視為規則運算式。
3. 在「連線」檢視中，選取資料來源的「動作」(…) 功能表，然後選取「編輯連線」。
    
    ![資料來源連線清單，其中下拉式功能表展開，以顯示編輯連線選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/ds_connect3.png)
    
    若要編輯多個資料來源，請選擇要編輯的資料來源，然後依序按一下「動作」功能表與「編輯連線」。
4. 更新連線資訊。
    
    對於「伺服器名稱」，如果您要使用 IP 位址，請確保資料庫或其驅動程式支援該類型的連線。如果不支援，請輸入資料庫伺服器名稱。
    
    另請參閱本主題後文中的 [Google、Salesforce 和 WDC 資料的驗證類型](#google-sfdc-auth)。
    
    ![編輯連線對話方塊，其中包含編輯所選資料連線伺服器名稱、伺服器連接埠、使用者名稱和密碼的選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/ds_connect4.png)
    
    **附註：** 「測試連線」按鈕在 2021.4 及更高版本中，若選取需要時提示使用者輸入密碼時將停用。
5. 按一下「儲存」。
6. 重新整理瀏覽器頁面以使變更生效。

## Google、Salesforce 和 WDC 資料的驗證類型

Google BigQuery、Google Analytics、Salesforce.com 以及許多 Web 資料連接器 (WDC) 連線使用 OAuth 驗證標準，該標準使用安全的存取權杖，而不是「原始」使用者名和密碼認證。利用 OAuth，資料庫認證無需存儲在 Tableau 中，並且所有使用者都透過此存取權杖進行連線，包括希望建立或編輯連線到該資料來源的工作簿的 Tableau Desktop 使用者。

以下各節描述了 Google 和 Salesforce 連線選項。Web 資料連接器選項因情況而異，但都涉及透過提供程式基於 Web 的登入表單登入來建立存取權杖。

### Google 驗證選項

在編輯 Google BigQuery 或 Google Analytics 連線時，請在「編輯連線」對話方塊中選取以下任一選項：

- 選取「在連線中嵌入 Google BigQuery (或 Google Analytics) 認證」以透過指定的帳戶進行驗證，然後從清單中選取現有帳戶或選取「立即對帳戶進行驗證...」來新增新帳戶。
    
    在新增新帳戶時，將顯示 Google 登入頁。在提供資料庫認證後，Google 會提示您確認 Tableau 對資料的存取權限。按一下「Accept」後，Google 會返回用於連線到資料的存取權杖。
    
    **附註：**如果您建立 Google 資料來源的擷取，請選取這裡的第一個選項，以便可以排程重新整理任務。
- 選取「提示使用者輸入 Google BigQuery/Analytics 認證」以要求使用者透過自己的存取權杖進行連線或每次連線時都登入。

### Salesforce.com 驗證選項

**附註：**這僅適用於將 Tableau Server 設定為對 OAuth 使用 Salesforce 的已儲存認證時。若伺服器未進行此設定，請使用上方的標準流程來修改連線。有關將 Tableau Server 設定為對 OAuth 使用已儲存認證的詳情，請參閱[將 Salesforce.com OAuth 變更為已儲存的認證](https://help.tableau.com/current/server-linux/zh-tw/config_oauth_sfdc.htm)。

在編輯 Salesforce.com 連線時，可以在「編輯連線」對話方塊中選取以下任一選項：

- 選取「連線中已內嵌的 Salesforce 使用者名稱和密碼」，以使用傳統的驗證方法。
- 選取「連線中已內嵌的 Salesforce 認證」，以使用 OAuth 連線並排程重新整理工作，然後從清單中選取現有帳戶或按一下「新增 Salesforce 帳戶」來新增新帳戶。
    
    在新增新帳戶時，將顯示 Salesforce.com 登入頁。在提供資料庫認證後，Salesforce.com 會提示您確認 Tableau 對資料的存取權限。當您允許 Tableau 存取時，Salesforce.com 會建立用於連線到資料的存取權杖。
    
    ![編輯所選資料連線並輸入驗證認證的設定。](/tableau/current/zh-tw/server-linux/zh-tw/Img/connections7a.png)
- 選取「沒有 Salesforce 驗證」可要求使用者每次連線時都登入到 Salesforce.com。（此選項不允許排程的擷取重新整理。）

## 監視進度

當您儲存在「編輯連線」對話方塊中進行的變更時，該對話方塊將顯示進度。如果關閉該對話方塊，則修改將繼續在背景執行，直至完成。Tableau Server 將進行盡可能多的變更。將跳過任何錯誤，但不會妨礙其他變更。例如，如果您嘗試變更伺服器名稱並向多個連線新增密碼，則伺服器名稱和工作簿上的密碼都將變更。不過，因為您無法向資料來源新增密碼，所以資料來源的密碼不會變更。

有關檢查這些任務的進度的資訊，請參閱[擷取背景工作](https://help.tableau.com/current/server-linux/zh-tw/adminview_backgrnd.htm)。
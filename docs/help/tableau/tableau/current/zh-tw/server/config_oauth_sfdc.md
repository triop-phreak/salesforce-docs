---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3a92d074d92b268164c4c7558ea8d78ca6254a8fbe24560bd5a260603a719b5
title: 將 Salesforce.com OAuth 變更為已儲存的認證
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/config_oauth_sfdc.md
canonical_url: https://help.tableau.com/current/server/zh-tw/config_oauth_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d6ebc998a478ddb67f1c7411e7ea8c8c8ac66e934e3b1b4016cac5ecedeaa90
description: Configure Salesforce.com OAuth with saved client ID and secret credentials on Tableau Server.
---
[跳至主要內容](#main-content)

# 將 Salesforce.com OAuth 變更為已儲存的認證

預設情況下，Salesforce.com 連接器針對 OAuth 權杖，使用受管理的金鑰鏈，該權杖是由資料提供者為 Tableau Server 產生，並由相同站台的所有使用者共用。可以使用已儲存的用戶端 ID 和用戶端密碼設定 Tableau Server。在兩種情況下可能要執行此操作：

- **Salesforce 連接器** - 若正在使用 Salesforce 連接器，則可以使用 OAuth 用戶端 ID 和密碼設定 Tableau Server，以便連接器可以使用已儲存的認證。
- **寫入 CRM Analytics** - 若將 Tableau Prep 流程資料寫入 Salesforce CRM Analytics（版本 2022.3 及更高版本），請使用 OAuth 用戶端 ID 和密碼設定 Tableau Server，以便流程可以使用已儲存的認證在 Tableau Server 中執行。
- **Einstein Discovery** - 若要將 Einstein Discovery 擴充功能與 Tableau Server 進行整合，則需要使用 OAuth 用戶端 ID 和密碼進行設定。版本 2021.1.0 中已新增整合 Einstein Discovery 和 Tableau Server 的功能。有關詳情，請參閱[設定 Einstein Discovery 整合](https://help.tableau.com/current/server/zh-tw/config_einstein_extensions.htm)。

本主題會介紹如何為 OAuth 已儲存的認證設定 Salesforce.com 資料來源和 Einstein Discovery 擴充功能。為每個 Tableau Server 執行個體完成這些步驟。

有關受管理的金鑰鏈和已儲存認證的更多資訊，請參閱 [OAuth 連線](https://help.tableau.com/current/server/zh-tw/protected_auth.htm)。

**附註：** 

- Salesforce 連接器需要受管理的金鑰鏈（預設）、全伺服器 OAuth 或特定於站台的 OAuth。
- 要為站台使用儲存的認證，必須首先設定全伺服器 OAuth。
- 無論是否設定了全站台 OAuth，都可以使用全伺服器 OAuth。
- 若使用特定於站台的 OAuth，則必須單獨設定每個站台。
- 要支援即時連線提示、編輯連線和 Web 製作，請將受管理的金鑰鏈轉換為儲存的認證以避免錯誤。

### 步驟摘要

請按照以下一般步驟設定 OAuth：

1. 透過在 Salesforce 中建立外部用戶端應用程式（建議）或已連線應用程式（已棄用）來設定應用程式整合。
2. 使用在步驟 1 中取得的資訊來設定 Tableau Server。
3. （可選）設定特定於站台的 OAuth。

## 步驟 1：在 Salesforce 中設定應用程式整合

要啟用 Tableau 與 Salesforce 的整合，必須先在 Salesforce 中設定應用程式整合。我們強烈建議使用外部用戶端應用程式。若可用，可以使用 Salesforce 已連線應用程式。

### Salesforce 外部用戶端應用程式（建議）

從 2026 年春季版 Salesforce 開始，外部用戶端應用程式為下一代已連線應用程式，建議用於啟用 Tableau 與 Salesforce 的整合。

1. 登入 Salesforce.com 開發人員帳戶，按一下頁面右上角的使用者名稱，然後選取設定。
2. 在左側瀏覽窗格的應用程式下，選取應用程式管理員。
3. 在 Lightning 體驗應用程式管理員中，按一下新增外部用戶端應用程式。
4. 在外部用戶端應用程式管理員中設定步驟 2 中所需的客戶金鑰、客戶密碼和回呼 URL。
5. 按一下「建立」。
6. 建立應用程式後，選取設定索引標籤。
7. 在 OAuth 設定中檢查取用者金鑰和密碼。

完成後，請前往**步驟 2：為 Salesforce.com OAuth 設定 Tableau Server**。

有關建立外部用戶端應用程式的更多資訊，請參閱 Salesforce 說明中的[建立外部用戶端應用程式](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5)。

### Salesforce 已連線應用程式（已棄用）

> [!WARNING]
> 
> **重要資訊：** 從 Salesforce 26 年春季版開始，連線的應用程式建立受到限制。可以在 2026 年春季期間及之後繼續使用現有的已連線應用程式，但強烈建議使用外部用戶端應用程式。有關詳情，請參閱 Salesforce 說明中的以下內容：[2026 年春季中無法再建立新的已連線應用程式](https://help.salesforce.com/s/articleView?id=005228017)、[建立外部用戶端應用程式](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5)以及[已連線應用程式到外部用戶端應用程式移轉。](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5)

**附註：**此程序會記錄 Salesforce Lightning 中的流程。若使用的是傳統介面，則巡覽可能會有所不同，但設定相同。

1. 登入 Salesforce.com 開發人員帳戶，按一下頁面右上角的使用者名稱，然後選取設定。
2. 在左側瀏覽窗格的應用程式下，搜尋「外部用戶端應用程式」，然後選取外部用戶端應用程式設定。
3. 按一下新增已連線應用程式。
4. 在基本資訊中，為應用程式命名，並逐步點選 api 欄位，這樣其會以正確的格式自動填入，然後輸入該應用程式的聯絡電子郵件。
5. 在 API \[啟用 OAuth 設定\]區段中，選取啟用 OAuth 設定。
6. 在出現的新 OAuth 設定中，為「回撥 URL」輸入您伺服器的完整網域名稱，使用 `https` 通訊協議，並在該 URL 中附加以下文字：`auth/add_oauth_token`。
    
    例如：
    
    `https://www.your_tableau_server.com/auth/add_oauth_token`
7. 將下列項目從可用 OAuth 範圍移到所選 OAuth 範圍：
    
    - 存取身分 URL 服務（ID、個人檔案、電子郵件、地址、電話）
    - 透過 API (api) 管理使用者資料
    - 隨時執行請求（refresh\_token、離線存取）
8. 按一下 \[Save\] （儲存）。

儲存應用程式後，Salesforce 會在 API 區段中填入以下將用於設定 Tableau Server 的 ID：

- 取用者金鑰
- 取用者密碼
- 回呼 URL

## 步驟 2：為 Salesforce.com OAuth 設定 Tableau Server

啟用 Tableau 與 Salesforce 的整合，並取得客戶金鑰、客戶密碼和回呼 URL 後，即可為 Salesforce 資料連線和輸出以及 Einstein Discovery 設定 Tableau Server。

1. 在 Tableau Server 電腦上的命令提示字元中，執行以下命令：
    
    `tsm configuration set -k oauth.salesforce.client_id -v <your_customer_key>`
    
    `tsm configuration set -k oauth.salesforce.client_secret -v <your_customer_secret>`
    
    `tsm configuration set -k oauth.salesforce.redirect_uri -v <your_redirect_URL>`
2. （可選）要變更預設登入伺服器，請鍵入以下命令：
    
    `tsm configuration set -k oauth.salesforce.server_base_url -v <URL>`
3. 輸入以下命令以套用變更：
    
    `tsm pending-changes apply`
    
    如果擱置組態需要重新啟動伺服器，`pending-changes apply` 命令將顯示提示，讓您知道即將重新啟動。即使伺服器已停止，也會顯示提示，但在這種情況下不會重新啟動。您可以使用 `--ignore-prompt` 選項隱藏提示，但這樣做不會改變重新啟動行為。如果變更不需要重新啟動，則不會出現提示即可套用變更。有關詳情，請參閱 [tsm pending-changes apply](https://help.tableau.com/current/server/zh-tw/cli_pending-changes.htm#pending-changes-apply)。

## 為站台設定自訂 OAuth

可以為站台設定自訂 Salesforce OAuth 用戶端。

考慮將自訂 OAuth 用戶端設定為 1) 如果是為伺服器設定，則覆寫 OAuth 用戶端；或 2) 啟用支援安全連線到需要唯一 OAuth 用戶端的資料。

設定自訂 OAuth 用戶端時，站台等級設定優先於任何伺服器端設定，並且預設情況下建立的所有新 OAuth 憑證都使用站台等級 OAuth 用戶端。無須重新啟動 Tableau Server 即可使設定生效。

**重要提示：**在設定自訂 OAuth 用戶端之前建立的現有 OAuth 憑證暫時可用，但伺服器管理員和使用者都必須更新其保存的憑證以幫助確保能不間斷存取資料。

### 1：準備 OAuth 用戶端 ID、用戶端密碼以及重新定向 URL

在設定自訂 OAuth 用戶端之前，需要以下列出的資訊。準備好這些資訊後，就可以為站台註冊自訂 Oauth 用戶端。

- **OAuth 用戶端 ID 和用戶端密碼值：**首先向資料提供者（連接器）註冊 OAuth 用戶端以檢索為 Tableau Server 產生的用戶端 ID 和密碼值。
- **重新導向 URL：**注意正確的重新導向 URL。您將在下方的**步驟 2** 註冊過程中需要它。
    
    https://<伺服器名稱> .com/auth/add\_oauth\_token
    
    例如，https://example.com/auth/add\_oauth\_token

### 2：註冊 OAuth 用戶端 ID 與用戶端密碼

按照下面描述的過程將自訂 OAuth 用戶端註冊到站台。

1. 使用管理員認證登入 Tableau 伺服器站台，並轉到「設定」頁面。
2. 在 OAuth 用戶端登錄檔下，按一下「新增 OAuth 用戶端」按鈕。
3. 輸入所需資訊，包括上述**步驟 1** 中的資訊：
    
    1. 對於「連線類型」，請選取要設定其自訂 OAuth 用戶端的連接器。
    2. 若註冊多個 OAuth 用戶端，則需要 OAuth 執行個體 URL。否則，此為可選選項。
    3. 而「用戶端 ID」、「用戶端密碼」和「重新導向 URL」，請輸入在上述**步驟 1** 中準備的資訊。
    4. 按一下「新增 OAuth 用戶端」按鈕以完成註冊過程。
    
    ![建立 OAuth 用戶端的表單，包括連線類型、OAuth 執行個體 URL、用戶端 ID、用戶端密碼和重新導向 URL 欄位。](/tableau/current/zh-tw/server/zh-tw/Img/oauth_custom.png)
4. （可選）對所有支援的連接器重複步驟 3。
5. 按一下「設定」頁面底部或頂部的「儲存」按鈕以儲存變更。

### 3：驗證和更新儲存的憑證

為幫助確保能不間斷存取資料，您（和您的站台使用者）必須刪除之前儲存的憑證並再次新增憑證，以使用站台的自訂 OAuth 用戶端。

1. 巡覽至「我的帳戶設定」頁面。
2. 在「儲存的資料來源憑證」下，執行以下動作：
    
    1. 按一下上述**步驟 2** 中設定的自訂 OAuth 用戶端連接器的現有已儲存憑證旁邊的「刪除」。
    2. 在連接器名稱旁邊，按一下「新增」並按照提示，1) 連線到在上述**步驟 2** 中設定的自訂 OAuth 用戶端，以及 2) 儲存最新的憑證。

### 4：通知使用者更新已儲存的認證

確保通知站台使用者更新他們為連接器儲存的憑證，該連接器的自訂 OAuth 用戶端即為上述**步驟 2** 中設定的。站台使用者可以使用[更新儲存的認證](https://help.tableau.com/current/server/zh-tw/manage_stored_credentials.htm#oauth_update_credentials)中描述的過程來更新他們保存的憑證。

## 管理存取權杖

針對 OAuth 設定伺服器之後，您可以允許使用者在其組態檔設定中管理其自己的存取權杖，或者您可以集中管理這些權杖。有關詳情，請參閱[允許已儲存的存取權杖](https://help.tableau.com/current/server/zh-tw/allow_saved_tokens.htm)。

## 用於 OAuth 身份驗證的正向 Proxy

有關為 Tableau Server（僅限 Windows）設定具有 OAuth 身份驗證的正向 Proxy 的詳細資訊，請參見 Tableau 說明中的[為 OAuth 身份驗證配置正向 Proxy。](https://help.tableau.com/current/pro/desktop/zh-tw/config_proxy_oauth.htm#server)
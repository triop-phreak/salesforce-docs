---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0431d4be7d35490e898e0ad605ca21677ccd9b65e038fe140c73235337c4baff
title: OneDrive 和 SharePoint Online
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_onedrive.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_onedrive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0d3ae7b0de55cac88023199956d475fe4d6359ff890a4b668bb10f37622e3669
description: Connect Tableau to OneDrive and SharePoint Online document libraries and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[跳至主要內容](#main-content)

# OneDrive 和 SharePoint Online

本文介紹如何將 Tableau 連線到 OneDrive 和 SharePoint Online 文件庫資料，以及如何設定資料來源。

從 Tableau 版本 2024.2 開始，OneDrive 和 SharePoint Online 連接器支援租用戶特定的連線和自訂連線。對於先前的版本（2024.1 及更早版本），Microsoft 端的應用程式連線需要設定為多租用戶，以便與 Tableau 的連線正常運作。

## 開始之前

在開始之前，請完成以下工作：

1. 取得 Microsoft 帳戶的電子郵件地址和密碼。
2. 將 Microsoft Graph API 的委派權限新增到 Azure AD。
3. 授予 Tableau 同意使用下列應用程式設計介面 (API) 權限來存取 OneDrive 和 SharePoint Online 文件庫中的檔案：
    - `Files.Read.All`
    - `Sites.Read.All`
    - `User.Read`
    - `offline_access`
4. 找到並記錄 OAuth 執行個體 URL（端點）和租用戶識別碼。
    - 如果還沒有租用戶識別碼，請聯絡 Microsoft Entra 管理員。有關更多技術資訊，請參閱 Microsoft 說明中的[尋找應用程式的 OpenID 設定文件 URI](https://learn.microsoft.com/zh-tw/entra/identity-platform/v2-protocols-oidc#find-your-apps-openid-configuration-document-uri)。
    - 有關確定網域（端點）的資訊，請參閱 [Microsoft Entra 驗證端點](https://learn.microsoft.com/zh-tw/entra/identity-platform/authentication-national-cloud#azure-ad-authentication-endpoints)。
    - Tableau 使用的格式是 `https://[endpoint]/[tenantID]`。例如：  
        `https://login.microsoftonline.com/common`  
        `https://login.microsoftonline.com/690b6114-8fc7-4554-b27b-acc18e6fc5cd`

## 推薦設定

設定 OAuth 用戶端以使用貴公司的 IT 原則

您可以使用自訂 OAuth 用戶端，根據您自己的 IT 原則完全控制自己 OAuth 配置。使用您自己的 OAuth 用戶端的選項使您免於受制於 Tableau 發布週期和 Tableau 的 OAuth 用戶端輪替排程。有關如何設定自己的 OAuth 用戶端的資訊，請參閱 Tableau Server 文件中的[為 OAuth 設定 Azure AD](https://help.tableau.com/current/server/zh-tw/config_oauth_azure_ad.htm#custom) 和 Tableau Cloud 文件中的 [OAuth 連線](https://help.tableau.com/current/online/zh-tw/protected_auth.htm) 。

## 進行連線並設定資料來源

**附註**：Tableau 中支援使用的檔案類型包括 Excel、.csv/text 和 JSON。

1. 啟動 Tableau 並在「連線」下選取 OneDrive 和 **SharePoint** **Online**。將開啟 OAuth 執行個體 URL 對話方塊，可以執行下列其中一項動作：
    1. 若要使用通用 OAuth 驗證，請將 URL 保留為預設值 (https://login.microsoftonline.com/common)。
    2. 若要使用自訂 URL 進行驗證，請輸入為 Microsoft OAuth 設定的 URL。  
        ![OAuth 執行個體 URL 對話方塊](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/onedrive_oauth_url.png)
2. 在 Tableau 在預設瀏覽器中開啟的索引標籤內，執行以下操作：
    1. 輸入您的電子郵件地址，然後選取「下一步」。
    2. 輸入密碼，然後選取「登入」。
    3. 選取「是」以授予 Tableau 存取 OneDrive 和 SharePoint Online 程式庫檔案的權限。
    4. 收到通知時關閉瀏覽器窗格。
    5. 搜尋或選取要連線到的檔案，然後選取**「連線」**。該檔案可以是以下三個類別之一：
        - OneDrive（個人檔案）：您擁有的檔案
        - OneDrive（與您共用）：其他擁有者與您共用的檔案
            
            **附註：**OneDrive（與您共用）不適用於 OneDrive 個人帳戶。
        - SharePoint 網站：您有權存取的 SharePoint Online 文件庫中的檔案
3. 在資料來源頁面上，執行下列操作：
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 要開始分析，請選取工作表索引標籤。

附註：Tableau 不支援 OneDrive 或 SharePoint Online 文件庫中的樞紐分析表。

## 使用 Data Interpreter 清理您的資料

如果 Tableau 偵測到它可以幫助優化資料來源以進行分析，則會提示您使用 Data Interpreter。Data Interpreter 可偵測您可以使用的子資料表，並移除稍後可能會在分析中造成問題的獨特格式。有關詳細資訊，請參閱[使用 Data Interpreter 清理 Excel、CSV、PDF 和 Google 試算表中的資料](https://help.tableau.com/current/pro/desktop/zh-tw/data_interpreter.htm)。

Tableau Prep 中的資料解譯器僅支援直接 Microsoft Excel 連線。資料解譯器目前不可用於儲存在雲端硬碟中的 Excel 檔案。有關詳細資訊，請參閱 Tableau Prep 說明中[「連線到資料」](https://help.tableau.com/current/prep/zh-tw/prep_connect.htm?#considerations-when-using-builtin-connectors)主題中的「連線到 Microsoft Excel 資料並使用資料解譯器清理」。

## 對 OneDrive 和 SharePoint Online 進行疑難排解

### 多個帳戶的連線

使用 Web 製作或發佈到 Web 時，不能在同一個工作簿中使用多個 OneDrive 帳戶。可以在 Desktop 中有多個帳戶連線。

### Internet Explorer 11 和 Edge 的 Web 製作

在 Internet Explorer 11 和 Edge 中，無法使用不安全連線 (http) 存取伺服器。請使用安全連線 (https) 或切換至其他瀏覽器。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。
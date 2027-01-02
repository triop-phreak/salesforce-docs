---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e498a656b3411ed7c799de261c8feb095e90e179c81dbfd93e50bd24d35c319d
title: 管理認證
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/manage_stored_credentials.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/manage_stored_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7e2ca9ada56bc1c1318b7c680eaba95b04937150da2736c8aab6520e598aee0a
description: Manage saved credentials for data connections on your account settings page.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 為資料連線管理儲存的認證

利用儲存的認證，您可以連線到資料來源，而不會提示您輸入認證。為連線儲存的認證可以是 Oauth 存取權杖或其他認證，例如使用者名和密碼。可以在帳戶設定頁面中管理已儲存憑據。

在 Tableau Server 上，如果伺服器管理員允許您儲存認證，即可在「我的帳戶設定」頁面的「已儲存憑據」部分找到並管理它們。如果沒有看到「已儲存憑據」部分，請諮詢管理員，以瞭解是否允許儲存憑據。有關詳情，請參閱[允許已儲存存取權杖](https://help.tableau.com/current/server/zh-tw/allow_saved_tokens.htm)。

**附註**：在 Web 上編輯 Tableau Prep 流程時，系統可能仍會提示您重新進行驗證。

## 使用儲存的認證測試連線

如果連接器支援測試功能，您可以使用儲存的認證測試連線。

1. 登入到 Tableau Server 或 Tableau Cloud 後，顯示您的 \[帳戶設定\] 頁面。
2. 在 \[儲存的認證\] 區段中，選取要測試的已儲存連線旁邊的測試連結。

此測試確認 Tableau Cloud 或 Tableau Server 可以使用這個對應的已儲存認證存取您的帳戶。如果測試成功，但您無法透過此託管連線存取資料，請確認您為此連線提供的認證可以存取您的資料。

例如，若您不小心使用您的個人 Gmail 帳戶建立了連線，但使用其他帳戶來存取 Google Analytics (分析)資料庫，則您需要刪除儲存的認證，並使用相應的 Gmail 帳戶登入資料。

## 更新儲存的認證

在為網站設定自訂 OAuth 用戶端後，為有助於確保從現有 Tableau 內容中不間斷地存取資料，我們建議更新儲存的認證。要更新儲存的認證，可以刪除特定連接器之前儲存的認證，然後重新新增。

再次新增儲存的認證時，新的和現有的 Tableau 內容都將使用 伺服器管理員 設定的自訂 OAuth 用戶端存取資料。有關自訂 OAuth 用戶端的更多資訊，請參閱 [為站台設定自訂 OAuth](https://help.tableau.com/current/server-linux/zh-tw/protected_auth.htm#custom_oauth_server)。

1. 登入 Tableau Server 並巡覽到我的帳戶設定頁面。
2. 在資料來源儲存的認證下，執行以下動作：
    
    1. 按一下連接器儲存的認證旁邊的刪除。
    2. 在同一個連接器旁邊，按一下新增，並按照提示進行操作，以 1) 連線到網站管理員通知您的自訂 OAuth 用戶端，以及 2) 儲存最新的認證。

## 清除所有已儲存認證

如果選取 \[清除所有儲存的認證\] ，則會從您的使用者帳戶中移除以下各項：

- 您的帳戶中存儲的連線的所有已儲存認證。
    
    **警告：**如果這些儲存的認證中的任一個與已發佈的工作簿或資料來源一起存儲，則刪除它們也會刪除對這些位置的資料來源的存取權限。實際上，這就像是在任何使用受影響已儲存認證的地方 \[換鎖\] 。
- 用於存取已發佈資料擷取或與這些擷取建立連線的工作簿的密碼。

## 移除儲存的認證

若要移除 Tableau 的資料存取權限，請從帳戶中刪除關聯的已儲存資料認證。刪除認證之後，下次存取資料時您將需要登入。這將建立新的儲存的認證。

您的管理員可能選取為所有使用者使用相同的共用認證來連線到資料來源。若是這種情況，則儲存的認證會與所有使用者的資料連線相關聯，並且不會顯示在「帳戶設定」頁面上的「儲存的認證」下。

**附註：**若您是 Tableau Server 使用者並且無法刪除儲存的認證，請詢問管理員是否已清除伺服器設定中的「允許使用者儲存資料來源存取權杖」選項。
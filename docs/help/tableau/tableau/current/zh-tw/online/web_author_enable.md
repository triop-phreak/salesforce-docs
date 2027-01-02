---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5abb2b0ea5c3f331161be35aae8b808f23c297c0c606e4057b45893ae46cc6b6
title: 設定網站的 Web 製作存取權限
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/web_author_enable.md
canonical_url: https://help.tableau.com/current/online/zh-tw/web_author_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6675b9eaee5e9602c855fbc0066575e0ffcdd488cce29a586ea8866fd37d82a
description: Set a site's web authoring access and functionality on Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 設定網站的 Web 製作存取權限和功能

Tableau Server 管理員可在網站層級指定是否要允許使用者在 Web 環境中編輯發佈的檢視，並設定其他 Web 製作功能。

預設情況下，針對所有網站啟用了 Web 製作功能。具有 \[Web 編輯\] 功能的使用者可以直接在伺服器上建立和編輯工作簿。如果希望使用者能夠檢視發佈的工作簿並與之交互，但不能對核心資訊進行任何變更，請關閉 Web 製作。

以下步驟說明如何為整個網站設定 Web 製作和其他關聯功能。為了更精確地控制哪些使用者可以使用 Web 編輯功能，您可以使用專案、群組和權限。請參閱[設定內容的 Web 編輯、儲存和下載存取權限](https://help.tableau.com/current/server/zh-tw/web_author_who.htm)。

有關如何在 Web 上啟用流程製作的資訊，請參閱[在 Web 上建立流程並與之互動](https://help.tableau.com/current/server/zh-tw/web_author_flows.htm)。

## 針對網站開啟或關閉 Web 製作

**附註：**此設定僅適用於 Tableau Server。已為 Tableau Cloud 啟用 Web 製作，無法將其關閉。

1. 在 Web 瀏覽器中，以管理員身分登入到伺服器並轉到要為其啟用 Web 製作的網站。在該網站中，按一下「設定」。
2. 在**「Web 製作」**區段中，選擇 「工作簿」。 允許使用者在瀏覽器中編輯工作簿以啟用此功能。
    
    清除核取方塊可為該網站關閉 Web 製作。
    
    ![使站台上的檢視不可編輯](/tableau/current/zh-tw/online/zh-tw/Img/web_author_disable4.png)
3. 如果您的網站已在生產中，並且您希望變更立即生效，請重新啟動伺服器。
    
    否則，變更將在伺服器會話快取過期後或在使用者登出並於下次登入時生效。

### 說明

- 在啟用 Web 製作時，請確保，在適當的工作簿或檢視上，適用於某個使用者或群組的權限規則允許 **\[Web 編輯\]** 能力。
- 如果在生產網站上關閉 Web 製作，並且未完成最後一步來重新啟動伺服器，則使用者可以繼續具有製作存取權限，直至使用者的會話快取過期或使用者登出為止。

## 檢視哪些網站允許 Web 製作

若要確認哪些網站允許 Web 製作，請在頂端的網站選取功能表上選取 \[管理所有網站\] ，然後轉到 \[網站\] 頁面。

![「站台」頁面，顯示哪些站台允許 Web 製作。](/tableau/current/zh-tw/online/zh-tw/Img/web_author_disable3.png)

## 關於跨資料庫聯結

要提高跨資料庫聯結效能，Tableau 現在將預設決定是否應使用 Hyper 在 Tableau 內執行聯結，或者是否將資料作為臨時資料表移動至連線的即時資料庫中並在那裡執行聯結。

「設定」中為每個站台設定跨資料庫聯結的選項仍然可見，但無法再變更預設值。

![跨資料庫聯結設定，選項包括始終在資料庫中執行聯結或讓 Tableau 決定在何處聯結。](/tableau/current/zh-tw/online/zh-tw/Img/cross_database_join_web_setting.png)

有關詳情，請參閱[提高跨資料庫聯結效能](https://help.tableau.com/current/pro/desktop/zh-tw/joining_tables.htm#cross_dbase_joins_perf)。
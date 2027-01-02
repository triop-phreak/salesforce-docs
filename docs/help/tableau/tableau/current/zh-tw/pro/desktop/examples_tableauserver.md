---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 98efb175af17e97a9bcce7d99935d00c3c7badffbb21c4097ee9c208fac3a05b
title: 使用 Tableau Server 或 Tableau Cloud 連線至資料
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_tableauserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_tableauserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e72613aacb6d816297c79d87769aae571365967fde68bf04bd4990f84f3055c
description: Connect to published data sources by signing in to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[跳至主要內容](#main-content)

# 使用 Tableau Server 或 Tableau Cloud 連線至資料

在您的環境中啟用 Tableau Catalog 後，還有其他連線選項。詳細資訊請參見 [Tableau 伺服器](https://help.tableau.com/current/server/zh-tw/dm_catalog_overview.htm) 或者 [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/dm_catalog_overview.htm) 說明， [Tableau 伺服器](https://help.tableau.com/current/server/zh-tw/dm_vconn_overview.htm) 或者 [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/dm_vconn_overview.htm) 說明中的「關於虛擬連線與資料原則」，以及 Tableau Prep Builder 說明中的[連線到已發佈的資料來源](https://help.tableau.com/current/prep/zh-tw/prep_connect.htm#published_datasource)。

## 連線自 Tableau Desktop

1. 啟動 Tableau Desktop，然後在「連線」窗格的「搜尋資料」下，選取「Tableau Server」。
2. 若要連線到 Tableau Server，請輸入伺服器的名稱，然後選取「連線」。
    
    要連線至 Tableau Cloud，請在「快速連線」下選取「Tableau Cloud」。
    
    ![Tableau Server 登入對話方塊](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/examples_tableau_server_sign_in.png)
    
    **提示：**若未登出，Tableau Desktop 會儲存伺服器連線，因此可以跳過步驟 3。如果在 Tableau Server 上啟用了 Kerberos，並且您的電腦具有有效的認證，您也可以略過該步驟。有關詳情，請參閱[使 Tableau Desktop 自動保持連線到 Tableau Cloud 或 Tableau Server](https://help.tableau.com/current/pro/desktop/zh-tw/sign_in_server.htm#Automati)。
3. 若要登入：
    - 對於 Tableau Server，輸入您的使用者名和密碼。
    - 如果是 Tableau Cloud，請輸入您的電子郵寄地址和密碼。
4. 選取要連線的資料。搜尋資料對話方塊會顯示熱門混合內容的可捲動清單。若您有 資料管理 授權，則可以透過虛擬連線連線到資料，若有已啟用 Tableau Catalog 的 資料管理，還可以連線到外部資產，例如資料庫、檔案和表。
    
    回應式搜尋欄位會顯示建議清單，該清單會在您輸入文字時更新。可以按資料類型、認證狀態或取決於所選資料類型的其他篩選器來篩選結果。例如，某些類型的資料可能允許您根據標記、連線類型、資料品質警告或其他準則進行篩選。舊版本的對話方塊的外觀和功能略有不同，但整體功能相似。
    
    ![搜尋資料頁面](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/search_for_data_desktop.png)
    
    附註：
    
    - 沒有連線權限的資料不可用（灰色）。
    - 外部資產（資料庫、檔案和表）在 Catalog 完成擷取它們之前不可用（灰色）。
    - 若選取 Cube（多維）資料來源，將出現「建立本機複本」對話方塊，而且必須先建立資料的本機複本，然後才能開始分析。
    - 在 Web 製作中，可以與 Tableau Desktop 支援的資料連接器的子集建立連線。如果資料來源、資料庫、檔案或表格為灰色，則無法從 Tableau Server 或 Tableau Cloud 連線。但是，若具有正確的權限，則可以從 Tableau Desktop 連線窗格進行連線。
5. 選取想要連線的資料之後，按一下「連線」。
6. 選取工作表索引標籤以開始分析。

發佈至 Tableau Server 或 Tableau Cloud 的資料來源在「資料」窗格中會以 Tableau 圖示顯示。

![Tableau 圖示範例](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/examples_tableau_server_icon.png)

舉例來說，您可能想要下載資料來源的本機副本以便能夠離線工作，或在不修改原稿的情況下對資料來源進行變更。若下載本機副本，請在「資料」功能表中選取資料來源，然後選取「建立本機副本」。資料來源的一個副本將新增至「資料」窗格。

## 登入到 Mac

若在 Mac 上使用 Tableau Desktop，則在輸入伺服器名稱進行連線時，請使用完整網域名稱（例如 mydb.test.ourdomain.lan）,而不是相對的網域名稱（例如 mydb 或 mydb.test）。

或者，可以將網域新增到 Mac 電腦的「搜尋網域」的清單中，以便在您連線時，只需要提供伺服器名稱。若要更新「搜尋網域」的清單，請轉到「系統喜好設定」\>「網路」\>「進階」，然後開啟「DNS」索引標籤。

## 在進行 Web 製作時連線到發行資料來源

建立和自訂資料連線供 Tableau 使用的 Tableau Desktop 使用者，可以將自己的資料來源發佈至 Tableau Server 或 Tableau Cloud。透過發佈可以在同事之間共用資料；包括在那些不使用 Tableau Desktop 但有權在 Web 編輯環境中編輯工作簿的同事之間共用。

如果您有在瀏覽器中編輯工作簿的權限，則請在登入 Tableau Server 或 Tableau Cloud 時，依照這些步驟連線至已發佈的資料來源。如需詳細資訊，請參閱 [在 Web 上編輯 Tableau 檢視](https://help.tableau.com/current/pro/desktop/zh-tw/web_author_build_view.htm)，以及[在 Web 上使用 Tableau](https://help.tableau.com/current/pro/desktop/zh-tw/web_author_home.htm)。

**附註：**若要連線到資料，您需要建立和編輯檢視的使用權限。

### 在現有的檢視中新增更多資料

1. 在 Tableau Server 或 Tableau Cloud 站台中選取一個要編輯的檢視。
2. 在編輯模式下，按一下「新建資料來源」圖示![新增資料來源圖示。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/datasource_using1.png)。
3. 在「連線至資料」頁面中，您可以看到以及可以選擇的選項視乎您的權限而定：
    - 「此網站上」。從清單中選取一個發行資料來源，然後選取「新增資料來源」。
        
        在您的環境中啟用 Tableau Catalog 後，就可以從「內容類型」下拉式清單中選取「資料來源」、「資料庫與檔案」或者「資料表」。然後選取您想要連線的資料，並按一下「連線」。
    - 「檔案」。拖放檔案或從電腦上傳一個檔案。
    - 「連接器」。使用列出的連接器之一來連線至您的資料。

### 使用發行資料來源建立工作簿

您也可以在建立新工作簿時連線到發佈的資料來源：

1. 在 Tableau Server 或 Tableau Cloud 站台中巡覽至「探索」頁面，然後從下拉式清單選取「所有資料來源」。
2. 在清單中，選取您要使用之資料旁的核取方塊。
3. 在頁面頂端，從「動作」下拉式功能表中，選取「新增工作簿」。

有關在進行 Web 製作時連線到資料的詳細資訊，請參閱 [Creator：連線到 Web 上的資料](https://help.tableau.com/current/pro/desktop/zh-tw/creator_connect.htm)。
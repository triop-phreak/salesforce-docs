---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e464c845d6e2b41b7ea7b5c8d19ccba65d5c645580ef9e26af75857cc1e6726
title: 使用虛擬連線
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/dm_vconn_use.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/dm_vconn_use.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f382b896a5351a280de1edf07d6a99d6b558fc2de558727bc97cbb902d1681d3
description: Connect to, edit, and manage revisions of a published virtual connection.
products:
  - Tableau Data Management
---
[跳至主要內容](#main-content)

# 使用虛擬連線

發佈虛擬連線並設定權限後，使用者可以使用與使用者存取 Tableau 中所有資料相同的方式連線到資料。需要編輯虛擬連線或連線中的資料原則時（例如，基礎結構變更時），只需在虛擬連線編輯器中開啟連線，進行變更，然後儲存或發佈更新。還可以使用虛擬連線取代工作簿中的現有資料來源。

## 連線到虛擬連線

適用於 Tableau Cloud 和 Tableau Server 中的 Web 製作：

1. 在主頁或探索頁面上，按一下新增。
2. 選擇要建立的內容類型：工作簿、流程或已發佈的資料來源。
3. 在「連線至資料」>「於此站台上」>「內容類型」下拉式功能表中，選取「虛擬連線」。
4. 選取連線名稱，然後按一下「連線」。

Tableau Desktop 和 Tableau Prepare：

1. 在「連線」窗格上的「搜尋資料」下，按一下Tableau Server。
2. 輸入伺服器名稱並按一下「連線」，或按一下「Tableau Cloud」。
3. 輸入提示提供的資訊。
4. 在「搜尋資料」對話方塊中，從「內容類型」下拉式功能表中，選取「虛擬連線」。
5. 選取連線名稱，然後按一下「連線」。

**附註：**使用虛擬連線進行連線時無需輸入憑證。存取資料的憑證內嵌在連線中。

## 編輯虛擬連線或資料原則

編輯已發佈的虛擬連線時，該連線會在其目前已發佈狀態下對使用者保持可用。更多資訊，請參閱[發佈虛擬連線並設定權限](https://help.tableau.com/current/server-linux/zh-tw/dm_vconn_publish_save.htm)。

要編輯連線，請從探索頁面巡覽到該連線。請注意，即使資料庫憑證內嵌在連線中，只有擁有資料庫憑證的人才能對虛擬連線進行任何變更。

1. 從下拉式功能表中，選取「所有虛擬連線」，然後選取要編輯的連線。
2. 按一下「編輯虛擬連線」。
3. 輸入提示連線的資訊。要編輯連線，必須輸入存取資料所需的憑證。
4. 按一下登入。
5. 在虛擬連線編輯器中進行變更，然後儲存草稿或發佈連線。

### 回應基礎結構變更

虛擬連線中的基礎結構發生變更（例如：新增或刪除表，或者新增或重新命名欄）時，必須編輯虛擬連線以反映結構變更，然後重新發佈連線。（若連線具有擷取，請務必重新整理擷取。）這樣，可以在向所有人公開新資料之前新增或編輯連線中的表、欄和原則。

## 使用虛擬連線修訂歷史記錄

發佈虛擬連線時，版本會儲存在 Tableau Cloud 或 Tableau Server 的修訂歷程記錄中。您可以隨時恢復到以前的版本。

要存取修訂歷史記錄，您必須具有 Creator 站台角色以及檢視和覆寫權限。

要查看虛擬連線修訂歷史記錄，請按一下動作功能表 (...) 獲取虛擬連線，然後按一下「修訂歷史記錄」 。

![醒目提示「修訂歷史記錄」動作功能表](/tableau/current/zh-tw/server-linux/zh-tw/Img/dm_vconn_rev_hist_menu.png)

### 恢復或刪除虛擬連線修訂

要恢復虛擬連線修訂，請選取一個修訂，然後按一下「開啟」。然後系統會提示您捨棄現有版本的連線。按一下「捨棄並繼續」後，您選取的修訂版將成為連線的當前版本。

![醒目提示「捨棄並繼續」的「開啟修訂」對話。](/tableau/current/zh-tw/server-linux/zh-tw/Img/dm_vconn_rev_hist_replace.png)

要刪除修訂，請從修訂的動作功能表 (...) 中，按一下「刪除」。

![使用醒目提示有「刪除」的修訂動作功能表。](/tableau/current/zh-tw/server-linux/zh-tw/Img/dm_vconn_rev_hist_del.png)

## 用虛擬連線取代工作簿中的現有資料來源

適用於 Tableau Cloud 和 Tableau Server 中的 Web 製作：

1. 下載該工作簿。有關更多資訊，請參閱 Tableau Desktop 說明中的[下載檢視和工作簿](https://help.tableau.com/current/pro/desktop/zh-tw/export.htm)。
2. 在 Tableau Desktop 中開啟工作簿並將其現有資料來源取代為虛擬連線。有關更多資訊，請參閱 Tableau Desktop 說明中的[取代資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/connect_basic_replace.htm)。
3. 在 Tableau Desktop 中，將工作簿上傳到您的Tableau Cloud或 Tableau Server 站台。有關更多資訊，請參閱 Tableau Desktop 說明中的[將工作簿上傳到 Tableau 站台](https://help.tableau.com/current/pro/desktop/zh-tw/upload.htm)。
4. 在 Tableau Cloud 或 Tableau Server 中按一下「發佈」，將您的變更儲存到該伺服器。

對於 Tableau Desktop：

1. 打開工作簿並將其現有資料來源取代虛擬連線。有關更多資訊，請參閱 Tableau Desktop 說明中的[取代資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/connect_basic_replace.htm)。
2. 重新發佈工作簿。有關更多資訊，請參閱 Tableau Desktop 說明中的[發佈工作簿的簡單步驟](https://help.tableau.com/current/pro/desktop/zh-tw/publish_workbooks_share.htm)。

## 誰可以執行此動作

若要使用虛擬連線，您必須是伺服器管理員、站台管理員 Creator 或 Creator。

要編輯虛擬連線或資料原則，您必須

- 具有虛擬連線連線到的資料庫的認證，以及
- 為伺服器或站台管理員，或 Creator。

要移轉現有內容以使用虛擬連線，您必須

- 為伺服器或站台管理員，或
- 是 Creator，同時也是資料來源的所有者。
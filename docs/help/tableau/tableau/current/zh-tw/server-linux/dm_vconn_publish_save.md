---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3da692548fc32975efd2df3a8efe502f294434286973a5b2cbb6d875605d11c1
title: 發佈虛擬連線並設定權限
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/dm_vconn_publish_save.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/dm_vconn_publish_save.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 600aaa3320d6ff592b5969057e127402aeaea61ba2d97f501e965991c0ba592a
description: Publish a virtual connection and set permissions so others can use it.
products:
  - Tableau Data Management
---
[跳至主要內容](#main-content)

# 發佈虛擬連線並設定權限

在虛擬連線編輯器中工作時，所做的變更會在工作時自動儲存為草稿。要與其他使用者共用新的虛擬連線，需要發佈該連線。

## 儲存草稿

可以透過按一下工具列中的儲存圖示 ![儲存圖示](/tableau/current/zh-tw/server-linux/zh-tw/Img/ipa_Save_16px_medium.png) 或從功能表中選取檔案 > 儲存草稿來手動儲存連線草稿。

編輯已發佈的虛擬連線時，該連線會在其目前已發佈狀態下對使用者保持可用。在編輯器中處理連線時，可以將更新儲存為草稿。要與其他使用者共用虛擬連線的更新，需要發佈該連線。

### 進行中的草稿

若在更新已發佈的虛擬連線時關閉編輯器，則下次 7 天內在編輯器中開啟連線時，可以選擇繼續編輯現有草稿、啟動新草稿或透過按一下取消以開啟處於目前已發佈狀態的連線。

![草稿已經存在訊息](/tableau/current/zh-tw/server-linux/zh-tw/Img/dm_vconn_draft_exists.png)

要傳回未發佈虛擬連線的草稿版本，需要在關閉編輯器**之前**手動儲存草稿的 URL。下次要在 7 天內處理連線時，可以使用 URL 在編輯器中開啟草稿。例如：

`https://yourserver.test.com/published-connection-editor/?draft=d1789edc-5d9f-40ae-988d-9fc879f37a98`

## 發佈連線

要發佈新連線：

1. 按一下編輯器右上角的發佈按鈕或從功能表中選取檔案 > 發佈。
2. 在「發佈」對話方塊中：
    1. 在名稱欄位中輸入名稱。
    2. 選取要儲存連線的專案。
3. 按一下發佈。

要發佈更新的連線，請按一下編輯器右上角的發佈按鈕或從功能表中選取檔案 > 發佈。

## 設定虛擬連線的權限

發佈虛擬連線後，需要設定權限，以便其他人可以使用。預設情況下，所有使用者都可以檢視連線，即可以看到其列於 Tableau 中的虛擬連線下，但除非將連線功能設定為允許，否則只有您和管理員可以使用虛擬連線。有關連線功能的更多資訊，請參閱[權限](https://help.tableau.com/current/server-linux/zh-tw/dm_vconn_overview.htm#VConnOverviewPermissions)。

要設定權限：

1. 巡覽到虛擬連線。
2. 開啟「動作」功能表 (...)，然後按一下「權限」。
3. 核取「連線」圖示下的方塊，讓所有使用者都可以連線。
    
    ![允許連線權限核取方塊](/tableau/current/zh-tw/server-linux/zh-tw/Img/dm_vconn_connect_allowed.png)
    
    > [!TIP]
    > 
    > **提示：**若只想將權限授予某些使用者或群組，可以新增其他規則。
4. 按一下「儲存」。

有關 Tableau 內容權限的詳細資訊，請參閱[權限](https://help.tableau.com/current/server-linux/zh-tw/permissions.htm#contentlevel-permissions)。有關在發佈 Tableau 內容（例如使用虛擬連線的資料來源或工作簿）時內嵌密碼的資訊，請參閱 Tableau Server 說明中的[虛擬連線](https://help.tableau.com/current/server/zh-tw/publishing_sharing_authentication.htm#virtual-connection-embedded-password)。

## 誰可以執行此動作

要發佈虛擬連線或設定權限，您必須

- 具有虛擬連線連線到的資料庫的認證，以及
- 為伺服器或站點管理員，或 Creator。

## 後續步驟

發佈虛擬連線並設定其權限後，可以[使用虛擬連線](https://help.tableau.com/current/server-linux/zh-tw/dm_vconn_use.htm)。
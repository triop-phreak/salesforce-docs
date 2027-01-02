---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ce599037ccb4c78a0c1c3af324b662e15edad8d3bb7e49524ca8ffdb0ae21e0
title: 來賓使用者
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/users_guest.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/users_guest.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3de4640478abb0d319224f3d38b4c0d5c582599463eada902ec351f2f87935fd
description: Enable or disable the Guest user for core-based Tableau Server licenses.
---
[跳至主要內容](#main-content)

# 來賓使用者

基於內核的 Tableau Server 授權包括來賓使用者選項，利用該選項，您可以讓使用者在沒有伺服器帳戶的情況下存取 Tableau 檢視。

使用基於核心的授權安裝 Tableau Server 時，預設情況下啟用了來賓使用者存取。它不可與基於使用者的授權一起使用。如果您不打算使用來賓使用者存取，您應該將其停用。

來賓存取權限僅允許使用者檢閱 Tableau 檢視以及這些檢視上的註解，並與之交互。來賓使用者無法瀏覽 Tableau Server 介面或檢閱檢視的伺服器介面元素，比如使用者名稱、帳戶設定等。有關授權的詳情，請參閱[管理授權](https://help.tableau.com/current/server-linux/zh-tw/license_manage.htm)。

**提示：**若要與來賓使用者共用檢視，請提供 URL 連結或將檢視嵌入網頁。有關詳情，請參閱 [Tableau 使用者說明](https://help.tableau.com/current/pro/desktop/zh-tw/shareworkbooks.htm)。

## 來賓使用者使用權限

來賓使用者可具有以下最大能力：

- **工作簿和檢視**：檢閱、匯出影像、匯總資料、檢閱注釋、篩選、完整資料、Web 編輯、下載（以儲存本機複本）
- **資料來源**：檢閱和下載

如果將來賓使用者新增到具有較高層級內容資源存取權限的群組，來賓使用者的存取權限不會超過上面列出的能力。但是，來賓使用者帳戶遵循更具限制性的使用權限設定。

來賓使用者只能存取具有嵌入式認證或不需要認證的資料。來賓使用者無法存取提示使用者輸入認證的資料來源。參看 [已發佈 Tableau 資料來源的資料存。](https://help.tableau.com/current/server/zh-tw/permissions.htm#data-access-for-published-tableau-data-sources).

## 啟用或停用來賓存取

您必須是伺服器管理員才能在伺服器或網站層級變更來賓帳戶設定。

**附註：**為網站啟用來賓使用者可以將同時存在的潛在 Viewer 數量增加到超過預期的使用者清單範圍。管理檢視「狀態」\>「到檢視的流量」可幫助您對活動進行衡量。

1. 在網站功能表中，按一下**「管理所有網站」**，然後按一下「設定」\>「常規」。
2. 對於來賓存取，請選取或清除**「啟用來賓存取」**。
3. 按一下**「儲存」**。

這將會在所有網站上啟用來賓使用者。您可以隨後轉到特定網站的相同設定。為網站拒絕來賓存取：

1. 在網站功能表中，選取一個網站。
2. 按一下「設定」，然後在「一般」索引標籤中，清除「為此站點啟用來賓存取」核取方塊。

如果在部分或全部網站上啟用了來賓帳戶，而您在伺服器層級關閉來賓存取，則也會為所有網站關閉來賓存取。

附註：您可以在伺服器或網站層級關閉來賓使用者存取；但您無法移除該使用者。因此，儘管沒有人能在不登入伺服器的情況下存取資料或檢視，但來賓使用者仍會出現在網站使用者清單和您已向其中新增了來賓使用者的群組的群組清單中。

## 其他來賓帳戶特徵

來賓使用者的獨特性表現在以下其他幾個方面：

- 作為單一使用者帳戶，來賓使用者表示存取 Tableau 檢視的所有未驗證使用者。
- 來賓帳戶在啟用之後是「所有使用者」群組的成員。
- 您可以新增該帳戶作為網站上其他群組的成員。
- 您不能編輯該帳戶，或選取其作為內容資源的所有者。
- 不允許該帳戶儲存自訂檢視。
- 不能在使用者篩選器中使用來賓。
- 您無法刪除該帳戶；不過，您可以透過清除上面步驟中描述的核取方塊來關閉對該帳戶的存取。
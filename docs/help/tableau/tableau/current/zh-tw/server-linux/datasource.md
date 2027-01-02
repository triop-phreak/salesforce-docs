---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 29557f474cfe403453b9706c2f7e47264367e9130e2f9c6d0f68c4cb4d216808
title: Tableau Server 資料來源
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/datasource.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 24e727eaa74878fd16b29ca0125d9a9b6a04f91e55c1e197c0753b69a9c91a13
description: Manage published data sources on Tableau Server so users can share and reuse data.
---
[跳至主要內容](#main-content)

# Tableau Server 資料來源

當 Tableau 使用者希望共用他們建立的資料連線時，可以將資料來源發佈到 Tableau Server。資料來源發佈到伺服器後，其他使用者可以從自己的工作簿連線到該資料來源。當 Tableau 資料來源中的資料更新時，連線到該資料來源的所有工作簿都將獲得變更。

期望使用 Windows 版 Tableau Server？請參閱 [Tableau Server 資料來源](https://help.tableau.com/current/server/zh-tw/datasource.htm "在新瀏覽器索引標籤中開啟主題")。

Tableau Server 資料來源包含描述以下內容的中繼資料：

- **連線資訊**：定義資料是即時資料庫還是擷取，以及將其中哪個資料引入 Tableau。
- **自訂和清理**：包括可促進資料有效使用的資訊。例如，計算、集、群組、資料桶、參數、自訂欄位格式等等。
- **資料存取和重新整理說明**：包括基礎資料庫伺服器的位置（在本機還是在雲端中）、檔案型資料的網路路徑、諸如認證或存取權杖等安全資訊，以及相關資訊。

除了幫助使用者建立資料一致性和可靠性之外，Tableau 資料來源還能為管理員帶來許多優勢。由於多個工作簿可連線到一個資料來源，因此您可以最大程度地避免資料來源擴散，並節省存儲空間和處理時間。下載透過擷取連線連線到 Tableau 資料來源的工作簿時，擷取會保留在伺服器上，從而減少網路流量。最後，如果連線需要資料庫驅動程式，則您只需要在伺服器上（而不是每個使用者的電腦上）安裝和維護驅動程式。（如果使用 Tableau Cloud，則所有支援的驅動程式都可供發佈到網站的資料來源使用。）

## 管理資料來源

如果具有以下存取權限層級之一，您可以對資料來源執行部分或全部管理工作：

- 網站或伺服器管理員
- 資料來源所發佈到的專案的專案主管或所有者
    
    只有某些網站角色才具有完全專案主管存取權限。有關資訊，請參閱[專案級管理](https://help.tableau.com/current/server-linux/zh-tw/projects.htm#project-admin)。
- 資料來源所有者

除非您是網站或伺服器管理員，否則可能無法存取所有管理工作。例如，若「權限」功能表不可用，則可能是專案權限已鎖定，從而拒絕對個別工作簿和資料來源設定權限。

**提示：**最佳做法是指派一個人或一個團隊來管理發佈到專案或整個網站的所有資料來源，以便能依據同一組準則來維護所有資料來源。

若要執行您具有存取權限的管理工作，請執行以下操作：

1. 登入網站，然後在 \[內容\] 索引標籤上，選取 \[瀏覽\] > \[資料來源\]。
2. 在資料來源上，選取 \[動作\] (…) 功能表。
    
    ![](/tableau/current/zh-tw/server-linux/zh-tw/Img/data_source_actions_server.png)

- 新工作簿或下載： 可透過連線到 資料來源在瀏覽器環境中建立新工作簿。或者下載資料來源以在本機使用。
- **標記：**新增或移除關鍵字標記。標記可包含一個或多個單詞，由逗號分隔。
- 移動：將資料來源從一個專案移到另一個專案。這需要對每個專案進行特定設定。有關資訊，請參閱[移動資產的要求](https://help.tableau.com/current/server-linux/zh-tw/projects_add.htm#move-perms)。
- **權限：** 檢視或者升級權限指定哪些使用者或群組能夠連線到、修改或下載資料來源。若此動作不可用，則可能是專案權限已鎖定，只有專案負責人或管理員才能變更權限。
- **變更擁有者：**讓某人成為擁有者並授予其完整存取權限。
- **重新整理擷取：**如果資料來源包括擷取，則可以將擷取指派給重新整理排程。
    
    有關詳情，請參閱[按計劃重新整理資料](https://help.tableau.com/current/server-linux/zh-tw/schedule_add.htm)。
- **檢視資料來源的修訂歷史記錄**
- **刪除：** 刪除資料來源會影響連線到該資料來源的工作簿。刪除資料來源之前，請確保沒有工作簿連線到該資料來源，或編輯關聯工作簿以使用其他資料來源。

對於為 Proxy 連線的資料來源，管理員可以隨時瞭解使用者如何對資料庫進行驗證，以及是否已安裝適當的驅動程式。有關資訊，請參閱[資料庫驅動程式](https://help.tableau.com/current/server-linux/zh-tw/dbdriver.htm)和[資料安全性](https://help.tableau.com/current/server-linux/zh-tw/security_data.htm)。

## 限制

已發佈資料來源通常作為可信賴的已整理資料來源。因此，在如何修改和使用方面存在一些限制。

無法編輯別名和計算。

- 也無法建立新的別名。可以複製欄位，並且可以為複本建立別名。
- 可以建立新的計算。也可以複製現有的計算，並且可以編輯複本。

無法編輯關係和聯結。

已發佈資料來源無法用於聯結或關係。

- 使用混合來合併已發佈資料來源。
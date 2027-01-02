---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1a6a423df71a5424fc772b4eb06549a7834d8028b81eb43a78fd678cc5a540f
title: 資料來源疑難排解
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/datasource_trouble.md
canonical_url: https://help.tableau.com/current/server/zh-tw/datasource_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 012587f3510ca8de4e5ef5d3ec8106e25c64ee818e35732842c061cfe2309d19
description: Troubleshoot data source errors, focusing on the permissions users need to connect.
---
[跳至主要內容](#main-content)

# 資料來源疑難排解

對於使用 Tableau Server 資料來源的使用者，最多需要滿足三個條件：

- **資料來源的權限：**任何連線至資料來源的人員都必須具有該資料來源的**「連線」**和「檢視」權限功能。這同樣適用於存取與資料來源相連的檢視的使用者。任何人要發布和修改資料來源，都必須具備適當的使用者站點角色，並且具有**「儲存」**和**「下載/另存新檔」**權限。有關詳情，請參閱[權限](https://help.tableau.com/current/server/zh-tw/permissions.htm#permissioncapabilities)。
    
    必須下載多維（多維資料集）資料來源並在 Tableau Desktop 中使用它們，因此它們需要**「下載/Web 另存新檔」**權限。有關 Tableau 中的多維資料集的詳情，請參閱[多維資料集資料來源](https://help.tableau.com/current/server/zh-tw/datasource_cube.htm)。
- **能夠透過資料庫驗證：**您可透過多種方式連線到 Tableau 中的資料並控制誰可以存取哪些資料。基本上，無論哪個實體要連線資料庫，都必須能夠透過驗證。該實體可以是執行擷取重新整理的 Tableau Server。該實體可以是連線到資料來源隨後再連線到即時資料庫的 Tableau Desktop 使用者。該實體還可以是要存取連線到即時資料庫的檢視的 Tableau Server 使用者。若要瞭解這些選項的更多資訊，請參閱[資料安全性](https://help.tableau.com/current/server/zh-tw/security_data.htm)。
- **資料庫驅動程式：**如果在 Tableau Desktop 中建立和發佈資料來源的人需要安裝其他資料庫驅動程式，則您可能也需要在 Tableau Server 上安裝這些驅動程式。如果您正在執行分散式安裝的 Tableau Server，例如，Data Server 處理序在附加節點上執行，則必須在該節點上以及初始伺服器節點上安裝任何需要的資料庫驅動程式。其他處理序也需要驅動程式。有關詳情，請參閱[資料庫驅動程式](https://help.tableau.com/current/server/zh-tw/dbdriver.htm)。

## 資料來源錯誤訊息

下面是工作簿作者和其他使用者使用資料來源和檢視時可能遇到的一些錯誤：

**存取此 Tableau Server 資料來源的權限被拒絕：**連線到資料來源需要擁有「連線」權限。有關詳情，請參閱[發行的 Tableau 資料來源的資料存取](https://help.tableau.com/current/server/zh-tw/permissions.htm#PublishedData)。

**未找到資料來源：** 如果已從 Tableau Server 中刪除資料來源，或者使用檢視的使用者的「連線到資料」頁面需要更新，則該使用者可能會看到此錯誤。若要更新 Tableau Desktop 中的「連線到資料」頁面，請按一下「重新整理」圖示：

![搜尋欄位右側的重新整理圖示。](/tableau/current/zh-tw/server/zh-tw/Img/connecttodata_refresh.png)

**無法連線到此 Tableau Server 資料來源：**如果資料來源的連線資訊已發生改變（例如，由於資料庫伺服器名稱已變更），則可能會出現此錯誤。檢查該資料來源的「資料連線」資訊並確認其設定正確。

**無法列出 Tableau Server 資料來源：** 如果使用者嘗試存取 Tableau Server 資料來源且 Tableau Server 和 Tableau Desktop 之間存在連線問題，則可能發生此錯誤。

**無法連線到多維資料集資料來源：**要使用已發佈的多維（多維資料集）資料來源，您必須下載該資料來源並在 Tableau Desktop 中使用它。驗證您是否擁有該資料來源的「下載/Web 另存新檔」權限。如果您嘗試將已發佈的多維資料來源新增至 Tableau Server 上「伺服器編輯」模式中的工作簿，將會收到錯誤無法連線至資料來源。/ DataServiceFailure 無法連線至伺服器 "<Tableau\_Server\_name>"。有關 Tableau 中的多維資料集的詳情，請參閱[多維資料集資料來源](https://help.tableau.com/current/server/zh-tw/datasource_cube.htm)。
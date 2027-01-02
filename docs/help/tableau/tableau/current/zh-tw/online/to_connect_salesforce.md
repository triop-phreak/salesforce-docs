---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2dac1ba3e0fc182131ad3a87786fe63ad50e8af73495634e63bc1bb28ff0bbfb
title: 使用 Salesforce 資料建立工作簿
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/to_connect_salesforce.md
canonical_url: https://help.tableau.com/current/online/zh-tw/to_connect_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac974ee268b331d13f2ce59e16e5f8f7970dfd91d6065a0950330a5a36d8602d
description: Create workbooks with Salesforce data on Tableau Cloud.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 使用 Salesforce 資料建立工作簿

可以在 Tableau 中快速製作和分析 Salesforce 資料。直接從 Salesforce 登入 Tableau Cloud 站台並選取要探索的雲端。Tableau 將 Salesforce 資料整合，以使用現成的入門工作簿和資料來源建立專案 - 選擇自己探索它們或與站台上其他使用者共用。

## Salesforce 專案包含的內容

Salesforce 專案包括入門工作簿和資料來源，這些都使用 Salesforce 資料建立。使用入門工作簿快速回答有關您的非營利組織、銷售和服務雲的問題，或連接到 Salesforce 管理員洞察以查看您組織中的使用情況趨勢。

![包含圖表和篩選器的儀表板，顯示團隊的開放銷售管道。](/tableau/current/zh-tw/online/zh-tw/Img/connect_salesforce_starter.png)

### 非營利雲端

連線到非營利雲端，以分析您組織的項目並推動影響。

包括以下入門工作簿：_非營利案例管理 - 服務交付和員工能力_、_非營利案例管理評估_、_非營利案例管理註冊_、_非營利案例管理接收_和_非營利籌款概觀_。

### 銷售雲端

連線到「銷售雲端」以視覺化銷售漏斗並為銷售團隊提供更好的支援。

包括以下入門工作簿：_客戶追蹤_、_開放管道_、_機會概覽_、_機會追蹤_、_季度銷售結果_、_主要客戶_和_營行銷領導_。

### Salesforce 管理員洞察

連線到 Salesforce 管理員洞察，以視覺化使用情況趨勢和與組織的互動。

包括以下入門工作簿：_Salesforce 管理員洞察_ 。

### 服務雲端

連接到「服務雲端」以分析和探索關鍵服務指標和案例。

包括以下入門工作簿：_服務概覽_和_案例追蹤_。

## 連線到 Salesforce

連線到 Salesforce 資料很簡單。登入並選取要探索的雲端後，Tableau 會建立新專案並在站台上發佈工作簿和資料來源。發佈過程完成後，您可以像編輯任何其他工作簿一樣[編輯產生的工作簿](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#web_author_build_view.htm)，根據需求快速對其進行自訂。

要連線到 Salesforce，您必須是具有網站管理員 Creator 網站角色的管理員，並且對您的 Salesforce 執行個體具有 API 存取權限。API 存取需要 Salesforce Professional Edition 或更高版本。有關詳情，請參閱[設定使用者的網站角色](https://help.tableau.com/current/online/zh-tw/users_site_roles.htm)。

1. 以管理員身分登入到 Tableau Cloud 站台，並選取「設定」\>「驗證」。
2. 在整合索引標籤上，按一下「連線到 Salesforce 資料」並完成提示以授權存取 Salesforce。
3. 在連線到 Salesforce 對話方塊視窗中，選取要探索的雲端。
4. 為專案指定名稱和初始權限。可以設定權限為**「僅管理員可用」**，或選擇**從預設專案繼承權限**。有關詳情，請參閱[權限](https://help.tableau.com/current/online/zh-tw/permissions.htm)。
5. 檢查選取並按一下「發佈」。

此時，您已經建立了新專案並發佈了入門工作簿。在 Tableau 為您的 Salesforce 資料準備擷取時，工作簿中會顯示樣本資料，以便您能夠探索配置。當 Salesforce 資料重新整理並新增到工作簿時，您將收到一封電子郵件。

**附註：**根據資料來源的大小，建立資料擷取可能需要一些時間。您可以在[擷取背景工作](https://help.tableau.com/current/online/zh-tw/adminview_backgrnd.htm)管理員檢視中檢視 Salesforce 狀態。

要查看您的專案和您有權存取的其他內容，請在巡覽功能表中按一下「探索」。

![Tableau Cloud 中的 Salesforce 專案資料夾。](/tableau/current/zh-tw/online/zh-tw/Img/connect_salesforce_project.png)

### 使用現有的 Salesforce 憑證

如果已連線到 Salesforce，則可以使用現有憑證建立其他入門工作簿。

在整合索引標籤中，按一下「連線到 Salesforce 資料」，然後從下拉式功能表中選取要使用的 Salesforce 憑證。每次在站台上發佈工作簿時，Tableau 都會建立新專案。

**附註：**工作簿將在站台上發佈並內嵌至 Salesforce 憑證。所有有權查看工作簿的使用者都將能夠根據這些憑證查看資料。

![連線到 Salesforce 資料的選項。](/tableau/current/zh-tw/online/zh-tw/Img/connect_salesforce_credentials.png)

## 排程重新整理以保持資料新鮮

為確保在查看工作簿或連線到資料來源時看到最新資訊，需要排程重新整理。預設情況下，發佈入門工作簿時建立的 Salesforce 資料擷取不會自動重新整理。有關如何重新整理排程的詳情，請參閱[在 Tableau Cloud 上排程重新整理](https://help.tableau.com/current/online/zh-tw/schedule_add.htm)

按照以下步驟排程擷取重新整理：

1. 在 Tableau Cloud，巡覽到包含 Salesforce 內容的專案。
2. 選取要重新整理的資料來源，按一下「動作」，然後選擇「重新整理擷取...」
3. 在「建立擷取重新整理」對話方塊視窗中，選取**「重新整理類型」**和**「重新整理頻率」**，然後按一下「建立」。

## 訂閱

您將自動訂閱 Salesforce 工作簿，並且每次重新整理資料時都會收到電子郵件通知。如果要更新訂閱偏好，請參閱[建立檢視或工作簿訂閱](https://help.tableau.com/current/online/zh-tw/subscribe_user.htm)。

## 變更專案、工作簿和資料來源的權限

連線到 Salesforce 資料後，可以選擇使用者如何與站台上發佈的 Salesforce 專案、工作簿和資料來源互動。權限是確保合適的使用者可以存取入門內容並使他們能夠建立自己工作簿的好方法。有關在站台上設定權限的更多資訊，請參閱[權限](https://help.tableau.com/current/online/zh-tw/permissions.htm)。

## 在 Tableau Cloud 建立工作簿

有了 Salesforce 資料來源，您可以用 Tableau Cloud 中的 Web 製作建立新工作簿，或使用「資料問答」自動查詢和建立視覺化。

- **Web 製作：**直接連線到 Tableau Cloud 裡的資料進行探索和建立自己的自訂資料視覺化。詳細資訊，請參見 Tableau Desktop 說明中的[Creators：以 Web 製作開始使用。](https://help.tableau.com/current/pro/desktop/zh-tw/getstarted_web_authoring.htm)
- **資料問答：**只需輸入一個問題即可與資料進行互動，並查看回應的自動資料視覺化。有關詳情，請參閱 Tableau Desktop 說明中的[透過「資料問答」(Ask Data) 自動建立檢視](https://help.tableau.com/current/pro/desktop/zh-tw/ask_data.htm)。

## 透過取代欄位名稱修復顯示為灰色的檢視

如果組織自訂 Salesforce 資料的資料結構，資料載入到入門工作簿中後，可能需要配對這些變更。舉例來說，如果組織已將 Salesforce 的「Account」欄位重命名為「Customer」，您將需要在工作簿中進行對應的變更，以避免出現像下面這樣顯示為灰色的檢視：

![灰色的銷售效能儀表板。](/tableau/current/zh-tw/online/zh-tw/Img/jumpstarts_grayed_out.png)

要修復灰色的檢視：

1. 在儀表板窗格上方，按一下「編輯」。
2. 直接巡覽到顯示為灰色的工作表。
3. 在左側的「資料」窗格中，查看欄位名稱旁邊是否有紅色驚嘆號 (!)，該符號表示組織使用不同的名稱。
4. 以右鍵按一下其中的每個欄位，並選擇「取代引用」。然後從清單中選取正確的欄位名稱。

![內容功能表從度量中展開，其中醒目提示取代引用的選項。](/tableau/current/zh-tw/online/zh-tw/Img/jumpstarts_replace_references.png)
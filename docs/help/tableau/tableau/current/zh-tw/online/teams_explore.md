---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bef27ffb3731d9d2e7993e911af7899667246dfd77875cb463f735c8d09612b3
title: 在 Microsoft 365 中存取 Tableau 內容
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/teams_explore.md
canonical_url: https://help.tableau.com/current/online/zh-tw/teams_explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8015d5c1226e9922a641d75cc9ca01daafb6a18609ccb2ef263d187f2e5841e6
description: Access and share Tableau content in Microsoft Teams, Word, and PowerPoint.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 在 Microsoft 365 中存取 Tableau 內容

適用於 Microsoft 365 的 Tableau 應用程式可在 Teams、Word 和 PowerPoint 中使用。使用 Teams 應用程式，可以與檢視（視覺效果）和指標互動，並在訊息、管道和會議中共用它們。使用 Word 和 PowerPoint 增益集，可以將檢視和指標的影像快照新增至文件和投影片，並重新整理這些快照以使其保持最新。可憑藉 Excel 增益集將 Tableau 檢視和已發佈資料來源中的資料匯出至工作表、隨需重新整理，並將 Excel 資料發佈回 Tableau Cloud。

若要讓 Tableau 應用程式在 Microsoft 365 中可用，系統管理員必須部署它並將其連線到 Tableau 站台。有關以管理員身份安裝 Tableau 應用程式的詳情，請參閱[設定適用於 Microsoft 365 的 Tableau 應用程式](https://help.tableau.com/current/online/zh-tw/teams_set_up.htm)。

附註：如果您已將 Tableau 或 Microsoft 365 中的語言設定為 Tableau 支援的語言，而不是英文（美國），您可能會看到未當地語系化的英文文字。

## 使用 Teams 應用程式

如果管理員未為您預先安裝應用程式，但已為組織部署，您可以自行安裝應用程式。若要了解如何操作，請參閱 Microsoft Teams 文件中的[將應用程式新增至 Microsoft Teams](https://support.microsoft.com/zh-tw/office/add-an-app-to-microsoft-teams-b2217706-f7ed-4e64-8e96-c413afd02f77)。

Teams 應用程式有三個索引標籤：「Tableau」、「Pulse」和「設定」。Tableau 索引標籤會顯示您新增為我的最愛的檢視。Pulse 索引標籤會顯示您追蹤的指標以及有關這些指標的見解摘要。請注意，Pulse 索引標籤僅在 Tableau Cloud 站台中顯示。「設定」索引標籤可讓您設定 Microsoft Teams 在搜尋內容時檢查的站台，若您是 Tableau 管理員，也可以新增和移除站台設定。

若您沒有任何我的最愛檢視或追蹤的指標，則不會在應用程式中看到任何內容。直接登入您的 Tableau 站台，即可將檢視新增為我的最愛並追蹤指標。有關更多資訊，請參閱[標記我的最愛](https://help.tableau.com/current/pro/desktop/zh-tw/favorites.htm)和[追蹤指標](https://help.tableau.com/current/online/zh-tw/pulse_explore_metrics.htm#follow-metrics)。雖然可以將其他類型的內容新增為我的最愛，但除了檢視之外，任何我的最愛內容都不會顯示在 Tableau 應用程式中。若要查看工作簿中的所有檢視，請將每個檢視新增至我的最愛。

### 探索 Teams 中的內容

在 Tableau 或 Pulse 索引標籤上，按一下檢視或指標的卡片，以開啟完整的互動式版本。互動式檢視或指標可讓您查看有關資料的更多詳細資訊，並根據不同的維度或時間範圍篩選資料。

#### 搜尋內容

若您知道檢視或指標的名稱，則可以在 Tableau 應用程式中搜尋。也可以在搜尋列中輸入檢視的 URL，以存取特定內容或自訂檢視。

1. 在 Tableau 或 Pulse 索引標籤上，選取搜尋圖示。
    
    ![Tableau 應用程式搜尋進入點](/tableau/current/zh-tw/online/zh-tw/Img/teams_app_search.png)
2. 輸入檢視或指標的名稱。
3. 選取檢視或指標名稱旁的「開啟」按鈕，以前往互動式版本。

#### 追蹤指標

每個指標都代表一組唯一的篩選器。篩選現有指標時，若尚未存在包含這些篩選器的指標，則會建立一個新指標。追蹤新指標，即可在 Pulse 索引標籤和見解摘要中查看。

1. 在指標上，選取「追蹤」（訂閱此指標）圖示。
    
    ![指標上的「追蹤」圖示](/tableau/current/zh-tw/online/zh-tw/Img/teams_app_follow.png)
    
    可以透過再次選取該按鈕來取消追蹤指標。

#### 共用內容

1. 在檢視或指標上，選取「共用」圖示。
    
    ![「共用」圖示](/tableau/current/zh-tw/online/zh-tw/Img/teams_app_share.png)
2. 選取要與之共用的人員、群組聊天或管道。
3. 選取共用。

#### 切換站台

1. 在 Tableau 或 Pulse 索引標籤上，從階層連結功能表中選取站台名稱。若多個站台連線到 Tableau 應用程式，您會看到站台清單。
    
    ![站台切換選項](/tableau/current/zh-tw/online/zh-tw/Img/teams_app_switch_site.png)
2. 選取要切換到的站台。

### 將 Tableau 內容新增至管道和會議

#### 在管道索引標籤中釘選內容

1. 在要釘選 Tableau 內容的管道中，選取 + 圖示以新增索引標籤。
    
    ![新增管道索引標籤選項](/tableau/current/zh-tw/online/zh-tw/Img/teams_app_channel_tab.png)
2. 從應用程式清單中選取 Tableau 應用程式。
3. 選取要釘選的內容。若要釘選自訂檢視，請選取搜尋按鈕並輸入檢視 URL。每個索引標籤可以釘選一個檢視和最多五個指標。若要釘選更多 Tableau 內容，請新增第二個索引標籤。
    
    ![要釘選的 Tableau 檢視和指標](/tableau/current/zh-tw/online/zh-tw/Img/teams_app_pin_content.png)
4. 選取「儲存」。
5. （可選）要重新命名索引標籤，請選取索引標籤上的下拉式功能表，然後選取重新命名。
    
    ![Tableau 索引標籤的重新命名選項](/tableau/current/zh-tw/online/zh-tw/Img/teams_app_rename_tab.png)

#### 將 Tableau 內容新增至會議

必須先建立會議，然後才能新增 Tableau 內容。建立會議期間無法新增協力廠商應用程式。

1. 在「行事曆」應用程式中，尋找要新增 Tableau 內容的會議，然後選取編輯。
2. 選取更多選項。
3. 從工具列中選取應用程式。
4. 從應用程式清單中選取 Tableau 應用程式。
5. 選取要釘選的內容。
6. 選取「儲存」。
7. 儲存對會議的變更。
8. 開始會議後，選取 Tableau 索引標籤。這將在側邊面板中開啟 Tableau 內容，該內容僅對您可見。
9. 在側邊面板上，選取「共用至展示區域」按鈕。這會讓內容對會議中的其他人可見。請注意，您共用的內容會以您所看到的方式向其他人顯示，類似於螢幕共用的工作方式。如果資料有列層級安全性，則會議中的每個人都可以看到您的資料檢視。

### 在訊息中共用 Tableau 內容

若您知道檢視或指標的 URL，則可以透過將 URL 貼上到訊息中來快速共用該內容。Tableau 訊息擴充功能會將連結轉換為一張卡片，其中顯示內容標題和縮圖，以及一個用於開啟完整互動式檢視或指標的按鈕。若您不知道要傳送的內容的 URL，可以搜尋要共用的內容。

1. 在訊息上，選取 +（動作和應用程式）圖示。
2. 選取 Tableau 應用程式。
3. 在 Tableau 站台中搜尋要共用的檢視或指標。
4. 選取檢視或指標。為此內容產生卡片需要一些時間。
    
    ![Teams 訊息中的指標卡片](/tableau/current/zh-tw/online/zh-tw/Img/teams_app_metric.png)
5. 傳送訊息。

### 接收 Tableau Pulse 摘要與通知

若在 Tableau Pulse 中追蹤指標，會收到有關這些指標的摘要，以及這些指標的任何通知。這些摘要與通知會透過 Tableau 應用程式以聊天訊息傳送，這些訊息也會顯示在 Tableau 應用程式的「活動」索引標籤中。

可以在 Tableau Cloud 站台上設定 Tableau Pulse 摘要，而不是在 Teams 應用程式中。Tableau 站台的設定會延續到接收摘要的所有管道。

- 若要對摘要中的指標進行排序，請參閱[自訂首頁和摘要](https://help.tableau.com/current/online/zh-tw/pulse_explore_metrics.htm#Grouping)。
- 若要調整摘要的頻率、在摘要中僅顯示我的最愛指標或關閉摘要，請參閱[管理 Tableau Pulse 摘要](https://help.tableau.com/current/online/zh-tw/pulse_explore_metrics.htm#manage-digest)。
- 若要關閉特定指標的通知，請參閱[為指標關閉通知](https://help.tableau.com/current/online/zh-tw/pulse_alerts.htm#turn-off)。

摘要最多包含 10 個您追蹤的指標。若您追蹤的指標超過 10 個，請前往 Tableau 應用程式中的 Pulse 索引標籤，以查看您的所有指標。

## 使用 Word 和 PowerPoint 增益集

Tableau 增益集會出現在 Microsoft Word 和 PowerPoint 的「首頁」索引標籤上。若要瞭解如何存取增益集，請參閱 Microsoft 文件中的[開始使用 Office 增益集](https://support.microsoft.com/zh-tw/office/start-using-your-office-add-in-82e665c4-6700-4b56-a3f3-ef5441996862)。請注意，若要使用 Tableau 應用程式，您的 Microsoft 365 系統管理員必須先部署它並將其連線到 Tableau 站台。

### 將視覺效果或指標新增至文件和投影片

使用 Tableau 增益集，可以將視覺效果或指標的影像快照新增至文件和投影片。請注意，Tableau Pulse 指標僅適用於 Tableau Cloud。

這些影像顯示新增時間和新增影像的使用者，並且影像連結到 Tableau Cloud 或 Tableau Server 中的內容。影像對於所有使用者都是相同的，因此，如果資料套用列層級安全性，則影像會顯示特定於新增影像的使用者的資料檢視。如果其他使用者在 Tableau Cloud 或 Tableau Server 中開啟影像連結，這些使用者將看到已套用其認證的互動式檢視或指標。

1. 從「首頁」索引標籤中，選取 Tableau 增益集。
2. 選取插入視覺效果影像或插入 Pulse 影像。
    
    ![插入 Microsoft 365 增益集的視覺效果或指標選項](/tableau/current/zh-tw/online/zh-tw/Img/microsoft_365_add_in.png)
3. 搜尋要新增的檢視或指標的名稱，或從最喜歡的檢視或追蹤的指標中進行選取。
4. 在檢視或指標的預覽中，選取「插入影像」。

如果有要新增內容的 Tableau 站台 URL，則可以改為選擇「從 URL 插入內容」。

#### 使用自訂檢視顯示篩選的資料

若要新增經篩選的資料檢視，請插入自訂檢視。

1. 在 Tableau Server 或 Tableau Cloud 中開啟檢視。
2. 篩選檢視以顯示要包括在快照中的資料，然後建立自訂檢視。有關詳情，請參閱[使用自訂檢視](https://help.tableau.com/current/server/zh-tw/customview.htm)。
3. 在 Word 或 PowerPoint 中開啟 Tableau 增益集。
4. 選取「從 URL 插入內容」，然後貼上自訂檢視的 URL。

### 重新整理視覺效果或指標

影像是在新增影像時拍攝的快照。如果影像不再代表最新資料，請重新整理它。

1. 從「首頁」索引標籤中，選取 Tableau 增益集。
2. 選取重新整理資料。Tableau 增益集可識別文件或投影片中的所有 Tableau 影像。
3. 選取要重新整理的內容，然後選取重新整理選取內容。

## 使用 Excel 增益集

可使用適用於 Microsoft Excel 的 Tableau 增益集在 Tableau 與工作簿之間移動資料。可以將資料從 Tableau 檢視與已發佈資料來源提取到工作表、隨需重新整理，並將 Excel 資料發佈回 Tableau Cloud。

增益集會出現在 Microsoft Excel 的「首頁」索引標籤中，並在工作窗格中開啟，方式與 Word 和 PowerPoint 增益集相同。

附註：Tableau Cloud 支援將資料匯入 Excel 及發佈 Excel 資料。Tableau Server 不支援從 Excel 發佈到 Tableau Cloud。

要開始使用，請在「首頁」索引標籤上選取 Tableau 增益集，選擇您的 Tableau 站台，然後選擇要從 Tableau 匯入資料，還是將您的 Excel 資料匯出至 Tableau Cloud。

### 從 Tableau 匯入資料

1. 開啟 Excel，並在「首頁」索引標籤上選取 Tableau 增益集以開啟工作窗格。
2. 選擇您的 Tableau 站台。
3. 選擇資料來源類型。

有兩種匯入路徑：

**已發佈資料來源匯入**提供具有欄位選取和彙總控制項的完整查詢建置器。

**Tableau 檢視與 URL 匯入**按原樣引入資料，無需額外篩選。

#### 從工作表或檢視

1. 按名稱搜尋或貼上 URL。
2. 預覽資料。
3. 選擇要匯入的列。

匯入須遵守標準 Excel 工作表限制。會截斷超過該限制的資料。有關 Excel 工作表限制的詳細資訊，請參閱 [Excel 規格與限制。](https://support.microsoft.com/zh-tw/excel/excel-specifications-and-limits)

列選項包括：

- 自動調整至容量上限 - 最多填滿至標準 Excel 工作表的限制。
- 前 N 列
- 最後 N 列

**附註**：儀表板僅公開其第一個工作表以供匯入。要匯入具體工作表，請改為直接瀏覽到該工作表。

#### 從 URL

1. 貼上 URL 並選取「搜尋」。
2. 預覽資料，然後選取「從 Tableau 匯入資料」。
3. 選取「確定」以確認。

#### 從已發佈資料來源

1. 確認來源已標記為「`Excel`」。僅顯示已標記的來源。
2. 挑選該來源並選取「建置新查詢」。
3. 使用欄位選取器選取欄位（「全選」或「全不選」）。
4. 也可以選取「分解資料」以取得列層級詳細資料。這可能需要一段時間或導致逾時，且一旦套用彙總，分解便不再可用。
5. 視需要調整欄位類型與彙總。
6. 選取「設定匯入」。
7. 預覽，然後選取「從 Tableau 匯入資料」。

大型欄位集可能會觸發截斷警告。如果出現這種情況，請建立較小的已發佈資料來源，其中僅包含您需要的欄位。

#### 管理大型匯入

由於標準 Excel 限制適用範圍廣泛，請在 Tableau 中篩選欄位、修剪欄位，或使用彙總而非列層級詳細資料，以維持在限制範圍內。

除非先選擇解除彙總，否則度量會根據您在欄位選擇器中的選取套用預設彙總。

大型資料集會以增量分段方式重新整理，而非透過單一大型要求，藉此避免逾時；進度會顯示在工作窗格中。若查詢執行時間超過 30 秒，則會出現通知，並且該流程會在背景繼續進行。

### 重新整理資料

- 從增益集功能表中選擇「更新資料」。
- 選取要重新整理的項目。
- 為重新整理後的資料選取目的地。可以選擇「在新工作表中重新整理」，或 「在目前工作表中重新整理」，這會覆寫您的資料。
- 選取重新整理資料。

每次重新整理的結果（使用者、時間戳記和狀態）都會顯示在增益集工作窗格中。

### 將 Excel 資料匯出到 Tableau Cloud

將 Excel 資料匯出至 Tableau Cloud 時，會依賴 Explore in Tableau API 以您的工作表資料預先載入 Web 製作工作階段。

1. 在 Excel 中開啟增益集。
2. 選擇您的 Tableau Cloud 站台。
3. 選取「匯出資料」
4. 選取要匯出的工作表，然後選取「匯出到 Tableau Cloud」。
5. 要完成匯出流程，請選取「在 Tableau Cloud 上檢視資料」，以在 Tableau Cloud 中檢閱資料。
6. 在 Tableau Cloud 中，選取「發佈」以儲存您的新工作簿。

**附註**：Excel 中的樞紐分析表、合併的儲存格和影像與 Tableau Cloud 不相容。不相容的內容會顯示為灰色，並會阻止匯出，直到您將其移除為止。

#### 共用注意事項

共用包含內嵌 Tableau 內容的工作簿不會繼承 Tableau 權限。每個想要重新整理 Tableau 影像或重新匯入資料的使用者都必須對相關資料來源或檢視具有適當的權限。無論是否已共用工作簿，底層 Tableau 資料權限始終適用。
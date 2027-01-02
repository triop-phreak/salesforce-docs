---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95a94d466ca5f7f761885e75bf752737ee375c2b3800217a6bb4f551354334f0
title: 建立儀表板
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/dashboards_create.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/dashboards_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a0a2c8b163b1face01879c13bbd516ca744ed966584c7de0d4be766df147b5f5
description: Create a dashboard by combining sheets, adding objects, and setting interactivity.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 建立儀表板

建立一個或多個工作表後，您可以將它們組合在儀表板中、新增交互性等等。有關此流程的逐步示範，請觀看[在 Tableau Desktop中建置儀表板](https://www.tableau.com/zh-tw/node/106947?playlist=509089)訓練影片（4 分鐘）。

**提示：**若要快速啟動並執行，請參閱[使用加速器快速視覺化資料](https://help.tableau.com/current/public/desktop/zh-tw/accelerators.htm)。

如需相關資源和影片，請參閱[在 Tableau Desktop 中建置儀表板](https://www.tableau.com/zh-tw/node/106947?playlist=509089)。

## 建立儀表板，並新增或更換工作表

儀表板的建立方式與新工作表的建立方式大致相同。

1. 在工作簿的底部，按一下 \[新建儀表板\] 圖示：
    
    ![「新增儀表板」圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/web_author_new_dashboard_icon.png)
2. 從左側的 \[工作表\] 清單中，將檢視拖曳至右側的儀表板。
    
    ![突出顯示「預測」工作表的視覺效果，並有一個箭頭指示可以將其拖曳到檢視中。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dashboard_create.png)
3. 若要替換工作表，在右側的儀表板中選取它。在左側的工作表清單上，將滑鼠指針暫留在替換工作表上，然後按一下 \[切換工作表\] 按鈕。
    
    ![在 Tableau 儀表板中交換工作表的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dashboard_swap_sheets.png)
    
    **附註：**替換工作表時，Tableau 會保留任何填補、邊界或背景顏色。但是，如果內容差異明顯，則可能需要調整工作表大小。您也可能需要刪除特定於之前工作表的儀表板項目（例如篩選條件），這些項目將變為空白。

## 新增交互功能  

您可以新增交互功能至儀表板以增強使用者的資料見解。請嘗試下列技巧：

- 在工作表的上角，啟用 \[用作篩選條件\] 選項，以將工作表中所選標記用作儀表板中其他工作表的篩選條件。
    
    ![Tableau Cloud 中的美國東北部地圖，其中各州以藍色和橙色進行顏色編碼，並提供用作篩選器的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/action_dashboards4_web.png)
- 在 Tableau Desktop 中製作時，可以新增動作，以將多個工作表用作篩選器，從一個工作表瀏覽至另一個工作表，顯示網頁等。有關詳情，請參閱[動作和儀表板](https://help.tableau.com/current/public/desktop/zh-tw/actions_dashboards.htm)。

## 新增儀表板窗格物件並設定其選項  

除工作表之外，您還可以新增能夠提高視覺吸引力和互動性的儀表板物件。以下是關於每種類型的指導：

- 水平和垂直物件提供在使用者與物件互動時讓您將相關物件分組到一起並微調儀表板重新調整大小方式的[版面配置容器](https://help.tableau.com/current/public/desktop/zh-tw/dashboards_refine.htm#Use_a_layout_container)。
- 「文字」物件可以提供標題、詮釋和其他資訊。
    
    **附註：**支援文字方塊中即時超連結的 RTF 格式設定僅在 Web 上受支援。
- 影像物件將新增至儀表板的視覺效果，您可以將其連結至特定的目標 URL。（雖然「網頁」物件也可以用於影像，但它們更適合用於完整的網頁。「影像」物件提供特定於影像的擬合、鏈接和替代文字選項。）
- 網頁物件在儀表板的內容中顯示目標頁面。確保檢閱[這些 Web 安全性選項](#Be_security-savvy)，並且請注意，某些網頁不允許嵌入自身 — Google 就是這樣。
    
    **附註**：出於安全原因，Tableau 管理員可能會阻止「網頁」物件和「影像」物件顯示目標 URL。
- 空白物件可協助您調整儀表板項目之間的間距。
- 「巡覽」物件可讓您的受眾從一個儀表板窗格巡覽至另一個儀表板窗格，或巡覽至其他工作表或本文。您可以顯示文字或影像，以便為使用者指出按鈕的目的地、指定自訂邊界和背景色彩，並提供資訊性工具提示。
- 「下載」物件可讓您的受眾快速建立整個儀表板的 PDF 檔案、PowerPoint 投影片或 PNG 影像，或選定工作表的交叉表。格式設定選項和「巡覽」物件類似。
    
    **附註：**交叉表只有在發佈至 Tableau Cloud 或 Tableau Server 之後才可以下載。
- [擴展程式](https://help.tableau.com/current/public/desktop/zh-tw/dashboard_extensions.htm)物件使您能向儀表板中新增獨特的功能，或直接將它們與 Tableau 外部的應用程式集成。
- [Pulse 指標](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#dashboard-object)物件可讓您將現有的指標卡內嵌到儀表板中。可以新增的指標會連線到工作簿使用的相同已發佈資料來源。

### 新增一個對象

從左側的「物件」部分，將項目拖曳至右側的儀表板：

![顯示如何將在儀表板中新增網頁的箭頭。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dashboard_object_drag1.png)

### 複製物件

可以在當前儀表板內或從其他工作表和檔案中的儀表板複製和貼上物件。甚至可以在 Tableau Desktop 和 Web 瀏覽器中的 Tableau 之間複製物件。

但是不能複製以下物件：

- 儀表板中的工作表
- 依賴於特定工作表的項目，例如篩選器、參數和圖例
- 配置容器中有無法複製的東西，比如工作表或篩選器
- 裝置配置上的物件
- 儀表板窗格標題

**提示：**除了下面描述的功能表命令之外，還可以使用標準鍵盤快捷鍵在作業系統上進行複製和貼上。

1. 選擇一個儀表板物件，然後從物件功能表中選取「複製儀表板項目」。或者從主功能表中，選取「儀表板」\>「複製選取的儀表板項目」。
    
    ![展開的儀表板物件內容功能表，並選取了「複製儀表板項目」選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dashboard_copy_object.png)
2. 前往要貼上物件的儀表板。然後在儀表板的左上角選取要貼上的任何內容，或選取要貼到旁邊的現有項目。
3. 在 Tableau Desktop 中，選擇檔案 > 貼上。在瀏覽器中，選取「編輯」\>「貼上」或使用鍵盤快捷鍵貼上。
4. 該物件貼在儀表板或所選物件左上角下方和右側 10 個像素處。要移動貼上的物件，請拖曳頂部把手。
    
    ![複製或移動儀表板中突出顯示的欄位。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dashboard_copy_move.png)

**附註：**複製的顯示/隱藏按鈕可能針對原始物件或被停用。有關如何修復的詳細說明，請參閱[按一下按鈕以顯示和隱藏物件](#Show)。

### 設定物件的選項

按一下物件以選取它。然後按一下上方角落的箭頭以開啟捷徑功能表。（功能表選項會視物件而不同。)

![視覺效果儀表板上的內容功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/ds-editobject.gif)

### 影像物件的詳細選項

使用影像物件，可以將影像檔案插入儀表板，或連結到發佈在 Web 上的影像。在任何一種情況下，都可以指定按一下影像時打開的URL，新增交互功能到儀表板上。

**附註：**基於 Web 影像的 URL 需要 HTTPS 首碼，以提高安全性。對於帶有其他首碼的影像 URL，請使用網頁物件。  
出於安全原因，Tableau 會封鎖載入包含指令碼的 SVG 檔案。若影像物件包含指令碼，請從 SVG 檔案中移除指令碼，或以其他格式（如 .png 或 .jpeg）儲存影像。

1. 從左側的「物件」部份，將「影像」物件拖曳至右側的儀表板。或者，在儀表板現有的「影像」物件上，按一下右上角彈出的功能表，然後選擇 「編輯影像」 。
2. 按一下 「插入影像檔案」 將影像檔案嵌入工作簿中，或按一下 「鏈接影像」 鏈接到網路基礎影像。
    
    在以下情況，請考慮鏈接到網路基礎影像：
    
    - 影像非常大，您的儀表板對象會在瀏覽器中查看。（與網絡基礎影像不同，每次開啟工作表時都必須下載插入的影像，這會降低性能。）
    - 影像是 GIF 動畫檔案。（插入的影像不支援動畫 GIF。）

![編輯影像物件對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dashboard_web_image.png)

4. 如果要插入影像，請按一下 「選擇」 來選擇檔案。如果要鏈接影像，請輸入它的 URL。
5. 設置剩餘影像擬合、URL 鏈接和替代文字選項。（在螢幕閱讀應用程式中使用替代文字描述影像，來提高無障礙程度。）

### 「巡覽」和「下載」物件的詳細選項

「巡覽」和「下載」物件具有多個唯一的選項，可幫助您直觀地指示巡覽的目的地或檔案格式。

![與美國地圖重疊的儀表板文字按鈕範例，其中包含以下文字：開啟航班延誤即。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dashboard_button_text.png)

巡覽按鈕將文字用於按鈕樣式

1. 在物件的上方角落，按一下物件功能表，並選取「編輯按鈕」。
    
    ![已展開的按鈕功能表並選取「編輯」按鈕選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dashboard_button_edit.png)
2. 執行以下操作之一：
    - 從 \[巡覽至\] 功能表中，在當前儀表板之外選取工作表。
    - 從「匯出到」功能表中，選擇檔案格式。
3. 為 \[按鈕樣式\] 選取影像或文字，指定您要顯示的影像或文字，然後設定相關的格式選項。
4. 對於 \[工具提示文字\]，新增當檢視器將滑鼠指針暫留在按鈕上時顯示的解釋性文字。此文字是可選的，通常最好與影像按鈕一起使用。（例如，您可以輸入「Open Sales viz」來闡明顯示為微型銷售圖表之巡覽按鈕的目的地。）

**附註：**檢視已發布的儀表板窗格時，只需按一下按鈕即可巡覽或匯出。不過製作儀表板窗格時，您必須使用 Alt 鍵 + 按一下 (Windows) 或 Option 鍵 + 按一下 (macOS)。

### 按一下按鈕以顯示和隱藏物件

顯示/隱藏按鈕允許儀表板檢視器切換儀表板物件的可見性，僅在必要時顯示它們。

#### 隱藏的物件如何影響排版

隱藏浮動物件後，它只會顯示其下方的所有對象。要暫時隱藏篩選器浮動群組以顯示視覺效果的更多內容時，「顯示/隱藏」 按鈕尤其實用。

![隱藏浮動儀表板容器以顯示更多視覺效果內容。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dashboard_showhide.png)

隱藏平舖物件時，結果取決於排版層次結構中物件的級別。

- 在大多數情況下，您會想將打算隱藏的物件放置在「水平」或「垂直」配置容器中，因為隱藏的物件空間將由容器中其他物件所填補。
- 相比之下，在排版層次結構最頂層的「平鋪」配置容器中，隱藏的物件在後面留有空白空間。

#### 添加並配置「顯示」/「隱藏」按鈕

1. 選擇一個儀表板物件。
2. 在物件上方邊角的快顯功能表中，選取 \[新增顯示/隱藏按鈕\]。
    
    ![含選項「新增顯示/隱藏按鈕」的儀表板容器內容功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dashboard_showhide_add.png)
3. 從按鈕功能表中，選擇 \[編輯按鈕\]。
    
    ![含「編輯」按鈕選項的內容功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dashboard_showhide_edit.png)
4. 設定這些選項：

- \[要顯示/隱藏的儀表板項目\] 會指定目標物件。（物件一次只能是單一 \[顯示/隱藏\] 按鈕的目標。如果要以另其他具有 \[顯示/隱藏\] 按鈕的物件做為目標，請選擇 \[無\]。）
- \[按鈕樣式\] 會指定按鈕要顯示影像或文字。
- \[按鈕外觀\] 會指定在項目同時顯示及隱藏時的按鈕外觀。按一下 \[顯示的項目\] 及 \[隱藏的項目\]，選擇每個狀態的不同影像或文字。
- \[工具提示文字\] 會提供當檢視者停留在按鈕上方時出現的說明文字。（例如，若是含有篩選器功能表的容器，您可以輸入「顯示或隱藏篩選器」。）

6. 如有必要，請將按鈕拖曳至不同位置，或調整成更適合版面配置的大小。

**附註：**檢視已發佈的儀表板時，只要按一下 \[顯示/隱藏\] 按鈕即可切換是否顯示物件。不過製作儀表板窗格時，您必須使用 Alt 鍵 + 按一下 (Windows) 或 Option 鍵 + 按一下 (macOS)。

### 網頁物件安全性

如果儀表板包含網頁物件，可以通過執行以下操作來最佳化安全性。

#### 盡可能使用 HTTPS 協定

在您的 URL 中使用 HTTPS (https://) 是一種最佳作法。這將確保對您的儀表板到網頁的連線進行加密。另外，如果 Tableau Server 執行的是 HTTPS，並且您在 URL 中使用 HTTP，則使用者的瀏覽器將無法顯示 URL 指向的網頁。如果未指定協議，則使用 HTTP。

#### 網頁物件的安全性選項（僅限 Tableau Desktop）

選擇「説明」\>「設定與效能」\>「設定儀表板窗格 Web 檢視安全性」，然後設定以下的選項。（在某些組織中，這些選項由 Tableau 管理員在所有電腦上控制）。

附註：您對於這些安全選項所做的任何變更都適用於現有和新建的網頁物件。

- **啟用 JavaScript** 在 Web 檢視中啟用 JavaScript 支援。清除此選項可能會導致某些需要 JavaScript 的網頁在儀表板中工作不正常。
- **啟用外掛程式** 啟用網頁使用的任何外掛程式，例如 Adobe Flash 或 QuickTime 播放機。
- **阻止彈出視窗** 如果選取此選項，則會阻止快顯視窗。
- **允許 URL 暫留動作** 允許 URL 暫留動作有關詳情，請參閱 [URL 動作](https://help.tableau.com/current/public/desktop/zh-tw/actions_url.htm)。
- **啟用網頁物件和網頁影像**允許在「網頁」和「影像」物件中顯示目標 URL。如果取消選取此選項，則會在儀表板中保留連結到網頁的「網頁」物件和「影像」物件，但不顯示任何內容。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 33b5ee822dace9842537f207788b40f6bd495700e7b4016004acbc6caf0de125
title: Web 製作和 Tableau Desktop 功能比較
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/server_desktop_web_edit_differences.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/server_desktop_web_edit_differences.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 20ba893f814d1eab721be8de340d6eafe3f320f5eada3f09b6cd87bc5a863763
description: Compare web authoring and Tableau Desktop authoring features.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# Web 製作和 Tableau Desktop 功能比較

對於熟悉 Tableau Desktop 但不熟悉 Tableau Server 和 Tableau Cloud 中的 Web 製作環境的任何人，本主題將簡要介紹以 Tableau Desktop 中的類似用法使用的 Web 功能。它還列出了兩種環境之間的一些根本區別。

**附註：**本主題匯總核心製作功能，並不涵蓋桌面與 Web 環境之間的每個差異。  

## 版本所列功能

有關要新增到每個版本的最新 Web 編輯功能的清單，請參閱 [Tableau Desktop 和 Web 製作版本說明](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#whatsnew_desktop.htm)以及 [Tableau Cloud 版本說明](https://help.tableau.com/current/online/zh-tw/whatsnew_online.htm)中的 Web 製作部分，或者查看[版本導覽](https://public.tableau.com/views/ReleaseNavigator-V21/FeaturesInVersionDash?:language=zh-TW&:display_count=n&:origin=viz_share_link)視覺效果，以按版本篩選和比較變更。

## Web 製作的一般差異

- 您的製作能力由您的授權層級確定。有關每個授權層級您可執行的操作的概述，請參閱[我可以使用 Tableau 網站執行什麼操作？](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#web_author_overview.htm)

- 您可以用滑鼠右鍵在檢視的欄位存取功能表動作，但並非工作區的所有項目皆能存取。
- Web 製作和 Tableau Desktop 的鍵盤快速鍵不同。有關 Web 製作鍵盤快速鍵的清單，請參閱 [Web 製作的鍵盤快速鍵](https://help.tableau.com/current/pro/desktop/zh-tw/shortcut.htm#Shortcuts_webauth)。

## Web 製作功能

在 Web 環境中，您可以連線到資料，並依據這些資料來源或透過 Tableau Desktop 發佈的資料建立工作簿。您可以編輯在 Web 上建立或透過 Tableau Desktop 發佈的檢視。

管理員可以在站台層級設定使用者可以擁有的 Web 製作功能。Explorer 可以編輯工作簿、從已發佈資料來源建立新工作簿、連線到已發佈資料來源，以及建立和編輯檢視、儀表板和故事。Creator 具有相同的功能，但還可以建立新工作簿、連線到 Web 上的資料，並使用「資料問答」和（在 Tableau Cloud 中）儀表板樣板快速深入分析。

### 資料管理

- **Creator**：連線到資料來源、上傳檔案（文字、excel 和 Tableau 工作簿），或對某些資料來源使用預建置的 Dashboard Starter 範本。有關詳情，請參閱 [Creator：在 Web 上連線到資料](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#creator_connect.htm)。
- **Creator**：在 Web 上的「資料來源」頁面中準備資料。有關詳情，請參閱 [Creator：在 Web 上準備資料](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#creator_data_prep.htm)。
    
    **附註：**在 Web 上製作資料時，可在「資料來源」頁面中檢視的列數存在限制（由瀏覽器確定）：
    
    - Internet Explorer：10,000 列
    - 其他瀏覽器：100,000 列
    
    （與瀏覽器無關）在 Web 上可在「資料來源」頁面中檢視的記錄總數（列數乘欄數）為 **300 萬**條。

- 當連線某些資料來源時執行初始SQL
- 為資料建立關聯，以便合併多個表的資料
- 聯接同一資料來源的不同表中的資料，或聯接使用多連線資料來源的不同資料庫中的資料
- 新增一個聯結計算
- 合併資料
- 對資料進行透視
- 複製網格中的值（Ctrl+C，或在 Mac 上按 Command-C）
- [編輯資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/howto_connect.htm)
- 使用資料解譯器清理資料
- 創建一個客戶 SQL 查詢

- **Explorer**：連線到發佈的資料來源。

- 混合發佈的資料來源。
- 將資料來源（嵌入在已發佈的工作簿中）另存新檔為單獨的已發佈資料來源。
- 變更檢視中的度量彙總。變更「資料」空格中的預設度量彙總。
- 在架構中搜尋欄位。
- 複製、隱藏或重新命名欄位。
- 變更欄位的資料類型。
- 將度量轉換為維度或反之。
- 將離散欄位轉換為連續欄位或反之。此選項可用於度量和日期維度。
- 為欄位指派地理角色。
- 為維度成員建立別名。
- 建立和編輯群組。
- 建立和編輯集（條件集不可用）
- 建立、編輯和移除參數。Web 不支援為參數格式化數字和日期，以及新增註解。

### 分析

- 在工作簿中建立、編輯、重新命名、複製和清除工作表（檢視、儀表板和故事）。
- 使用[「資料問答」(Ask Data)](https://help.tableau.com/current/pro/desktop/zh-tw/ask_data.htm)自動建立檢視。
- 使用[資料詮釋](https://help.tableau.com/current/pro/desktop/zh-tw/explain_data.htm)自動建立檢視。
- 使用架構搜尋在「資料」窗格中搜尋欄位
- 將欄位拖到檢視、列、欄和**「標記」**卡中的不同標記類型。
- 使用**「顯示」**建立檢視。另外，從「資料」窗格選取感興趣的欄位並拖曳至檢視區域，以自動建立「顯示」檢視。
- 檢視基礎資料（透過工具提示）。
- 工具提示內部視覺效果可在 Web 檢視中工作，但必須在 Tableau Desktop 中設定。[工具提示內部視覺效果工作表可以隱藏](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#viz_in_tooltip.htm#Hide)，用相同的方式也可以隱藏故事或儀表板中使用的工作表。
- [動作](https://help.tableau.com/current/pro/desktop/zh-tw/actions.htm)可在 Web 檢視中運作，但必須在 Tableau Desktop 中設定。
- 建立和編輯計算欄位。
- 利用連續的度量建立資料桶，並編輯資料桶。
- 建立和編輯表計算，並使用快速表計算。
- 建立集合和顯示集合控制項。（請注意，不能在 Web 製作中從多維資料集資料來源建立集合。）
- 使用**「分析」**窗格將輔助線、趨勢線和其他物件拖到檢視中。編輯輔助線、趨勢線和區間。在連續軸上建立和設定參考分佈。Web 不支援新增叢集，以及新增和修改預測。
- 透過以下方法來建立群組：在檢視中選取標記，然後在該選取的工具提示中按一下「群組成員」（迴紋針圖示）。您也可以在「資料」窗格中編輯現有群組。
- 透過將一個維度拖到「資料」窗格中的另一個維度上來建立階層。**附註：**當欄位已在資料夾中群組時，您無法建立階層。
- 變更用於與地圖交互的選項，包括啟用或停用平移和縮放，或顯示地圖搜尋、檢視工具列或地圖比例。使用者還可以對應單位。
- 在檢視中上鑽查詢和向下切入查詢連續的層次結構。在具有連續層次結構的檢視中，將滑鼠暫留在連續軸上的標題附近以顯示 + 和 - 控制項。按一下以向下或向上鑽取。
- 顯示標籤、總計和小計。
- 顯示、隱藏和格式化標記標籤
- 顯示和隱藏標題和說明。
- 顯示和隱藏篩選器和反白顯示工具卡。
- 在檢視中顯示、隱藏標題和調整標題大小。
- 交換 X 和 Y 軸。調整檢視中軸的大小。
- 變更檢視大小。
- 顯示和隱藏任何檢視或儀表板的檢視工具列。
- 將工作表複製成一個交叉表檢視。

### 篩選和排序

- 使用資料反白顯示。
- 新增、編輯和移除篩選器，以及編輯篩選器控制項版面配置。
    
    **附註**：在 Tableau Cloud 或 Tableau Server 上製作資料時可以篩選的結果數量有限制。僅傳回前 100 個結果，以限制使用者在伺服器上載入大型網域時對效能的影響。
- 跨發佈的資料來源進行篩選。
- 將篩選器套用於多個工作表
- 建立內容篩選條件（「篩選條件」架中的「新增到內容」選項）和相依篩選條件（檢視中顯示之篩選條件控制項中的「僅限相關值」選項）。
- 在檢視中對總計應用表計算篩選器。
- 顯示隱藏欄位並從檢視中排除或刪除欄位。
- 按照昇冪或降冪順序對檢視中的欄位排序。透過在「列」或「欄」架中以右鍵按一下維度來存取「排序」對話方塊。在每個區的上下文內對維度值進行嵌入排序。
- 拖放標題可在檢視中建立自訂排序順序。

### 格式設定

- 調整列標題的寬度和欄標題的高度。
- 編輯工作簿格式，包括設定行的格式。
- 編輯工作表和儀表板標題。
- 編輯軸（在檢視中按兩下軸）。其他可用選項：**使雙軸同步**、清除軸範圍（**重設**）以及刻度線設定。在欄位上下文菜單中啟用或停用**「雙軸」**（在「列」或「欄」架上按兩下度量欄位）。對數刻度可以為正值或對稱（包括 0 和負值）。
- 編輯數位格式（小數位數、百分比、千位元分隔符號、單位和貨幣）。
- 建立、編輯、移動並調整點、標記和區域註釋以及調整大小。
- 新增和編輯儀表板物件，包括：水平和垂直版面配置容器、文字、圖像、導覽按鈕、網頁連結和儀表板擴展程式。
- 建立透明工作表背景（將背景色彩設定為「無」）。將透明工作表與透明篩選器、螢光筆和參數組合起來。
- 變更調色盤。對於分類欄位，可以為資料專案指派特定色彩和自訂色彩（使用十六進位代碼）。對於連續欄位，可以（使用十六進位代碼）為開始和結束色彩設定自訂色彩。
- 建立、重新排列和預覽裝置特定的儀表板版面配置
- 設定儀表板項的確切大小、位置和間距。
- 在儀表板中的項週圍新增填充、邊框和背景色彩。
- 在地圖檢視中選取背景地圖。
- 按度量顯示圖例。如果您為檢視中的度量建立單獨的色彩圖例，Tableau 將為每個新的色彩圖例指派預設調色盤。要變更每個度量的色彩圖例，請按一下色彩圖例上的下拉箭頭以開啟「編輯色彩」對話方塊，然後選取要使用的調色盤。有關更多詳細資料，請參閱[按度量顯示圖例](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#view_parts.htm#LegendsPerMeasure)。

## 相關主題

[我可以使用 Tableau 網站做些什麼？](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#web_author_overview.htm)

[設定網站的 Web 製作存取權限](https://help.tableau.com/current/server/zh-tw/web_author_enable.htm)

[Web 製作入門](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#getstarted_web_authoring.htm)

[Creator：連線到 Web 上的資料](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#creator_connect.htm)

[Creator：在 Web 上準備資料](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#creator_data_prep.htm)

[在 Web 上組建檢視](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#web_author_build_view.htm)

[授權 Web 編輯、儲存和下載權限](https://help.tableau.com/current/server/zh-tw/web_author_who.htm)
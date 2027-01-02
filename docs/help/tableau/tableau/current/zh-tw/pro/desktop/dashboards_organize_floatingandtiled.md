---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fbb230a95bc6ac9d2fa4a39c2d59e2aa80351e40a65a586d7fd4201276e5df7a
title: 設定儀表板大小和版面配置
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/dashboards_organize_floatingandtiled.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/dashboards_organize_floatingandtiled.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72e5ac69c9fb2f5e8847b0a317bb58ae5c20a0b8e3aecbefec79d7831004a343
description: Size and lay out a dashboard using fixed sizing and floating or tiled layout containers.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 設定儀表板大小和版面配置

建立儀表板後，可以調整其大小並對其進行重新組織，以更好地為使用者服務。

要瞭解有關儀表板物件樣式選項的更多資訊，請參閱[設定儀表板物件的格式。](https://help.tableau.com/current/pro/desktop/zh-tw/Formatting_Dashboard_Objects.htm)

## 控制總體儀表板大小

最佳做法是從設定大小開始，以便任何版面配置工作都以正確的大小開始。

### 儀表板大小選項

<table><colgroup><col style="width: 20%;"><col style="width: 80%;"></colgroup><tbody><tr><td style="text-align: center;vertical-align: middle;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;"><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/dashboard_sizing_fixedsize.jpg" alt="用於固定容器大小的儀表板設定。"></td><td style="text-align: center;"><p style="text-align: left; vertical-align: middle"><strong>固定大小（預設值）</strong>：不管用於顯示儀表板的視窗的大小如何，儀表板保持相同大小。如果儀表板比視窗大，儀表板將變為可滾動。可以從預設大小中選擇或指定自訂大小。</p><p style="text-align: left;">固定大小的儀表板可讓您指定儀表板上內容的確切位置和位置，若有浮動物件，這將很有用。</p><p style="text-align: left;">使用固定大小的已發佈儀表板的載入速度可能更快，因為它們更有可能使用伺服器上的快取版本。有關其他效能提示，請參閱<a href="https://help.tableau.com/current/pro/desktop/zh-tw/performance_tips.htm" class="xref">優化工作簿效能</a>。</p></td></tr><tr><td style="text-align: center;vertical-align: middle;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;"><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/dashboard_sizing_range.jpg" alt="儀表板大小範圍。"></td><td style="vertical-align: middle"><p><strong>範圍</strong>：儀表板在指定的最小和最大大小之間縮放。如果用於顯示儀表板的視窗比最小大小要小，則會顯示捲軸。如果該視窗比最大大小要大，則會顯示空白。</p><p>當您針對需要相同內容並具有類似形狀的兩種不同顯示大小（例如小瀏覽器視窗和中等大小瀏覽器視窗）進行設計時，請使用此設定。範圍也適用於具有垂直版面配置的行動儀表板。（允許針對不同的行動裝置寬度變更寬度，但對於垂直捲動，高度是固定的。）</p></td></tr><tr><td style="text-align: center;vertical-align: middle;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;"><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/dashboard_sizing_automatic_115x112.jpg" style="width: 115;height: 112;" alt="儀表板設定自動調整大小以填滿視窗。"></td><td style="vertical-align: middle"><p><strong>自動</strong>：儀表板會自動調整大小以填充用於顯示儀表板的視窗。</p><p>如果希望 Tableau 處理任何大小調整操作，請使用此設定。為取得最佳效果，請使用平鋪（而不是浮動）儀表板配置。自動調整大小會導致在不同螢幕上出現不可預知的結果，因此若您不知道儀表板的使用位置，請謹慎使用此設定。</p><p>針對每個瀏覽器請求，必須重新呈現具有可變大小的儀表板，這可能會影響效能。</p></td></tr></tbody></table>

**提示：**如果使用 Tableau Desktop，請參閱[針對不同裝置類型建立儀表板窗格配置](https://help.tableau.com/current/pro/desktop/zh-tw/dashboards_dsd_create.htm)以建立針對桌上型電腦、平板電腦和行動電話優化的唯一配置。除了適應不同螢幕大小外，每種裝置配置還包含不同專案。

### 設定總體儀表板大小

- 在儀表板窗格上的大小下，選取儀表板的維度（例如桌面瀏覽器）或調整大小行為（例如固定大小）。
    
    ![用於調整桌面瀏覽器寬度和高度的選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dashboard_resize1.png)

## 使用配置容器組合專案

配置容器使您能將相關儀表板專案組合在一起，以便能快速放置這些專案。當您變更專案在容器內的大小和位置時，其他容器專案會自動調整。配置容器也可用於格式設定。

### 配置容器類型

水準配置容器調整它所包含的檢視和物件的寬度；垂直配置容器調整高度。

<table><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><td><p><b>水準配置容器</b></p><p>這兩個檢視排列在水平版面配置容器中。 <br><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/dashboard_layout_containers_horizontal.jpg" alt="水平儀表板配置容器。"></p></td><td><p><b>垂直配置容器</b></p><p>這三個檢視堆疊在垂直版面配置容器中。 <br><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/dashboard_layout_containers_vertical.jpg" alt="垂直儀表板配置容器。"></p></td></tr></tbody></table>

### 新增配置容器

1. 在 \[儀表板\] 窗格上的 \[物件\] 下，選取 \[水準\] 或 \[垂直\] 。
2. 將容器拖到儀表板上。
    
    ![「儀表板」窗格的「物件」部分，其中突出顯示了水平和垂直選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/layout_container1.png)
3. 向配置容器中新增檢視和對象。
    
    ![將物件拖曳到視覺效果中的配置容器中。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/layout_container2_494x662.png)

### 均勻分佈設定容器項

1. 選取配置容器。若在進行選取時遇到困難，請選取容器中的單個項目，然後從其捷徑功能表中選擇選取容器。
2. 選取配置容器後，從其快顯功能表中選取 \[均勻分佈\] ：
    
    ![儀表板容器內容功能表，含均勻突出顯示的選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dashboards_layout_container_evendistr.png)
    
    版面配置容器內已有的項目會均勻排列；新增的任何項目也會如此。

### 自動調整配置容器中工作表的大小

如果將包含相關資料的多個表新增到配置容器，每當在一個工作表中選取標記時，您都可自動調整相關工作表的大小。

在此範例中，在地圖中選取一個標記時，橫條圖會更新以顯示該標記的利潤和銷售額。地圖中未選取任何標記時，它會自動擴充，以填滿版面配置容器。

<table><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td style="font-weight: bold;">選取了標記時</td><td style="font-weight: bold;">未選取時</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/layout_container_qs4.png" alt="地圖中的選定標記和顯示選定標記的利潤和銷售額的長條圖。"></td><td><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/layout_container_qs5.png" alt="沒有選定標記的地圖會自動填充配置容器。"></td></tr></tbody></table>

1. 將包含相關資料的多個工作表新增到配置容器。
2. 從要擴展的工作表的下拉式功能表中，選取 \[用作篩選器\] 。
    
    ![工作表的內容功能表，其中選取了「用作篩選器」選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/layout_container_qs3.png)
3. 選擇 \[儀表板\] \> \[動作\] ，並按兩下建立的已產生篩選器。
4. 在 \[編輯篩選動作\] 對話方塊的 \[目標工作表\] 部分，選取配置容器中的其他工作表。
5. 在未選取源工作表中的任何標記的情況下，若要控制目標工作表的大小調整方式，請選取以下選項之一：
    
    - \[顯示所有值\] 會將目標工作表恢復為其原始大小，從而顯示所有資料。
    - \[排除所有值\] 會將目標工作表折疊在其標題下，從而隱藏所有資料。

### 移除配置容器以單獨編輯其包含的專案

1. 在儀表板或 \[配置\] 窗格的 \[專案階層\] 區域中選取容器。
2. 從容器頂端的下拉式功能表中，選取 \[移除容器\] 。

## 平鋪或浮動放置儀表板專案

### 平鋪配置與浮動配置

您放在儀表板上的每個物件、配置容器和檢視均為平鋪（預設值）或浮動放置。

<table><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><b>平鋪配置</b></td><td><b>浮動配置</b></td></tr><tr><td>平鋪專案不會重疊；它們將成為會根據整體儀表板大小調整大小的單一配置網格的一部分。</td><td>浮動專案可疊放在其他物件上。在以下的範例中，地圖浮動在平鋪檢視上。</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/dashboard_layout_tiled.jpg" alt="並排儀表板配置容器。"></td><td><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/dashboard_layout_floating.jpg" alt="浮動儀表板配置容器。"></td></tr><tr><td>&nbsp;</td><td>為取得最佳效果，請在固定大小的儀表板上為浮動物件和檢視提供固定大小和位置。</td></tr></tbody></table>

### 浮動或平鋪放置新專案

1. 在 \[儀表板\] 窗格中的 \[物件\] 下，按一下要使用的配置選項： \[浮動\] 或 \[平鋪\] 。
    
    ![並排或浮動配置的功能表選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dashboards_organize_switch2.png)
2. 將檢視或物件拖到右側的儀表板上。

**提示**：透過在將專案拖到儀表板上時按住鍵盤上的 **Shift** ，您也可以為該專案指派浮動配置。

### 將現有專案從平鋪切換為浮動

1. 選取儀表板中的專案。
2. 在專案的快顯功能表中，選取 \[浮動\] ：
    
    ![下拉式功能表顯示「浮動」選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dashboards_organize_switch1.png)

## 單獨儀表板專案的大小、位置並對其進行重新排序和重新命名

### 設定專案的大小和位置

若您希望對放置進行高度控制，請選擇固定大小，然後使用「版面配置」窗格設定每個項目的大小和位置。

1. 選取要為其設定位置和大小的儀表板專案。在 \[配置\] 窗格中，專案的名稱出現在 \[選定專案\] 下。
    
    ![用於設定所選項目位置的配置對話方塊。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dashboards_organize_position.png)
    
    **提示：**若要在儀表板和版面配置窗格之間快速切換，請按 T 鍵。
2. 將項目的位置 **x** 和 **y** 位置（以像素為單位）定義為與儀表板左上角的偏移量。例如，要將物件放置在儀表板的左上角，請指定 x = 0 且 y = 0。
    
    您可以輸入正值或負值，但必須輸入整數。
3. 若要調整專案大小，請在儀表板中按一下並拖動它。您也可以使用 \[大小\] 下的設定。
4. 若要隱藏所選項目的標題，請清除 \[顯示標題\] 核取方塊。（ \[儀表板\] 窗格上類似的 \[顯示儀表板標題\] 核取方塊控制總體儀表板標題。）

**提示：**若要快速放置浮動專案，可按方向鍵移動 1 個圖元，或按 Shift + 方向鍵移動 10 個圖元。若要快速調整專案大小，請將 Alt (Windows) 或 Option (macOS) 新增到這些快捷方式。

### 將專案與網格對齊

為了呈現視覺效果一致的設計，請在網格上排列儀表板專案和調整其大小。

![用於將項目與網格對齊的儀表板設定。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dashboard_grid.png)

1. 選取 \[儀表板\] \> \[顯示網格\] 。
2. 若要變更網格大小，請選取 \[儀表板\] \> \[網格選項\] 。

**提示：**若要快速開啟和關閉網格，請按 G 鍵。

### 重新排序物件

配置窗格上的項目階層區域可讓您快速變更儀表板上物件的分層和分組方式。顯示在清單頂端的專案位於前面，而顯示在清單底部的專案位於後面。

#### 對 Tableau Cloud 或 Tableau Server 中的任何物件重新排序

在 Tableau Cloud 和 Tableau Server 中，可以對階層中的平鋪物件和浮動物件重新排序。還可以將項目拖動到其目前容器內以及任何層級的其他容器中。相比在畫布上進行編輯，這可讓您更靈活地巢狀化項目，但這會限制您將物件放置在最內層的容器中。

![在層次結構中重新排序並排物件和浮動物件。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dashboard_drag_hierarchy.gif)

#### 對 Tableau Desktop 中的浮動物件重新排序

在 Tableau Desktop 中，可以在階層的最上層拖動浮動項目，以變更它們相互疊加的方式。

![下拉式功能表顯示選取並排配置的選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dashboards_organize_layout.png)

### 重新命名項目

若要更清楚地區分儀表板項目，您可以重新命名這些項目。

在 \[配置\] 窗格的 \[項目階層\] 區域中，以滑鼠右鍵按一下項目，然後選擇 \[重新命名儀表板項目\]。在儀表板本身的每個物件的下拉式功能表中，也可以使用此命令。

![儀表板容器的內容功能表突出顯示用於重新命名儀表板項目的選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dashboard_rename_item.png)

## 以視覺方式將元素與透明度整合

透明元素可建立無縫的儀表板視覺外觀，展示基礎物件和影像。

**提示：**若要建立顯示浮動透明元素的背景影像，請新增影像物件作為僅平鋪項目。[固定大小儀表板](#Dashboard_Size_Options)確保無論螢幕大小為何，浮動元素都能維持一致的視覺關係。

![透過浮動透明元素顯示的儀表板背景影像，](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dashboard_transparent_sheet.png)

### 將工作表背景設為透明

1. 在儀表板中，選取工作表。
2. 選擇 \[格式\] > \[陰影\]，按一下 \[工作表\] 功能表，然後選擇 \[無\] 作為背景色彩。
    
    如果工作表顯示不透明，請將基礎儀表板、物件或版面配置容器的色彩變更為 \[無\]。您可以在 \[配置\] 索引標籤上快速調整儀表板的這些項目。
3. 若要順利地將透明工作表與其他儀表板項目整合，請選擇 \[格式\] > \[邊框\] 和 \[格式\] > \[線條\]，或者移除邊框和線條或變更其顏色。

#### 透明地圖的更多步驟

1. 選擇 \[格式\] > \[陰影\]，按一下 \[窗格\] 功能表，然後選擇 \[無\] 作為色彩。
2. 選擇 \[地圖\] > \[地圖圖層\]，然後取消選擇不透明 \[底圖\] 圖層。然後，若要讓透明地圖在縮小時更清晰，請選取 \[海岸線\] 圖層。
    
    根據地圖樣式，可能還需要嘗試開啟或關閉其他圖層。

#### 將工作表設為半透明

1. 在儀表板的 \[配置\] 窗格中，選取工作表。
2. 按一下 \[背景色彩\]，然後設定色彩和透明度。

### 浮動放置透明圖例、篩選器、螢光筆和參數

若要直觀地將篩選器、參數和螢光筆連線到相關資料，請將這些預設情況下為透明的專案浮動放置。文字始終保持完全不透明，從而保持易讀性。

![具有透明背景的篩選器方塊。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/format_transparent_example.png)

如果某個浮動物件不斷顯示色彩，請檢查以下物件層級和工作表層級設定：

- 選取物件，在 \[配置\] 索引標籤上按一下 \[背景\] 色彩，並選取 \[無\] 。
- 按一下 \[設定格式\] 功能表，然後選取 \[圖例\] 、 \[篩選器\] 、 \[螢光筆\] 或 \[參數\] 。然後，在左側的 \[設定格式\] 窗格中，選取 \[陰影\] \> \[無\] 。
    
    ![「背景」色彩的格式化選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/format_transparent_shading.png)

有關詳情，請參閱[在工作表層級設定格式](https://help.tableau.com/current/pro/desktop/zh-tw/formatting_worksheet.htm)。

## 此區段的其他文章
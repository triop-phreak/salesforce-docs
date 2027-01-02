---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 87e27371700713a3d11b704b2f5cfe70d51fe1bf60b8599a1e957c675ddc1b8d
title: 精簡您的儀表板
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/dashboards_refine.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/dashboards_refine.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 82ef1ec3952ac6bbdeb402e4c6a891475c170d946fe88698300a6e999f65fc99
description: Refine a dashboard by checking placement, label readability, sizing, and image display.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 精簡您的儀表板

建立了儀表板並設定其配置後，請花片刻時間回去評估儀表板。本主題列出了一些要檢查和改進的方面。

## 一切是否都在正確的位置？

### 確認位置

確保包含您的重要發現或主要問題的檢視跨越或佔據儀表板的左上角。在您的檢視中，最重要的資料應該在 X 或 Y 軸上，不太重要的資料應該在色彩、大小或形狀上。

![顯示如何在儀表板新增導覽的箭頭。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dashboard_placement.png)

### 檢查標籤方向和可讀性

重要的標籤應該為橫向，以便 Viewer（檢視者）可以輕鬆地閱讀它們。

![顯示有關各個公車站點的客流量相同數據的兩個長條圖，其中一個圖表含垂直軸標籤，另一張含水平軸標籤。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/label_swap.png)

## 檢視大小和配置

### 測試您的工作並調整大小

完成儀表板之後，最好對其進行測試，按像您的使用者一樣加以體驗。例如，他們是否將在筆記型電腦上使用 Tableau Reader 檢視您的儀表板，是否將在 Tableau Server 上發佈儀表板，儀表板是否將嵌入到 Web 應用程式中並透過平板電腦來檢視？

測試儀表板之後，您可能會發現要變更一些內容 — 其中通常包括大小以及專案的位置。

Tableau 儀表板被設定為完全適用於典型桌面的固定預設大小。然而，當您（向 Web、在部落格中、為示範等）進行發佈時，您可能會發現自己受到了更多限制。

可以使用左側 \[儀表板\] 區域中 \[大小\] 下面的設定來指定儀表板的整體大小。使用下拉式功能表來選取新的大小。

![用於選擇固定或相對大小的功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/sizing1.png)

- 自動 - 儀表板自動調整大小，以填充其顯示視窗。
- 固定大小 - 儀表板始終保持特定大小。如果儀表板比視窗大，儀表板將變為可滾動。
- 範圍 - 儀表板在指定的最小大小和最大大小之間進行縮放，之後將顯示捲軸或空白。

### 自訂影像顯示（僅限 Tableau Desktop）

向儀表板新增 \[影像\] 物件時，可透過選取影像功能表中的選項來自訂影像的顯示方式。例如，您可以選取是否 \[適合影像\] ，這會將影像縮放為儀表板上的影像物件大小。

預設情況下，儀表板中使用的任何高解析度影像都將以標準解析度顯示，並且，不管是在標準顯示器還是視網膜顯示器中檢視這些影像，它們都將保持相同大小。

若要在儀表板中利用排程在視網膜顯示器上檢視的高解析度影像，您可以使用 @2x 命名約定：

1. 在配有 Retina 顯示器的電腦上巡覽到該高解析度影像。
2. 使用 <image-name>@2x<file-extension> 格式重新命名您的高解析度影像以包括 @2x 修飾符。例如，logo@2x.png。
3. 在工作簿中，按一下 \[影像\] 物件並將其拖到儀表板上。
4. 出現提示時，選取您剛剛使用 @2x 命名約定重新命名的影像，然後按一下 \[開啟\] 。

附註：EMF 影像檔格式與 Mac 上的 Tableau Desktop 不相容。

### 使用配置容器

當一個檢視篩選另一個檢視時，透過說明儀表板物件重新定位並調整大小，配置容器可以為您的使用者創造出更流暢的體驗。

以下影像表明了在垂直配置容器中放置兩個檢視以及不在配置容器中放置檢視時儀表板的行為方式。請注意在使用配置容器的儀表板中應用不同篩選器時檢視的調整垂直方式。

![含有或不含配置容器的 Tableau 儀表板。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/layout_container2_with.gif)  
按一下影像可重播。

新增配置容器

1. 將水準或垂直配置容器拖至儀表板。
    
    ![「儀表板」窗格的「物件」部分，其中突出顯示了水平和垂直選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/layout_container1.png)
2. 向配置容器中新增工作表和物件。將游標暫留於配置容器上時，會有一個藍色框指示正在將該物件新增到配置容器流中。
    
    ![將物件拖曳到視覺效果中的配置容器中。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/layout_container2.png)
3. 若要均勻放置各項，請從配置容器的快顯功能表中選取 \[均勻分佈\] ：
    
    ![儀表板容器內容功能表，含均勻突出顯示的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dashboards_layout_container_evendistr.png)
    
    \[均勻分佈\] 命令僅可用於您顯式新增到儀表板的配置容器。它不可用於您新增項時自動新增的配置容器。

### 用浮動配置換取空間

Tableau 預設情況下在儀表板中使用 \[平鋪\] 配置，這意味著每個檢視、圖例和物件都排列在單層網格中，這類似於平鋪底層。

![含並排圖例的散點圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/layout_container_float1.png)

如果您想要一個項與另一個項重疊，則可以對一個或多個項改用浮動配置：

![視覺效果中選定「浮動」選項的項目內容功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/layout_container_float2.png)

![已展開的散點圖中圖例的內容功能表，並選取「浮動」選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/layout_container_float2_web.png)

圖例有時可以浮在其他項上，而不是保持平鋪。

![含浮動圖例的散點圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/layout_container_float3.png)

有關更多詳細資料，請參閱[設定儀表板大小和版面配置](https://help.tableau.com/current/public/desktop/zh-tw/dashboards_organize_floatingandtiled.htm)。

僅限 Tableau Desktop：若您為儀表板建立裝置版面配置，請使用平鋪配置。它將使您能最大程度地控制的顯示方式。請參閱[針對不同裝置類型建立儀表板窗格配置](https://help.tableau.com/current/public/desktop/zh-tw/dashboards_dsd_create.htm)來瞭解相關步驟。

## 反白顯示概要

### 顯示您的使用者需要的項

圖例、標題、說明和篩選器可能對您的 Viewer（檢視者）有用。請確保僅提供使用者需要的項。

變更針對您的使用者顯示的內容：

1. 在儀表板中選取一個檢視。
2. 按一下選定檢視右上角的下拉式功能表，選取要顯示的項。例如，您可以顯示標題、說明、圖例以及各種篩選器。
    
    ![下拉式功能表，其中包含用於在地圖上顯示不同元素的選項，包括標題、說明文字和圖例。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/organizing1.png)
    
    或者，可以在 \[儀表板\] 窗格中以右鍵按一下 \[配置\] 部分中的一項來存取所有這些命令。
    
    ![下拉式功能表，其中包含工作表、標題、說明文字、圖例、篩選器、螢光筆、參數、頁面控制項、工具列以及用作篩選器的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/organizing4.png)

**附註：**篩選器只能用於原始檢視中使用的欄位。

### 消除混亂

通常，在單個儀表板中使用調色盤儘量不要超過兩個，理想情況下，如果您的資料是定量資料，請只使用一個調色盤。刪除不必要的文字、線條或陰影，它們不會為您的 Viewer（檢視者）提供可動作的資訊。請確保真的需要您提供的每個圖例，並記住要考慮儀表板的最終發佈大小。

![混亂的視覺效果。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/declutter.gif)  
按一下影像可重播。
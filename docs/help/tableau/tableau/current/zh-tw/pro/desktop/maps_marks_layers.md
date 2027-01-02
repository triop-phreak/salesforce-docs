---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d215da9e5306ddeb892e8ec535bd52301b6c7bfa72e58374a97ef8ed04b7b278
title: 為地圖建立地理層
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/maps_marks_layers.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/maps_marks_layers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28c93cc00083e244c524b8cee2bf6eb2b1da8128c8d262bba990ecbdf5aa9325
description: Create geographic marks layers to overlay multiple layers of data on a map.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 為地圖建立地理層

需要在地圖上新增多層地理資料時，請使用「標記」卡中的標記層。標記層的作用類似於透明的重疊。每個圖層都會獨立地運作，並且可以具有自己的標記類型、標題和色彩。

附註：

- 標記層只能與地理資料一起使用。
- 欄位可以在標記層之間共用，但是套用於欄位的任何篩選器都會套用於所有標記層

## 使用標記層建立檢視

建立地圖期間，將更多地理欄位新增到檢視時，用於建立標記層的選項會變為可用。

### 新增標記層

1. 在檢視中建立第一張地圖。將此視為底圖層。
2. 將地理欄位拖到檢視中。請注意，「新增標記層」控制項會在檢視的左上角變為可用。
3. 將地理欄位放在「新增標記層」控制項上。新的標記層會新增到「標記」卡中，並且該圖層會顯示在檢視中。
    
    ![將標記層新增至地圖。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/maps_marks_layers_3.gif)

### 範例：使用標記層

以下逐步解說會使用範例工作簿[「標記層範例」](https://help.tableau.com/samples/en-us/map_layers/Marks_Layers_Example.twbx)。

1. 開啟「標記層範例」工作簿。其會使用與地理資料來源的連線。
2. 將「Neighborhood Geometry（鄰域幾何）」欄位拖到檢視中。這會在檢視中建立一張地圖。
3. 將「Neighborhood Name（鄰域名稱）」欄位拖到「標記」卡上的色彩。
4. 將「Building Geometry（建立幾何）」欄位拖到檢視中。「新增標記層」拖放目標會顯示在檢視的左上角。
    
    ![將標記層新增至地圖。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/maps_marks_layers_3.gif)
    
    請注意，「標記」卡現在包括標示為 Boston\_Buildings.Building Geometry 和 Boston\_Neighborhoods.Neighborhood Geometry 的兩個圖層。
    
    ![標記卡上的第二個標記層。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/maps_marks_layers_5_250x361.png)
5. 向檢視新增另一層資料。將「Community Centers Geometry（社群中心幾何）」拖到檢視中。附註：可使用的捷徑是，右鍵按一下地理欄位，然後在下拉式功能表中按一下「新增到新圖層」。
    
    ![顯示新增圖層或工作表、重新命名圖層、隱藏圖層和建立圖層選項的功能表。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/maps_marks_layers_4_250x291.png)
6. 在範例工作簿中，按一下新圖層以開啟其「標記」選項，然後將「Community Centers Name（社群中心名稱）」欄位拖到「色彩」。
7. 若要變更標記類型，請按一下標記類型下拉箭頭，然後選取「圖形」。按一下此圖層「標記」卡上的「圖形」欄位，然後選取黑體「X」。
    
    ![波士頓社區的雙軸地圖。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/maps_marks_layers_6_600x422.png)

每個圖層的標記類型、色彩和格式都可以獨立地設定。若要變更任何圖層的外觀，請按一下該圖層以展開其「標記」卡，然後將地理欄位拖到任一「標記」卡屬性，例如「色彩」。

## 控制圖層中的標記選取

將圖層新增到檢視後，可能想要控制使用者與圖層的互動方式。對於單一圖層而言，很容易選取單一標記來取得額外的資訊，例如，標題或文字標籤。但是，對於多個圖層，允許受眾選取所有圖層上的所有標記可能不是最佳的使用者體驗。可以在標記層設定中控制使用者與圖層的互動方式。

有兩種方法可以控制使用者如何選取檢視中的圖層。

### 停用標記選取

在「標記」卡中，按一下圖層的下拉箭頭，然後選取「停用選取」。這樣可以防止使用者從檢視的圖層中選取標記。

![描繪下拉功能表中「停用選取」選項的圖片。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/maps_marks_layers_7_250x394.png)

### 隱藏圖層

隱藏圖層上的所有標記

1. 在「標記」卡中，按一下圖層名稱左側的「控制圖層可見性」圖示。
    
    在「標記」卡中選取圖層時，該圖示會變為可見，並在停用圖層可見性時保持可見。
2. 若要顯示圖層，請再次按一下該圖示。

![描繪隱藏圖層的動畫。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/maps_marks_layers_8.gif)

## 變更圖層設定

建立具有多個圖層的地圖後，可以變更圖層順序、重新命名圖層、移除圖層或隱藏圖層。

### 變更圖層順序

Tableau 會根據圖層在「標記」卡片中的順序呈現圖層。清單頂部圖層中的標記會顯示在清單中較低圖層的標記上。變更圖層順序

1.在「標記」卡中，按一下圖層名稱並進行拖動，直到出現橙色指示箭頭。橙色表示可以將圖層移動到的位置。

2.將圖層放到新的順序位置。附註：若要在拖動圖層時取消移動，請將圖層放在檢視的其他部分（不顯示橙色指示箭頭的位置）。

![描繪標記功能表中圖層重新排序的動畫。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/maps_marks_layers_9.gif)

### 重新命名圖層

建立新圖層時，Tableau 會根據資料表名稱和欄位名稱自動指派名稱。對於大型資料來源，可能難以管理許多不同的圖層。可以重新命名圖層，並為每個圖層指定不同的名稱，以簡化管理。重新命名圖層

1.在「標記」卡中，按一下圖層，然後按一下該圖層名稱右側的下拉箭頭。

2.選取「重新命名」，鍵入新名稱，然後按 Enter。

![描繪下拉功能表中「重新命名」選項的圖片。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/maps_marks_layers_10_250x392.png)

### 移除圖層

若圖層不再有用，可以將其移除。

若要移除圖層：

1. 在「標記」卡中，按一下圖層。
2. 按一下該圖層名稱右側的下拉箭頭，然後選取「移除」。

![描繪下拉功能表中「移除」選項的圖片。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/maps_marks_layers_11_250x392.png)

### 新增至縮放範圍

預設情況下，向地圖新增新的圖層時，Tableau 會在檢視中包括所有標記。若標記的縮放範圍之間存在較大的差異（例如，一個圖層顯示鄰域的所有路燈，另一個圖層顯示整個國家的電網），則可能會丟失所需的詳細資料。

若要解決此問題，可以選取圖層名稱上的下拉箭頭，然後取消選取「新增至縮放範圍」，以在每個圖層上停用此功能。

![取消選取「新增至縮放範圍」時，描繪檢視變更元素焦點的動畫。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/maps_marks_layers_12.gif)

## 讓使用者使用「圖層控制」自訂檢視

有了地圖的地理圖層，您可以建立密集且資訊豐富的檢視。但是，隨著圖層和標記數量的增加，這些檢視可能變得難以巡覽。

「圖層控制」是一個窗格，選取時會在檢視中展開，顯示所有地理資料圖層，並讓您快速存取每個標記圖層。

![地圖小工具的檢視](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/Marks_Layers_Widget_01.png)

使用「圖層控制」，可以隱藏或停用每個圖層上的互動，如果您正在使用已發佈的工作簿，還可以將該選取儲存為自訂檢視。

### 啟用「圖層控制」

作為作者，您可以在發佈工作簿之前啟用「圖層控制」。

- 選取「地圖」\>「地圖選項」\>打勾或取消打勾「圖層控制」

預設情況下，「圖層控制」處於打勾狀態，因此在發佈工作簿時，使用者將能夠存取窗格並隱藏或顯示標記圖層。

![地圖選項功能表，其中包含顯示地圖搜尋、圖層控制項、檢視工具列以及平移和縮放的核取方塊。已取消核取顯示地圖比例尺的核取方塊。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/Marks_Layers_Widget_02.png)

### 使用「圖層控制」

如果啟用了「圖層控制」，「圖層控制」圖示將出現在檢視左上角的「地圖控制」中。按一下該圖示將展開一個窗格，我們可以在其中看到檢視中的所有標記層。

![標記層控制項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/Marks_Layers_Widget_03.gif)

「圖層控制」可以在檢視周圍自由拖動，但每次重新載入檢視時都會重設位置。

窗格中的每個圖層旁邊都有一對圖示：「互動」圖標和「可見性」切換。使用「控制」所做的任何變更都將反映在標記層中。使用「控制」隱藏圖層的功能，與在「標記圖層」卡中隱藏圖層的功能完全相同。

選取「互動」圖示將關閉選取或與該層上的標記互動的功能。例如，這對於防止在進行套索選取時選到背景元素非常有用。

![標記層控制項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/Marks_Layers_Widget_04_500x360.gif)

將可見性切換至關閉將隱藏圖層上的所有標記，而將其切換至開啟將顯示圖層中的所有標記。請注意，隱藏的標記也會從任何選取中移除。

![標記層控制項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/Marks_Layers_Widget_05_500x357.gif)

### 帶有「圖層控制」的自訂檢視

在啟用「圖層控制」的情況下發布檢視時，使用者對具有「圖層控制」的圖層所做的任何變更都不會保留。但是，使用者可以[使用自訂檢視](https://help.tableau.com/current/pro/desktop/zh-tw/customview.htm)來保持其變更不變。
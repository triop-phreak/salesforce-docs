---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da3c5205aeff8b58613e0c00dde642b7e9cdf322ee137d71f098b0c46ab341d4
title: 設定檢視各別部分的格式
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/formatting_specific_titlecaption.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/formatting_specific_titlecaption.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35e6b36dbb2721b54538b9d7d1d94d98ec1c1c3f6deba1763c36b66e5a642681
description: Format individual view parts such as titles, captions, tooltips, and controls.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 設定檢視各別部分的格式

您可以設定檢視個別部分的格式，包括標題、說明文字和工具提示等文字元素。您也可以設定個別控制項的格式，包括圖例、篩選器、螢光筆和參數控制項。

## 文字元素

文字元素（例如標題、說明文字和工具提示）可以透過多種方式顯示在檢視中。可以選擇隱藏或顯示工作表上的標題和說明文字。也可以為標記新增工具提示。

### **顯示標題和說明文字**

若未顯示標題或說明，請開啟「工作表」功能表，然後選取「顯示標題」或「顯示說明」。

對於儀表板和故事，其各自的功能表中都有等效選項（如儀表板 > 顯示標題）。左側窗格中還有一個核取方塊，用於開啟或關閉儀表板或故事標題。

![](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dashboard_objects_left_pane.png)

### 編輯標題和說明文字

1. 在工作表上，將滑鼠暫留在標題上以存取內容功能表，選取右側的下拉箭頭，然後選取「編輯標題」或「編輯說明文字」。或者： 
    1. 右鍵按一下（在 Mac 上按住 Control 按一下）要變更的項目，然後選取「編輯」。
    2. 在 Tableau Cloud 中，按兩下工作表標題。
2. 在「編輯標題」對話方塊中，修改文字，並設定字型、大小、樣式、色彩和對齊方式的格式。若需要，請使用「插入」功能表新增動態文字，如工作表屬性和欄位值。若要將標題或說明文字重設為預設設定，請按一下「重設」。

![標示為「編輯標題」的對話方塊，其中包含工作表名稱的可編輯文字欄位。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/title3.png)

### 設定標題和說明的格式

有關顯示或隱藏標題的資訊，請參閱[標題](https://help.tableau.com/current/public/desktop/zh-tw/view_parts.htm#Titles)。

1. 在工作表上，右鍵按一下（在 Mac 上按住 Control 按一下）標題、說明或圖例，然後選取「設定<項目>格式」 —例如，「設定標題格式」。
2. 在**「格式」**窗格中，使用下拉式清單變更預設陰影或框線。

![地圖圖表，其中在世界地圖上的國家/地區上繪製圓形圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/title4.png)

### 編輯儀表板窗格標題

有關顯示或隱藏標題的資訊，請參閱[標題](https://help.tableau.com/current/public/desktop/zh-tw/view_parts.htm#Titles)。

1. 在儀表板上，按兩下標題。
2. 在出現的「編輯標題」對話方塊中，根據需要設定標題的格式。您可以為儀表板輸入新標題或說明，並變更字型類型、大小、強調、色彩和對齊。您也可以鍵入網站 URL，Tableau 將自動建立超連結。
    
    **附註：**如果編輯超連結，請確保刪除整個超連結，然後重新輸入新的超連結。若不這樣做，超連結的文字會更新，但 URL 路徑不會更新。
3. 完成後，按一下「確定」。儀表板窗格標題將更新以包含變更。

### 設定工具提示的格式

工具提示是將指標暫留在檢視中的一個或多個標記上時出現的詳情。工具提示還提供一些便利工具，用於快速篩選或移除所選內容、選取具有相同值的標記或檢視基礎資料。

- 有關工具提示的詳情，請參閱[工具提示](https://help.tableau.com/current/public/desktop/zh-tw/view_parts.htm#Tooltips)。
- 如要在工具提示中顯示視覺效果，請參閱[在工具提示中建立檢視（工具提示內部視覺效果）](https://help.tableau.com/current/public/desktop/zh-tw/viz_in_tooltip.htm)。

可以編輯工具提示，使它同時包含靜態和動態文字。還可以修改在自動工具提示中包含的欄位。

1. 在「標記」卡片上，選取「工具提示」。工具提示是針對每個工作表指定的，可使用「編輯工具提示」對話方塊頂端的格式設定工具來設定其格式。
2. 使用該對話方塊頂端的「插入」功能表可新增動態文字，如欄位元值、工作表屬性等。
3. 使用「編輯工具提示」對話方塊頂端的格式設定工具。

也有幾種可選的自訂項。

#### 變更工具提示背景色彩和不透明度

可以自訂工作表上工具提示的背景陰影和透明度，以配合設計或讓文字更易於閱讀。若要調整背景不透明度與色彩設定，請使用「編輯工具提示」對話方塊或格式設定窗格。

##### Tableau Desktop 版本 26.3 及更高版本：

1. 選取格式 > 陰影。
2. 在「設定陰影格式」窗格中，找到工具提示。
3. 選取「工具提示」下拉式功能表，以開啟色彩調色盤。
4. 從調色盤中選取色彩，或選取「更多色彩…」，以取得更多選擇。
5. 拖曳不透明度滑桿，或輸入百分比來調整透明度。  
      
    ![工具提示格式設定對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/tooltips.png)

##### Tableau Cloud 和 Server：

1. 選取格式 \> 工作表。
2. 展開陰影窗格，並找到工具提示。
3. 選取工具提示（或填滿）下拉式功能表，以開啟色彩調色盤。
4. 從調色盤中選取色彩，或輸入自訂十六進位代碼。
5. 拖曳不透明度滑桿，或輸入百分比來調整透明度。

##### 編輯工具提示對話方塊：

1. 在標記卡上，選取工具提示，或選取工作表 > 工具提示。
2. 在「編輯工具提示」對話方塊中，選取格式設定工具列上的背景陰影下拉式功能表（油漆桶圖示）。
3. 從調色盤中選取色彩樣本，或選取更多色彩...，以取得更多選擇。
4. 拖曳不透明度滑桿，或輸入百分比來調整透明度。  
      
    ![可在「編輯工具提示」對話方塊中找到工具提示格式設定選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/tooltipformat.png)

#### 動態文字值

使用對話方塊頂端的「插入」下拉式清單可新增動態文字，如欄位值、工作表屬性等。

使用「插入」功能表上的「所有欄位」選項可以新增檢視中使用的所有欄位名稱和值。插入「所有欄位」參數會隨檢視的變更而更新工具提示。您也可以使用「所有欄位」選項來排除欄位。

#### 命令按鈕

選取「包括命令按鈕」選項，以在工具提示中顯示篩選和檢視資料選項。

例如，包括命令按鈕會將「僅保留」、「排除」和「檢視資料」按鈕新增至工具提示。這些命令按鈕將在 Tableau Desktop 中提供，以及在將檢視發佈到 Web 時或在行動裝置上查看檢視時提供。若已選取多個標記，則取消核取包括命令按鈕也將隱藏彙總摘要。

#### 按類別選取

選取「允許按類別選取」核取方塊，以透過選取工具提示中的離散欄位來選取檢視中具有相同值的標記。有關詳情，請參閱[工具提示](https://help.tableau.com/current/public/desktop/zh-tw/view_parts.htm#Tooltips)。

## 控制項

從 Tableau 版本 2024.2 開始，您可以個別或一起設定控制項的格式，包括圖例、快速篩選器、螢光筆和參數控制項。在 Tableau 版本 2024.1 以及更早的版本中，這些控制項採用在工作表層級套用的任何格式設定。

### 顯示控制項

#### 圖例

透過將標記拖曳到「色彩」、「圖形」或「大小」卡上來對標記進行編碼時，圖例會自動顯示在工作表上。

#### 篩選器

若您沒有看到篩選器控制項，請將滑鼠暫留在篩選器方塊中的欄位上，展開內容功能表，然後選取顯示篩選器。

#### 螢光筆

開啟螢光筆後，螢光筆會自動顯示在工作表上。

要瞭解有關螢光筆的更多資訊，請參閱[在內容中醒目提示資料點](https://help.tableau.com/current/pro/desktop/zh-tw/actions_highlight_highlighter.htm)。

#### 參數

若您沒有看到參數控制項，請將滑鼠暫留在資料窗格中的參數上，展開內容功能表，然後選取顯示參數。

要瞭解有關參數的更多資訊，請參閱[建立參數](https://help.tableau.com/current/pro/desktop/zh-tw/parameters_create.htm)。

### 設定 Tableau Desktop 上的控制項格式

1. 從控制項中，透過按一下方塊右上角的下拉箭頭展開內容功能表。  
      
    ![醒目提示的控制項內容功能表路徑。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_individualcontrol_context.png)
2. 選取設定格式…
3. 選取此 \[控制項\]...或所有 \[控制項\]...
    
      
    ![參數控制項內容功能表](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_individualcontrol_desktop.png)  
    
    若選取此 \[控制項\]...，則所做的任何格式設定更新將僅套用於選定的控制項。若選取所有 \[控制項\]...，則更新的任何格式設定都會套用於所有該類型的控制項，例如所有參數。
4. 在視覺效果左側的格式設定窗格中進行格式設定變更。可以設定標題和本文的格式，包括字型、字型樣式、文字和色彩。也可以設定背景陰影和框線的格式。

附註：在 Tableau Desktop 上，對個別控制項的格式設定會覆寫在工作表層級套用的格式設定。若您希望將後續格式設定變更套用至所有元素，則必須先清除在個別控制項層級套用的格式設定。某些格式設定元素（例如框線）可能不會在工作表上呈現，但在新增至儀表板時會顯示在視覺效果上。

### 在 Tableau Cloud 和 Tableau Server 上設定控制項的格式

1. 從控制項中，透過按一下方塊右上角的下拉箭頭展開內容功能表。
2. 選取「設定格式」。
    
    視覺效果的右側會出現一個格式設定窗格。  
      
    ![Tableau Cloud 中設定個別控制項的格式窗格。選定的控制項會醒目提示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_individualcontrol_cloud.png)
3. 預設情況下，變更設定為僅套用於選定的控制項。若想要設定此檢視所有類型的控制項（例如所有篩選器）的格式，請選取全部。
4. 進行格式設定變更。可以設定文字的格式，包括字型、字型樣式、文字和色彩，還可以設定背景陰影和框線的格式。也可以選擇在此窗格中顯示或隱藏控制項的標題。

附註：在 Tableau Cloud 上，可以在工作表上存取個別格式設定控制項；無法在儀表板上存取個別格式設定控制項。

有關將控制項（包括圖例、篩選器和參數控制項）新增到工作表的詳細資訊，請參閱[附加架、圖例、卡和控制項](https://help.tableau.com/current/pro/desktop/zh-tw/buildmanual_shelves.htm#additional-shelves-legends-cards-and-controls)。
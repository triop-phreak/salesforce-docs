---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b51fc43c64ba70592cf084e736536550189ba924d290c44e3a94f0106af82f14
title: 使用輔助技術製作視覺效果
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/accessible_viz_authoring.md
canonical_url: https://help.tableau.com/current/online/zh-tw/accessible_viz_authoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2b63d5ecd2d2acef4de6dc72547b2b5975a0503f6e6c186912c555a5206f296
description: Author and edit Tableau visualizations using only a keyboard with assistive technologies and screen readers.
---
[跳至主要內容](#main-content)

# 使用輔助技術製作視覺效果

從 Tableau 2026.1 開始，只需使用鍵盤即可在 Tableau Cloud 和 Tableau Public 上製作和編輯視覺效果。這種僅需鍵盤的功能可讓使用者無需滑鼠即可建立內容，從而為使用螢幕助讀程式或偏好鍵盤瀏覽的使用者提供一致的體驗。Tableau 會在您瀏覽時提供報讀，確保您瞭解介面的哪個部分為焦點所在。

## 使用鍵盤建置檢視

可以使用標準鍵盤按鍵輸入來瀏覽資料窗格、將欄位新增至視覺效果，以及重新排列架上的項目。

### 從資料窗格向工作表新增欄位

1. 使用 Tab 鍵將焦點移動至資料窗格。
2. 使用向上和向下方向鍵在欄位清單中移動。
3. 若要選取或取消選取欄位，請按空格鍵。若要選取欄位並開啟其內容功能表，請按 Enter。

使用內容功能表，您可以將欄位準確放置在視覺效果上您想要的位置。

1. 從內容功能表中，選取新增至。
2. 使用方向鍵選取要放置欄位的位置。使用方向鍵選取位置時，目標區域（例如「欄」架或「頁面」卡）上會出現一個橙色的焦點指示器。
3. 按空格鍵將項目置放在指定位置。Tableau 會將欄位新增至檢視，並立即更新視覺效果。

將欄位置放到指定位置後，焦點會返回資料窗格。

若要取消動作或在不進行選取的情況下關閉內容功能表，請按 Esc。這會讓焦點返回資料窗格中的欄位。

還可以透過與「顯示」面板互動來使用鍵盤建置視覺效果。若要瞭解有關使用「顯示」建置檢視的詳情，請參閱[使用「顯示」啟動檢視](https://help.tableau.com/current/pro/desktop/zh-tw/buildauto_showme.htm)。

### 設定篩選器和標記卡的選項

將欄位置放到篩選器或標記卡上後，還需要完成一些步驟。

#### 對於篩選器：

1. 將欄位置放到篩選器卡上。篩選器設定對話方塊會開啟。
2. 使用 Tab 鍵在篩選器對話方塊的各個區段之間移動（例如，「一般」或「條件」）。
3. 按 Enter 開啟選項區段或清單。
4. 使用方向鍵瀏覽可用選項。
5. 再次按 Enter 選取要篩選的項目。
6. 設定篩選器後，按 Tab，直到到達所需的動作按鈕（例如，重設、套用、取消或確定）。
7. 按 Enter 確認您的選擇。篩選器會進行儲存，對話方塊會自動關閉。

#### 對於標記卡：

1. 將所需欄位置放在標記卡上。
2. 使用方向鍵選取用於編碼的特定視覺屬性（例如，色彩、大小、標籤）。
3. 按空格鍵將欄位放置在該編碼方塊上。

##### 若要設定標記卡上現有欄位的設定：

1. 確保相關卡片或欄位為焦點所在，然後按 Enter 開啟其內容功能表，以取得更多視覺效果選項。
2. 使用 Tab 鍵在功能表中的各個設定之間移動（例如，在「色彩」卡中，瀏覽「編輯色彩」、「不透明度」、「框線」和「光環」）。
3. 在設定為焦點所在的情況下，使用方向鍵調整值。例如，在「不透明度」為焦點所在時，使用向左或向下方向鍵來降低不透明度，使用向右或向上方向鍵來增加不透明度。

### 使用鍵盤與視覺效果上的欄位互動

放置在視覺效果上的欄位通常稱為膠囊。可以將它們移動到不同的位置、複製到不同的位置，以及將它們從視覺效果中移除，但鍵盤按鍵輸入略有不同。

1. 使用 Tab 鍵在工作表中移動，直到您想要與之互動的膠囊為焦點所在。
2. 按 Enter 開啟膠囊的內容功能表。
3. 使用方向鍵瀏覽至下一個動作，例如，移動到或複製到，然後再次按 Enter。
4. 若要移動或複製膠囊，請使用方向鍵選取要放置膠囊的位置。使用方向鍵選取位置時，目標區域上會出現一個橙色的焦點指示器。
5. 按空格鍵將項目移動或複製到新位置。
6. 若要從視覺效果中移除膠囊，請使用方向鍵瀏覽至移除，然後按 Enter。

焦點會停留在原處。例如，若您已將欄位複製到「列」架，焦點會停留在「列」架上。

## 用於製作的鍵盤控制項

### 視覺效果製作按鍵輸入

使用這些鍵盤控制項可在無需滑鼠的情況下建置視覺效果。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">動作</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">按鍵輸入</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">在視覺效果元素中向前移動焦點</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Tab</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">在視覺效果元素中向後移動焦點</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Shift + Tab</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>選取並開啟內容功能表</p><p>展開或摺疊卡片</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Enter </span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">開啟內容功能表</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Enter</span> 或 <span class="uicontrol">Shift + F10</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">選取或取消選取結構描述中的項目</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">空格鍵</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">向左移動欄位</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl + 向左方向鍵</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">向右移動欄位</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl + 向右方向鍵</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">取消動作並返回上一個位置</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><span class="uicontrol">Esc</span></td></tr></tbody></table>

### 拖放按鍵輸入

使用這些鍵盤控制項可在無需滑鼠的情況下拖放項目。

| 動作 | 按鍵輸入 |
| --- | --- |
| 進入拖放模式 | 透過內容功能表在目的地（例如欄）上按 Enter |
| 向前移動 | 向右或向下方向鍵 |
| 向後移動 | 向左或向上方向鍵 |
| 置放項目 | 空格鍵 |
| 取消 | Esc |

### 逐步解說：使用鍵盤分三步向工作表新增欄位

**步驟一：**從資料窗格中，使用方向鍵瀏覽到欄位，然後按 Enter 選取該欄位，並開啟其內容功能表。  
![Tableau 資料窗格，其中已選取名為「類型」的維度。](/tableau/current/zh-tw/online/zh-tw/Img/accessible_authoring_step1.png)  

**步驟二：**使用方向鍵瀏覽選項，然後按 Enter。例如，將選取移動到新增到，然後按 Enter。  
  
![已選取「類型」的 Tableau 資料窗格。「類型」的內容功能表已開啟，焦點位於「工作表（自動）」上。](/tableau/current/zh-tw/online/zh-tw/Img/accessible_authoring_step2.png)

**步驟三**：使用方向鍵瀏覽到欄位的所需位置，例如工作表（自動）），然後按 Enter。  
  
![Tableau 工作區，在遵循建立視覺效果的步驟後，現在可在其中建立一個資料表。](/tableau/current/zh-tw/online/zh-tw/Img/accessible_authoring_step3.png)

Tableau 會自動建立一個包含欄位的視覺效果，並根據資料類型和目前檢視將其放置在最合乎邏輯的位置。

## 使用鍵盤建置儀表板

可以在儀表板中新增和移除工作表、瀏覽儀表板，以及存取儀表板上的操作功能表。全部使用標準鍵盤按鍵輸入。

### 鍵盤焦點在儀表板上的運作方式

Tab 和 Shift+Tab 可依閱讀順序在儀表板的主要區域之間移動：

1. 工具列
2. 左側窗格（資料窗格、分析窗格或儀表板窗格）
3. 儀表板畫布，或工作表上的架和標記卡
4. 工作表索引標籤

每個主要區域皆作為單一 Tab 鍵停駐點。焦點位於區域內後，使用方向鍵瀏覽其選項（例如工具列按鈕）。按 Enter 或空格鍵會啟用或選取醒目提示的選項，而按 Esc 則可讓您返回上一個瀏覽層級。

### 選取並探索儀表板上的區域

儀表板中的每個項目（例如工作表、篩選器、圖例或容器）都是一個區域。區域控制項只會在您選取區域後出現。

1. 按 Tab 將焦點移至區域。依照版面配置順序存取各區域，容器會排在其內部的項目之前。
2. 按空格鍵選取區域。區域功能表按鈕和拖曳控點會出現。
3. 按 Tab 從區域移至其拖曳控點，然後移至其區域功能表按鈕。使用方向鍵在區域功能表按鈕之間移動。
4. 按 Enter 進入區域並操作其內容，例如篩選器控制項。使用方向鍵在其中移動。
5. 按 Esc 離開區域內容。再次按 Esc 取消選取區域。
6. 若要從區域開啟其操作功能表，請按 Ctrl+Enter。

### 將工作表或物件新增至儀表板

1. 在左側窗格中，使用方向鍵瀏覽到工作表或儀表板物件，然後按 Enter 開啟其功能表。
2. 使用向上和向下方向鍵瀏覽至並選取新增至，然後按 Enter。
3. 選擇目的地：
    
    儀表板（自動）會使用 Tableau 的自動放置功能來放置項目。
    
    儀表板平鋪區域會將工作表放置在您選擇的特定目的地中。
4. 若您選擇了特定目的地，請使用方向鍵在有效的置放位置之間移動。向左或向上會向後移動，而向右或向下會向前移動。移動不會循環，Tableau 會在到達開始或結束位置時提醒您。
5. 按空格鍵或 Enter 置放，或按 Esc 取消。

移動時，Tableau 會報讀每個位置，例如：「B3 到 C5。在垂直容器內。銷售額圖表的左側。利潤表上方。」位置是儀表板上 26 × 26 網格中的儲存格。置放後，Tableau 會報讀其新增的任何相關圖例或控制項，例如「已為雙軸新增出貨方式篩選器控制項」。

置放或取消後，焦點會返回您從中拖曳的項目，或您移動的項目。

### 儀表板製作按鍵輸入

| 動作 | 按鍵輸入 |
| --- | --- |
| 在區域、分區、拖曳控點和分區功能表之間移動 | Tab 或 Shift+Tab |
| 選取或取消選取區域；啟用焦點按鈕 | 空格鍵 |
| 移入區域內容；啟用焦點按鈕 | Enter |
| 離開區域內容，然後取消選取區域 | Esc |
| 在區域內容內或區域功能表按鈕之間移動 | 方向鍵 |
| 開啟區域操作功能表 | Ctrl+Enter |

### 逐步解說：使用鍵盤分三個步驟向儀表板新增工作表

**步驟一：**從資料窗格中，使用方向鍵瀏覽到工作表，然後按 Enter 選取該工作表，並開啟其操作功能表。  
  
![儀表板介面，顯示工作表操作功能表。](/tableau/current/zh-tw/online/zh-tw/Img/dashboard_auth_step1_489x314.png)

**步驟二**：使用方向鍵瀏覽至新增至，然後按 Enter。  
  
![儀表板介面，顯示展開的自動與平鋪區域放置選項。](/tableau/current/zh-tw/online/zh-tw/Img/dashboard_auth_step2_489x288.png)

**步驟三**：使用方向鍵選取目標放置位置，例如儀表板（自動），然後按 Enter。  
  
![儀表板，其上現在顯示工作表。](/tableau/current/zh-tw/online/zh-tw/Img/dashboard_auth_step3_494x339.png)

Tableau 會自動將工作表新增至儀表板，並將其置放在最合乎邏輯的位置。
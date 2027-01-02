---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d51e71a304c103195a0c6a3caec1bd788af0d8860feae80f7cc8e5bfa2ee9038
title: 建立自訂色彩調色盤
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/formatting_create_custom_colors.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/formatting_create_custom_colors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fea079ae217c42e134dbc8430b578019d52a89d70bd16d36f10ae4d16a2d9f7d
description: Create and use custom color palettes in Tableau for branding and visualization.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 建立自訂色彩調色盤

Tableau Desktop 隨附安裝有許多預先設計的色彩調色盤，可有效用於視覺化資料。您還可以選擇建立和使用自己的自訂色彩調色盤，這對於品牌塑造非常有用。

在 Tableau 版本 2025.3 或更高版本中，可以直接在 Tableau Desktop 的工作流程中建立自訂色彩調色盤。在早期版本的 Tableau Desktop 中，可以透過修改 Tableau 版本隨附安裝的 preferences.tps 檔案來建立自訂色彩調色盤。

在 Tableau 版本 2026.1 或更高版本中，啟用 Tableau Agent 的站台上的使用者可以使用自然語言描述產生自訂色彩調色盤。例如，可以要求 Tableau Agent 基於特定主題（如「日出」）建立調色盤。

Tableau 提供三種類型的色彩調色盤：

分類：對於沒有固有順序的離散欄位（例如，產品名稱和類別），會為每個項目指派唯一色彩。

發散：對於連續欄位，使用兩種對比鮮明的色彩從一個中性中點（例如，白色或淺灰色）向外輻射，以顯示具有正值和負值或與基線有偏差的定量資料。色彩濃度表示數值的大小。

連續：對於連續欄位，使用濃度不同的單一色彩來表示一系列定量值，非常適合具有自然進展的資料（例如，從低到高，全部為正數或負數）。

## 直接在 Tableau 工作簿中建立自訂色彩調色盤（Tableau 版本 2025.3 及更高版本）

在 Tableau Desktop 中，可以透過多種方式建立自訂色彩調色盤。最常用的方法是使用「標記」卡上的「色彩編碼」方塊，或使用透過工具列存取的「設定工作簿格式」功能表。

### 透過「標記」卡上的「色彩」存取自訂色彩調色盤

在 Tableau 工作表上，將欄位拖放到「標記」卡上的色彩上。

選取「標記」卡上的色彩。

選取編輯色彩...  
![「標記」卡中的「編輯色彩」選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/CustomColor_EditColors.png)  

在「編輯色彩」對話方塊中，展開色彩調色盤下拉式清單，捲動到底部，然後選取建立自訂色彩調色盤。

#### 使用 Tableau Agent 產生自訂調色盤（Tableau 2026.1 及更高版本）

若站台已啟用 Tableau Agent，則可以使用自然語言提示產生自訂色彩調色盤。

若要瞭解有關將站台與 Tableau Agent 連線的詳情，請參閱[使用 Tableau Agent 建置檢視和探索資料](https://help.tableau.com/current/pro/desktop/zh-tw/desktop_einstein.htm#get-started-with-tableau-agent)。

1. 請按照以下步驟建立自訂調色盤。

1. 在「建立自訂調色盤」對話方塊中，選取自動產生。
2. 使用自然語言描述想要新增的調色盤。例如，「山上的日出」。
3. 選取產生調色盤。

Tableau 會根據調色盤的描述自動產生色彩樣本。您可以透過拖放來對樣本重新排序，也可以將滑鼠暫留在樣本上並按一下出現的「X」圖示來從調色盤中移除樣本。重複步驟 2 到 4 中所述的過程，將新樣本新增至現有集合中。

1. 產生樣本完成後，選取新增樣本。  
      
    ![「建立自訂調色盤」工作流程中的「自動產生樣本」對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/formatting_colorpalette_AI.png)
2. 為自訂色彩調色盤命名。
3. 按下儲存。

##### 使用 Tableau Agent 產生色彩調色盤的提示

若要在提示 Tableau Agent 產生自訂色彩調色盤時取得最佳結果，請遵循以下準則：

- **具體且具有描述性：**在提示中使用詳細的主題或色彩方案，而不是單一文字，以便為 Agent 提供更多內容。
- **專注於視覺語言**：確保您的請求使用與色彩直接相關的語言，並避免模糊的描述。
- **注意字元限制：**提示限制為最多 1,024 個字元。
- **驗證存取權**：Tableau Agent 功能僅在您登入後才能在已啟用 Agent 的站台上使用。若您遇到存取錯誤，請聯絡您的管理員，確認該功能已在您的站台上啟用，並且您已正確登入。

**重要檢閱注意事項：**在新增 AI 產生的調色盤之前，請務必對其進行檢閱。這些調色盤可能無法自動符合無障礙使用標準、色彩對比要求或特定的商標指南。確保樣本滿足您的品牌塑造和可見性需求。

#### 建立分類自訂色彩調色盤

分類色彩調色盤提供幾種不同的色彩，可以指派給離散維度。例如，將「Region（區域）」等離散維度放置在「色彩」卡上時，Tableau 會套用分類色彩圖例。  
![為分類色彩調色盤建立自訂調色盤對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/CustomColor_CreateCategorical.png)  

1. 為自訂色彩調色盤命名。
2. 選擇是否基於預先載入的調色盤建立調色盤。
3. 選取貼上樣本可輸入多個十六進位代碼或 RGB 值，或選取新增樣本可個別新增色彩。

在「新增樣本」對話方塊中，您可以：

- 從「深色」或「淺色」調色盤中選取色彩
- 輸入十六進位代碼
- 選取加號 (+)，以從系統的色彩選擇器中新增色彩  
      
    ![新增一個在選取「新增樣本」時開啟的色彩對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/CustomColor_AddColorSwatch.png)

在色彩選擇器對話方塊中，您可以：

- 輸入十六進位代碼
- 輸入紅/綠/藍 (RGB) 和色調/飽和/亮度 (HSV) 值
- 從色彩選擇器頻譜中選取色彩  
    ![](/tableau/current/zh-tw/public/desktop/zh-tw/Img/CustomColor_ColorPicker.png)

1. 選取「確定」。
2. 繼續新增樣本，直到建置自訂色彩調色盤並儲存工作。

瀏覽至「標記」卡上的色彩編碼方塊時，可以將自訂色彩調色盤中的色彩指派給視覺效果上的欄位。

#### 建立連續自訂色彩調色盤

連續調色盤會顯示會濃度不同的單一色彩。必須至少指定連續色彩範圍中的兩個結束色彩。Tableau 會推斷兩者之間的陰影。  
  
![為連續調色盤建立自訂調色盤對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/CustomColor_CreateSequential.png)

1. 為自訂色彩調色盤命名。
2. 選擇是否基於預先載入的調色盤建立調色盤。
3. 在十六進位代碼欄位中輸入十六進位代碼（不含 # 號），選取一個空白樣本以使用色彩選擇器，或選取貼上樣本，以輸入多個十六進位代碼或 RGB 值。

#### 建立發散自訂色彩調色盤

發散調色盤會合併兩個連續調色盤，共用一個中心色彩，但在兩端色彩不同。此調色盤類型使用色彩濃度（亮度或暗度）來表示數值大小，而特定色調（如橙色或藍色）表示值的範圍。發散調色盤常用於說明正值和負值之間的差異。  
  
![為發散色彩調色盤建立自訂調色盤對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/CustomColor_CreateDiverging.png)

1. 為自訂色彩調色盤命名。
2. 選擇是否基於預先載入的調色盤建立自訂調色盤。
3. 在十六進位代碼欄位中輸入十六進位代碼（不含 # 號），選取一個空白樣本以使用色彩選擇器，或選取貼上樣本，以輸入多個十六進位代碼或 RGB 值。

#### 貼上樣本

貼上多個十六進位代碼或 RGB 值（以逗號分隔），以一次新增多個樣本。  
  
![](/tableau/current/zh-tw/public/desktop/zh-tw/Img/CustomColor_ImportSwatches.png)

### 透過「格式」功能表存取自訂色彩調色盤

1. 在「格式」功能表上，選取工作簿。
2. 「設定工作簿格式」窗格會取代左側的「資料」窗格，並提供一系列下拉式清單，您可以在其中變更工作簿中的字型、線條樣式和色彩調色盤。
3. 捲動到「色彩調色盤」，然後展開要新增的色彩調色盤類型旁邊的功能表：分類、發散或連續。  
      
    ![](/tableau/current/zh-tw/public/desktop/zh-tw/Img/CustomColor_ColorPalettes.png)
4. 向下捲動瀏覽所有可用的色彩調色盤直至底部，然後選取建立自訂調色盤。

### 刪除或修改自訂色彩調色盤

1. 在 Tableau 工作表上，選取「標記」卡上的「色彩」。
2. 選取編輯色彩...
3. 在「編輯色彩」對話方塊中，展開色彩調色盤下拉式清單，然後選取要刪除或修改的調色盤。
4. 對於分類調色盤，請選取鉛筆圖示以修改調色盤，或選取垃圾桶圖示以刪除調色盤。  
    對於發散調色盤或連續調色盤，展開所選調色盤右側的功能表，然後選取編輯自訂調色盤或刪除調色盤。  
      
    ![放大的「編輯色彩」對話方塊，顯示分類色彩調色盤的編輯和刪除功能。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/CustomColor_Categorical.png)  
      
    ![定性調色盤的「編輯色彩」對話方塊，其中包含修改或刪除自訂調色盤的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/CustomColor_quantitative.png)

> [!WARNING]
> 
> **請注意**：無法還原已刪除的自訂色彩調色盤。它們儲存在 Tableau 的喜好設定檔案中。若在 Tableau Desktop 中刪除自訂色彩調色盤，那麼其也會從喜好設定檔案中刪除。

1. 在「編輯自訂調色盤」對話方塊中，可以透過選取樣本來變更色彩。要從調色盤中移除色彩，請選取將滑鼠暫留在色彩上時顯示的 X。  
      
    ![從自訂色彩調色盤中刪除樣本的功能。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/CustomColor_AddSwatch.png)

## 透過修改喜好設定檔案建立自訂色彩調色盤（Tableau Desktop 2025.2 及更早版本）

在 Tableau Desktop 2025.2 及更早版本中，可以透過修改 Tableau 隨附的 Preferences.tps 檔案來建立和使用自己的自訂色彩調色盤。

在修改 Preferences.tps 以新增色彩時，請為新色彩使用標準 HTML 格式（十六進位代碼 #RRGGBB 或紅綠藍格式）。儲存工作簿並重新啟動 Tableau Desktop 後，新增至 Preferences.tps 中的色彩調色盤名稱會顯示在「選取色彩調色盤」下拉式清單（「編輯色彩」對話方塊）中。可以像使用任何其他調色盤一樣使用自訂調色盤。

### 關於首選項檔案

您可以根據需要向 Preferences.tps 檔案中新增任意多個自訂調色盤，分別包含所需的多種色彩。儘管每個自訂調色盤可以新增的色彩數量沒有限制，但編輯色彩對話方塊僅顯示 20 種色彩。如果需要手動為資料項目指派超過 20 種色彩，可能需要建立多個自訂調色盤，每個調色盤中的色彩為 20 或更少。

在修改 Preferences.tps 以新增色彩時，請為新色彩使用標準 HTML 格式（十六進位代碼 #RRGGBB 或紅綠藍格式）。儲存工作簿並重新啟動 Tableau Desktop 後，新增至 Preferences.tps 中的色彩調色盤名稱會顯示在「選取色彩調色盤」下拉式清單（「編輯色彩」對話方塊）中。可以像使用任何其他調色盤一樣使用自訂調色盤。

**附註**：編輯 Preferences.tps 檔案時，請確保使用直引號（`' '` 或 `" "`）來分隔調色盤名稱和類型，而不是使用彎引號（“ ”或‘ ’）。

### 編輯首選項檔案

Preferences.tps 檔案位於安裝 Tableau Desktop 時建立的「我的 Tableau 存放庫」資料夾中，該資料夾可能位於「文件」中。偏好設定檔案是一個基本的 XML 檔案，可以在文字編輯器中開啟該檔案以進行修改。未編輯過的首選項檔案如下所示：

![記事本中含基本導航選項的首選項功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/custom_color4.png)

**編輯首選項檔案：**

1. 前往「文件」目錄中的「我的 Tableau 存放庫」資料夾，然後使用文字編輯器開啟 **Preferences.tps** 檔案。
2. 在開始和結束 `workbook` 標記之間，插入開始和結束 `preferences` 標記，如下所示：
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    </preferences>  
    </workbook>
    
    **附註**：若 **Preferences.tps** 檔案已有偏好設定標記，則無需再次新增。

1. 按照以下程序之一，透過在 `preferences` 標記之間插入 `color-palette` 標記來建立自訂色彩調色盤。例如：
    
    <?xml version='1.0'?>	  
    <workbook>  
    <preferences>   
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    </preferences>  
    </workbook>
    
    色彩調色盤可以為分類 (`type="regular"`)、連續 (`type="ordered-sequential"`) 或發散 (`type="ordered-diverging"`) 調色盤。
2. 若要新增更多調色盤，請插入另一組 `color-palette` 標記。
    
    <?xml version='1.0'?>	  
    <workbook>  
    <preferences>   
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    <color-palette name="MoreColors" type="regular">  
    <color>#ffe96f</color>  
    <color>#799a0d</color>  
    </color-palette>  
    </preferences>  
    </workbook>
3. 必須重新啟動 Tableau Desktop 才能看到新的色彩調色盤。

### 建立分類調色盤

分類調色盤包含多種不同色彩，可指派給離散維度成員。例如，在將諸如 \[Region\] （區域）等離散維度放在 \[色彩\] 卡上時，將使用分類色彩圖例。

![含四個色彩編碼區域的圖例。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/custom_color12.png)

在偏好設定檔案中，分類調色盤為 `type="regular"`。

建置自訂分類色彩調色盤

下面是一個範例，示範了為新增分類調色盤要在 `preferences` 標記之間新增的內容。請注意，`type` 屬性指定為 regular，即將此調色盤標識為分類調色盤。

**建立自訂分類調色盤：**

1. 在 **Preferences.tps** 檔案的 \[preferences\] 標記之間，粘貼以下內容。請務必使用直引號，而不要使用大括弧來分隔調色盤的名稱和類型。
    
    <color-palette name="My Categorical Palette" type="regular">  
    <color>#eb912b</color>  
    <color>#7099a5</color>
    <color>#c71f34</color>                 
    <color>#1d437d</color>                  
    <color>#e8762b</color>             
    <color>#5b6591</color>  
    <color>#59879b</color>  
    </color-palette>
2. 儲存 **Preferences.tps** 檔案，然後重新啟動 Tableau Desktop。
3. 開啟資料來源，如 Superstore - Sample 資料來源。
4. 從「資料」窗格中，將一個離散維度（例如**「Region」（區域）**）拖曳至**「色彩」**）。
5. 按一下色彩圖例功能表箭頭，並選取 **\[編輯色彩\]** 。
    
    ![含編輯色彩、設定圖例格式、顯示和編輯標題、突出顯示所選項目、排序和隱藏卡片選項的內容功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/custom_color9.png)
6. 在 \[編輯色彩\] 對話方塊中，從調色盤下拉清單中選取新的自訂調色盤。
    
    ![編輯色彩對話方塊，其中包含用於選取資料項目和分配調色盤選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/custom_color13.png)
7. 按一下 **\[指派調色盤\]** 按鈕，將自訂色彩指派給各個欄位。
8. 按一下 \[**OK**\] （確定）。
    
    ![用於區域資料的「編輯顏色」對話方塊，其中包含用於指派和重設調色盤選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/custom_color5.png)

### 建立連續調色盤

另一種類型的調色盤是連續調色盤。這種類型的調色盤用於連續欄位，通常用於度量。通常，連續調色盤顯示濃度不同的單一色彩。

必須至少指定連續色彩範圍中的兩個結束色彩。Tableau 將推斷兩者之間的陰影。

![用於選取銷售數據調色盤的對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/custom_color2.png)

建置自訂連續色彩調色盤

下面是一個範例，示範了為新增連續調色盤要在 `preferences` 標記之間新增的內容。請注意，`type` 屬性指定為 `ordered-sequential`，即將此調色盤標識為連續調色盤。

**建立自訂連續調色盤：**

1. 在 Preferences.tps 檔案中的 `preferences` 標記之間，貼上以下內容。請務必使用直引號，而不要使用大括弧來分隔調色盤的名稱和類型。
    
    <color-palette name="My Sequential Palette" type="ordered-sequential">  
                    <color>#eb912b</color>  
                    <color>#eb9c42</color>  
                    <color>#ebad67</color>  
                    <color>#eabb86</color>  
                    <color>#eacba8</color>  
                    <color>#ebd8c2</color>  
                    </color-palette>
2. 儲存 Preferences.tps 檔案，然後重新啟動 Tableau Desktop。
3. 開啟一個資料來源，例如 \[Superstore- Sample\] 資料來源。
4. 從「資料」窗格中，將度量（例如**「Sales」（銷售額）**拖曳至**「色彩」**）。
5. 按一下色彩圖例功能表箭頭，並選取 **\[編輯色彩\]** 。
6. 在 \[編輯色彩\] 對話方塊中，從調色盤下拉清單中選取自訂調色盤。
7. 如果您想要在一個框內定義每種色彩漸變，請選中 **\[漸變色彩\]** 核取方塊，並在 \[階\] 文字方塊中鍵入想要顯示在條形中的色階數。
8. 按一下 **\[高級\]** 按鈕。
9. 選中 **\[開始\]** 核取方塊，並在文字方塊中鍵入所需的連續統一體低端的數字。
10. 按一下 **\[套用\]** 按鈕以查看結果，並根據需要進行調整。色彩範圍將按您在 Preferences.tps 檔案中指定的順序從高濃度到低濃度排列（或相反）。Tableau 中連續調色盤的預設設定是使連續體的較高一端顯示濃色，使較低一端顯示淡色，透過選中 \[倒序\] 核取方塊可反向顯示。
    
    ![色彩編輯對話方塊，包含調色盤、滑桿和範圍控制設定以及帶有自訂調色盤設定的文字編輯器。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/custom_color6_0.png)

### 建立發散色彩調色盤

調色盤的第三種類型是發散調色盤。發散調色盤不是從一個極端到另一個極端的漸變，而是像兩個連續調色盤，它們共用中間的色彩，但具有不同的極端。這種類型的調色盤顯示兩個值範圍：使用色彩濃度（深或淺）來顯示數字的大小，並使用實際色彩（橙色或藍色）來顯示數字來自哪個範圍。發散調色盤最常用於區分正數與負數。

![色彩漸變刻度表示總利潤為 523,589 美元](/tableau/current/zh-tw/public/desktop/zh-tw/Img/divergent_standard.png)

建置自訂發散色彩調色盤

下面是一個範例，示範了為新增發散調色盤要在 `preferences` 標記之間新增的內容。請注意，`type` 屬性指定為 ordered-diverging，即將此調色盤標識為發散調色盤。

**建立自訂發散調色盤：**

1. 在 **Preferences.tps** 檔案中的 `preferences` 標記之間，貼上以下內容。請務必使用直引號，而不要使用大括弧來分隔調色盤的名稱和類型。
    
    <color-palette name="My Diverging Palette" type="ordered-diverging">  
    <color>#eb912b</color>  
    <color>#59879b</color>  
    </color-palette>
2. 儲存 **Preferences.tps** 檔案，然後重新啟動 Tableau Desktop。
3. 開啟資料來源，如 Superstore - Sample 資料來源。
4. 按一下 **\[指派調色盤\]** 按鈕。將按色彩出現在首選項檔案中的順序來使用該調色盤中的色彩。

![編輯色彩對話方塊顯示具有特定貨幣範圍的不同調色盤以及具有自訂調色盤設定的文字編輯器。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/custom_color7_0.png)

### 使用已停用的（經典）調色盤  

在版本 10.0 中，Tableau 建立了兩個新的調色盤，更新了一些現有調色盤（例如 Tableau 10 和 Tableau 20），並停用了其他一些調色盤。如果要繼續使用已停用的某個調色盤，您可以編輯 Preferences.tps 檔案，新增該調色盤的十六進位值。可以根據需要新增任意多個色彩板。

已停用調色盤的十六進位值

下表列出了已停用的調色盤，以及您可在 Preferences.tps 檔案中使用以便還原這些調色盤的 XML 代碼和十六進位值。若按原樣使用程式碼，調色盤名稱將以 Classic 開頭，表示它們來自 10.0 版本之前的版本。在許多情況下，已停用的調色盤有更新版本。

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th style="text-align: left;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">版本 9.x 調色盤名稱</th><th style="text-align: left;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">版本 9.x 十六進位值</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: left;">Tableau 10</p><p style="text-align: left;">現在稱為 <b>Tableau Classic 10</b>。</p><p style="text-align: left;"><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-10.png" alt="十種色彩的調色盤。"></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10" type="regular"&gt;<br>&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 10 Medium</p><p>現在稱為 <b>Tableau Classic Medium</b>。</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-10-medium.png" alt="十種色彩的調色盤。"></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Medium" type="regular"&gt;
<br>&lt;color&gt;#6dccda&lt;/color&gt;
&lt;color&gt;#cdcc5d&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#ed97ca&lt;/color&gt;
&lt;color&gt;#a8786e&lt;/color&gt;
&lt;color&gt;#ad8bc9&lt;/color&gt;
&lt;color&gt;#ed665d&lt;/color&gt;
&lt;color&gt;#67bf5c&lt;/color&gt;
&lt;color&gt;#ff9e4a&lt;/color&gt;
&lt;color&gt;#729ece&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 10 Light</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-10-light.png" alt="十種柔和色彩的調色盤。"></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Light" type="regular"&gt;
<br>&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 20</p><p>現在稱為 <b>Tableau Classic 20</b>。</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-20.png" alt="二十種色彩的調色盤。"></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 20" type="regular"&gt;
&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Gray 5</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-gray5.png" alt="灰色調的調色盤"></p><p>已取代為 <span class="uicontrol">Seattle 灰色</span>。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray 5" type="regular"&gt;
&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#8f8782&lt;/color&gt;
&lt;color&gt;#414451&lt;/color&gt;
&lt;color&gt;#a5acaf&lt;/color&gt;
&lt;color&gt;#60636a&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Color Blind 10</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-color-blind.png" alt="色盲可用的調色盤"></p><p>已更新為<span class="uicontrol">色盲</span>。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Color Blind" type="regular"&gt;
<br>&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#ffbc79&lt;/color&gt;
&lt;color&gt;#a2c8ec&lt;/color&gt;
&lt;color&gt;#898989&lt;/color&gt;
&lt;color&gt;#c85200&lt;/color&gt;
&lt;color&gt;#5f9ed1&lt;/color&gt;
&lt;color&gt;#595959&lt;/color&gt;
&lt;color&gt;#ababab&lt;/color&gt;
&lt;color&gt;#ff800e&lt;/color&gt;
&lt;color&gt;#006ba4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Traffic Light</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-traffic-light.png" alt="交通燈 Tableau 調色盤。"></p><p>已更新為<span class="uicontrol">交通燈</span>。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Traffic Light" type="regular"&gt;
<br>&lt;color&gt;#9fcd99&lt;/color&gt;
&lt;color&gt;#ffdd71&lt;/color&gt;
&lt;color&gt;#f26c64&lt;/color&gt;
&lt;color&gt;#69b764&lt;/color&gt;
&lt;color&gt;#ffc156&lt;/color&gt;
&lt;color&gt;#d82526&lt;/color&gt;
&lt;color&gt;#309343&lt;/color&gt;
&lt;color&gt;#dba13a&lt;/color&gt;
&lt;color&gt;#b10318&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Purple-Gray 6</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-purple_pink_gray_6.png" alt="紫色、粉紅色和灰色 6 種色調的調色盤"></p><p>已停用。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 6" type="regular"&gt;
<br>&lt;color&gt;#d7d5c5&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#94917b&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Purple-Gray 12</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-purple_pink_gray_12.png" alt="紫色、粉紅色和灰色 12 種色調的調色盤"></p><p>已更新為<span class="uicontrol">紫-粉-灰色</span>。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 12" type="regular"&gt;
<br>&lt;color&gt;#dbd4c5&lt;/color&gt;
&lt;color&gt;#8b7c6e&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#ab6ad5&lt;/color&gt;
&lt;color&gt;#d898ba&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#b4b19b&lt;/color&gt;
&lt;color&gt;#5f5a41&lt;/color&gt;
&lt;color&gt;#ffc0da&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#a699e8&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Green-Orange 6</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-green-orange-cyan-yellow-6.png" alt="綠色、橙色和黃色 6 種色調的調色盤"></p><p>已停用。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 6" type="regular"&gt;
<br>&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Green-Orange 12</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-green-orange-cyan-yellow-12.png" alt="綠色、橙色和黃色 12 種色調的調色盤"></p><p>已更新為<span class="uicontrol">綠-橙-青色</span>。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 12" type="regular"&gt;
<br>&lt;color&gt;#ccc94d&lt;/color&gt;
&lt;color&gt;#82853b&lt;/color&gt;
&lt;color&gt;#86b4a9&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#98d9e4&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ffb977&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#acd98d&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Blue-Red 6</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-blue-red-brown-6.png" alt="藍色、紅色和棕色 5 種色調的調色盤"></p><p>已停用。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 6" type="regular"&gt;
<br>&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ea6b73&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Blue-Red 12</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-blue-red-brown-12.png" alt="包含紅色、棕色和藍色 12 種色調的調色盤。"></p><p>已更新為<span class="uicontrol">藍-紅-棕色</span>。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 12" type="regular"&gt;
<br>&lt;color&gt;#f4737a&lt;/color&gt;
&lt;color&gt;#bd0a36&lt;/color&gt;
&lt;color&gt;#ddc9b4&lt;/color&gt;
&lt;color&gt;#ac8763&lt;/color&gt;
&lt;color&gt;#b5dffd&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#ffb6b0&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#b5c8e2&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Cyclic</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-cyclic.png" alt="漸層調色盤 "></p><p>已更新為<span class="uicontrol">色調環</span>。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Cyclic" type="regular"&gt;<br>&lt;color&gt;#6f63bb&lt;/color&gt;
&lt;color&gt;#8a60b0&lt;/color&gt;
&lt;color&gt;#ba43b4&lt;/color&gt;
&lt;color&gt;#c7519c&lt;/color&gt;
&lt;color&gt;#d63a3a&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#ffaa0e&lt;/color&gt;
&lt;color&gt;#ffbf50&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#78a641&lt;/color&gt;
&lt;color&gt;#2ca030&lt;/color&gt;
&lt;color&gt;#12a2a8&lt;/color&gt;
&lt;color&gt;#1f83b4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Green</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-green.png" alt="綠色漸變"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green" type="ordered-sequential"&gt;
<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1a7232&lt;/color&gt;
&lt;color&gt;#27823b&lt;/color&gt;
&lt;color&gt;#339444&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#94bb83&lt;/color&gt;
&lt;color&gt;#bccfb4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Gray</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-gray.png" alt="灰色漸變"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray" type="ordered-sequential"&gt;
<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#282828&lt;/color&gt;
&lt;color&gt;#333333&lt;/color&gt;
&lt;color&gt;#3f3f3f&lt;/color&gt;
&lt;color&gt;#4b4b4b&lt;/color&gt;
&lt;color&gt;#585858&lt;/color&gt;
&lt;color&gt;#666666&lt;/color&gt;
&lt;color&gt;#747474&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#929292&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#b2b2b2&lt;/color&gt;
&lt;color&gt;#c3c3c3&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Blue</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-blue.png" alt="藍色漸變"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue" type="ordered-sequential"&gt;
<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#b4d4da&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-red.png" alt="紅色漸變"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red" type="ordered-sequential"&gt;
<br>&lt;color&gt;#9c0824&lt;/color&gt;
&lt;color&gt;#b10c1d&lt;/color&gt;
&lt;color&gt;#c21417&lt;/color&gt;
&lt;color&gt;#cf1719&lt;/color&gt;
&lt;color&gt;#d8392c&lt;/color&gt;
&lt;color&gt;#e35745&lt;/color&gt;
&lt;color&gt;#f57667&lt;/color&gt;
&lt;color&gt;#f89a90&lt;/color&gt;
&lt;color&gt;#eac0bd&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Orange</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-orange.png" alt="橘色漸變"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange" type="ordered-sequential"&gt;
<br>&lt;color&gt;#7b3014&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#f0c294&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Area Red</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-area-red.png" alt="紅色漸變"></p><p>已停用。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red" type="ordered-sequential"&gt;
<br>&lt;color&gt;#bd1100&lt;/color&gt;
&lt;color&gt;#c92b14&lt;/color&gt;
&lt;color&gt;#d43e25&lt;/color&gt;
&lt;color&gt;#e04e35&lt;/color&gt;
&lt;color&gt;#ea5e45&lt;/color&gt;
&lt;color&gt;#f46b55&lt;/color&gt;
&lt;color&gt;#fd7864&lt;/color&gt;
&lt;color&gt;#fe8b7a&lt;/color&gt;
&lt;color&gt;#fd9c8f&lt;/color&gt;
&lt;color&gt;#fbb3ab&lt;/color&gt;
&lt;color&gt;#f5cac7&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Area Green</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-area-green.png" alt="綠色漸變"></p><p>已停用。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Green" type="ordered-sequential"&gt;
<br>&lt;color&gt;#3c8200&lt;/color&gt;
&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#569735&lt;/color&gt;
&lt;color&gt;#60a24d&lt;/color&gt;
&lt;color&gt;#6cae59&lt;/color&gt;
&lt;color&gt;#7abc5f&lt;/color&gt;
&lt;color&gt;#8ac765&lt;/color&gt;
&lt;color&gt;#9ad26d&lt;/color&gt;
&lt;color&gt;#acdc7a&lt;/color&gt;
&lt;color&gt;#c3e394&lt;/color&gt;
&lt;color&gt;#dbe8b4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Area Brown</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-area-brown.png" alt="暖棕色漸變"></p><p>已停用。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area-Brown" type="ordered-sequential"&gt;
<br>&lt;color&gt;#bb5137&lt;/color&gt;
&lt;color&gt;#bb6348&lt;/color&gt;
&lt;color&gt;#bb7359&lt;/color&gt;
&lt;color&gt;#c08262&lt;/color&gt;
&lt;color&gt;#cc8f63&lt;/color&gt;
&lt;color&gt;#d89c63&lt;/color&gt;
&lt;color&gt;#e4aa63&lt;/color&gt;
&lt;color&gt;#f0b763&lt;/color&gt;
&lt;color&gt;#f7c577&lt;/color&gt;
&lt;color&gt;#f6d29c&lt;/color&gt;
&lt;color&gt;#f3e0c2&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red-Green Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-red-green.png" alt="從紅色到綠色的漸變。"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green" type="ordered-diverging"&gt;
<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red-Blue Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-red-blue.png" alt="從紅色到藍色的漸變"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Blue" type="ordered-diverging"&gt;
<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red-Black Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-red-black.png" alt="從紅到黑的漸變"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Black" type="ordered-diverging"&gt;
<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#383838&lt;/color&gt;
&lt;color&gt;#565656&lt;/color&gt;
&lt;color&gt;#777777&lt;/color&gt;
&lt;color&gt;#9b9b9b&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Area Red-Green Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-area-red-green.png" alt="從紅色到綠色的漸變。"></p><p>已停用。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red-Green" type="ordered-diverging"&gt; <br>&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#559633&lt;/color&gt;
&lt;color&gt;#5ea049&lt;/color&gt;
&lt;color&gt;#69aa56&lt;/color&gt;
&lt;color&gt;#75b65d&lt;/color&gt;
&lt;color&gt;#82c162&lt;/color&gt;
&lt;color&gt;#90cb68&lt;/color&gt;
&lt;color&gt;#a0d571&lt;/color&gt;
&lt;color&gt;#b1de7f&lt;/color&gt;
&lt;color&gt;#c7e298&lt;/color&gt;
&lt;color&gt;#e9dabe&lt;/color&gt;
&lt;color&gt;#fca294&lt;/color&gt;
&lt;color&gt;#fe8e7e&lt;/color&gt;
&lt;color&gt;#fd7e6b&lt;/color&gt;
&lt;color&gt;#f7705b&lt;/color&gt;
&lt;color&gt;#ef654d&lt;/color&gt;
&lt;color&gt;#e6583e&lt;/color&gt;
&lt;color&gt;#dc4930&lt;/color&gt;
&lt;color&gt;#d23a21&lt;/color&gt;
&lt;color&gt;#c82912&lt;/color&gt;
&lt;color&gt;#bd1100&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Orange-Blue Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-orange-blue.png" alt="從橙色到藍色的漸變"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-Blue" type="ordered-diverging"&gt;
<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Green-Blue Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-green-blue.png" alt="從綠色到藍色的漸變"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Blue" type="ordered-diverging"&gt;
<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#09622a&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red-White-Green Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-red-white-green.png" alt="從紅到白到綠的漸變"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green" type="ordered-diverging"&gt;
<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#297839&lt;/color&gt;
&lt;color&gt;#428f49&lt;/color&gt;
&lt;color&gt;#74af72&lt;/color&gt;
&lt;color&gt;#b9d7b7&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red-White-Black Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-red-white-black.png" alt="從紅到白到黑的漸變"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black" type="ordered-diverging"&gt;
<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#393939&lt;/color&gt;
&lt;color&gt;#575757&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#bfbfbf&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Orange-White-Blue Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-orange-white-blue.png" alt="從橙色到白色到藍色的漸變"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue" type="ordered-diverging"&gt;
<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#2e5f8a&lt;/color&gt;
&lt;color&gt;#3679a8&lt;/color&gt;
&lt;color&gt;#6a9ec5&lt;/color&gt;
&lt;color&gt;#b7cde2&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#ffc2a1&lt;/color&gt;
&lt;color&gt;#fb8547&lt;/color&gt;
&lt;color&gt;#d85a13&lt;/color&gt;
&lt;color&gt;#a84415&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red-White-Black Light</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-red-white-black-light.png" alt="從紅色到白色到黑色的淺色漸變"></p><p>已停用。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black Light" type="ordered-diverging"&gt;
<br>&lt;color&gt;#c6c6c6&lt;/color&gt;
&lt;color&gt;#d1d1d1&lt;/color&gt;
&lt;color&gt;#dddddd&lt;/color&gt;
&lt;color&gt;#e8e8e8&lt;/color&gt;
&lt;color&gt;#f3f3f3&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Orange-White-Blue Light Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-orange-white-blue-light.png" alt="從橙色到白色再到藍色的淺色漸變"></p><p>已停用。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue Light" type="ordered-diverging"&gt;
<br>&lt;color&gt;#c4d8f3&lt;/color&gt;
&lt;color&gt;#d0e0f6&lt;/color&gt;
&lt;color&gt;#dce8f8&lt;/color&gt;
&lt;color&gt;#e8effa&lt;/color&gt;
&lt;color&gt;#f3f7fd&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff5eb&lt;/color&gt;
&lt;color&gt;#ffead8&lt;/color&gt;
&lt;color&gt;#ffe0c5&lt;/color&gt;
&lt;color&gt;#ffd6b1&lt;/color&gt;
&lt;color&gt;#ffcc9e&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red-White-Green Light Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-red-white-green-light.png" alt="從紅色到白色到綠色的淺色漸變"></p><p>已停用。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green Light" type="ordered-diverging"&gt;
<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c6ebb8&lt;/color&gt;
&lt;color&gt;#d5f0ca&lt;/color&gt;
&lt;color&gt;#e3f5db&lt;/color&gt;
&lt;color&gt;#f1faed&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Red-Green Light Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/tableau-red-green-light.png" alt="從紅色到綠色的淺色漸變"></p><p>已停用。</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green Light" type="ordered-diverging"&gt;
<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c1e6b4&lt;/color&gt;
&lt;color&gt;#cae6c0&lt;/color&gt;
&lt;color&gt;#d4e6cc&lt;/color&gt;
&lt;color&gt;#dde6d9&lt;/color&gt;
&lt;color&gt;#e5e5e5&lt;/color&gt;
&lt;color&gt;#ecdbdc&lt;/color&gt;
&lt;color&gt;#f2d1d2&lt;/color&gt;
&lt;color&gt;#f8c7c9&lt;/color&gt;
&lt;color&gt;#fcbdc0&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr></tbody></table>
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd2cdc419f794e405651f24615b7b49df807b462a96b6866d4c8669126884cd9
title: 新增資料問答 (Ask Data) 的同義字
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/ask_data_synonyms.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/ask_data_synonyms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3d88155926d3a85418c1bec03b2e61a154692b460d18c9ecfe7cf2f939ef22b4
description: 「資料問答」與「指標」的重要變更
products:
  - Tableau Server
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 新增資料問答 (Ask Data) 的同義字

**「資料問答」與「指標」的重要變更**

Tableau 「資料問答」與「指標」功能於 2024 年 2 月在 Tableau Cloud 和 Tableau Server 版本 2024.2 中已淘汰。隨著自然語言技術的進步，我們正在開發一種改進的界面，讓您可以更輕鬆地提出資料問題並掌握變化。更多資訊請參閱 [Tableau AI 和 Tableau Pulse 如何重新構想資料體驗。](https://www.tableau.com/zh-tw/blog/tableau-pulse-and-tableau-gpt)

使用者可能不會使用與資料來源中相同的術語，因此資料來源擁有者和 Tableau 管理員可以為特定資料欄位名稱和值新增同義字。您輸入的同義字在整個組織內可用，這樣可以讓資料分析更加快速和方便。

**附註**：您無法使用反映標準分析字詞的同義字，例如「by」或「max」。同樣地，您無法為這些特殊類型的資料建立同義字：設定、資料桶、叢集、階層、合併欄位、表格計算或緯度和經度。

## 為特定資料來源或濾鏡新增欄位和值的同義字

1. 前往[資料來源或單個濾鏡的「資料問答」(Ask Data) 索引標籤](https://help.tableau.com/current/pro/desktop/zh-tw/ask_data_optimize.htm#Changing)。
2. 將游標暫留在左側的資料來源欄位上，然後按一下編輯欄位詳細資訊圖示（鉛筆）。
    
    ![欄位清單，其中一個值旁有編輯圖示。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/ask_data_synonyms.png)
3. 若要為欄位名稱輸入同義字，請使用「同義字」文字方塊。
4. 若要為欄位值輸入同義字，請按一下左下角的箭頭。
    
    ![含 85 個已折疊並突出顯示唯一值的行業欄位詳細資料視窗。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/ask_data_value_synonyms_collapsed.png)
    
    接著，請使用搜尋方塊來尋找特定值，並在右邊輸入其同義字。
    
    ![含 85 個唯一值，擴充以顯示行業值及其同義詞的範例的行業欄位詳細資料視窗。例如，貸方和信用合作社被顯示為銀行業的同義詞。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/ask_data_value_synonyms_expanded.png)
    
    **提示：**為使「資料問答」(Ask Data) 功能更理解使用者的問題，欄位值的同義字須是唯一且簡短的字詞。

## 為多個資料來源新增同義字

當某欄位或值在整個組織中具有類似的用法時，請使用資料角色，在多個資料來源之間套用相同的同義詞。例如，如果每個子公司的業務部門皆使用相同名稱，或如果產品線有一致的子產品集合，則資料角色是一個很好的選擇。

對同義詞使用資料角色可以節省大量時間，因為您可以在 Tableau Cloud 或 Tableau Server 中集中管理這些同義詞。從「資料問答」(Ask Data) 中，您可以發佈新的資料角色，並套用「資料問答」(Ask Data) 或 [Tableau Prep](https://help.tableau.com/current/prep/zh-tw/prep_validate_data.htm) 中建立的現有角色。

### 在新的資料角色發佈新的資料角色

1. 依照步驟，為特定資料來源[新增欄位名稱和值的同義詞](#Add)。
2. 從「資料角色」功能表，選擇「發佈資料角色」。
3. 輸入角色的名稱，然後按一下「發佈」。

### 從現有的資料角色套用同義詞

**附註：**套用現有的資料角色時，您可以僅選取有權存取的角色。

1. 前往[資料來源或單個濾鏡的「資料問答」(Ask Data) 索引標籤](https://help.tableau.com/current/pro/desktop/zh-tw/ask_data_optimize.htm#Changing)。
2. 將游標暫留在左側的資料欄位上，然後按一下編輯欄位詳細資訊圖示（鉛筆）。
    
    ![欄位清單，其中一個值旁有編輯圖示。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/ask_data_synonyms.png)
3. 從「資料角色」功能表中，選擇「套用資料角色」。
4. 輸入搜尋字詞，以縮小角色清單的範圍。然後從清單選取一個角色，並按一下「套用」。  
    
    該角色的同義詞會顯示為灰色，但您可以[在中心頁面為該資料角色編輯這些同義詞](#Edit)。
    
    ![顯示「行業」同義詞的欄位詳細資料視窗。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/ask_data_role_synonyms.png)
    
    顯示為灰色的同義詞必須在資料角色頁面上編輯。在此範例中，「區域」來自資料角色，而「垂直」專用於目前的資料來源。

### 變更或移除套用的資料角色。

**附註：**您無法變更地理欄位的內建資料來源，例如，國家/地區、州/省、省份或城市。

1. 前往[資料來源或單個濾鏡的「資料問答」(Ask Data) 索引標籤](https://help.tableau.com/current/pro/desktop/zh-tw/ask_data_optimize.htm#Changing)。
2. 將游標暫留在左側的資料來源欄位上，然後按一下編輯欄位詳細資訊圖示 ![鉛筆圖示。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/ask_data_edit_pencil.png)。
3. 按一下目前套用的資料角色名稱，並選擇「套用不同資料角色」或「移除資料角色」。
    
    ![顯示「行業」欄位的資料角色詳細資料的視窗。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/ask_data_role_menu.png)

### 編輯資料角色的欄位名稱或值的同義詞

1. 前往[資料來源或單個濾鏡的「資料問答」(Ask Data) 索引標籤](https://help.tableau.com/current/pro/desktop/zh-tw/ask_data_optimize.htm#Changing)。
2. 將游標暫留在左側的資料來源欄位上，然後按一下編輯欄位詳細資訊圖示 ![鉛筆圖示。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/ask_data_edit_pencil.png)。
3. 按一下目前套用的資料角色名稱，並選擇「檢視資料角色」。
4. 在資料角色的中心頁面上，執行以下動作：
    - 若要為欄位名稱編輯同義字，請按一下上方區塊的「同義字」。然後在文字方塊中新增或移除同義詞，然後按下「 儲存 」 。
        
        ![含編輯圖示的同義詞 UI。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/ask_data_role_browser.png)
    - 要編輯欄位值的同義詞，請按下「值 」旁邊的鉛筆圖示。
        
        ![資料角色值的編輯圖示。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/ask_data_role_value_pencil.png)
        
        然後在「同義詞」欄中編輯值 ，然後按下「 儲存 」。針對有長值清單的欄位，請使用右側的搜尋方塊縮小範圍。
        
        ![列出值及其同義詞的資料表。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/ask_data_role_value_edit.png)
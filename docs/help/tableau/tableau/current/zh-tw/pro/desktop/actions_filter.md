---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76b75516e2c59f938e503272b703778ea82e2f01341627c96101aa73326e6297
title: 篩選器動作
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/actions_filter.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/actions_filter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1cff996ce5ed094f39f71c69302f8ee029e335a5bc78797d9d33948fd9e3b100
description: Configure filter actions to pass data values from a source sheet to related target sheets.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 篩選器動作

篩選動作在工作表之間發送資訊。通常，篩選動作將選取的標記中的資訊發送到另一個顯示相關資訊的工作表中。在後臺，篩選動作將相關源欄位的資料值作為篩選器發送到目標工作表。

例如，考慮一個顯示房屋銷售價格的檢視。選取特定房屋時，篩選器動作可根據銷售價格和建築面積在不同檢視中顯示所有可比較的房屋。

**觀看視訊以檢視真實的動作範例。2 分 20 秒時講到了篩選動作。**該影片的 UI 已過時且沒有可下載的工作簿，但內容仍然相關。

## 建立或編輯篩選動作

1. 執行下列任一動作：
    
    - 在工作表上，選取\[工作表\] > \[動作\]。
    - 在儀表板上選取 \[儀表板\] \> \[動作\] 。
        
        從儀表板工作表的下拉式功能表中，還可以選取用作篩選器。在\[動作\]對話方塊中，\[已產生\]會出現在以這種方式建立的動作的預設名稱中。
        
        ![包含使用圖表作為篩選器選項的功能表。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/filter_actions1.png)
2. 在 \[動作\] 對話方塊中，按一下 \[新增動作\] ，然後選取 \[篩選\] 。或選取一個現有動作，然後選取編輯。
    
    ![動作視窗，其中包含在工作表中新增、編輯或刪除操作的選項。將展開「新增動作」幫你改，並選取「篩選器」選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/filteraction1.png)
3. 為動作指定一個名稱。
    
    ![在「新增篩選器動作」對話方塊中包含篩選器名稱的部分。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/filteraction2.png)
    
    **提示：**若您打算從工具提示功能表中開啟動作，請使用描述性名稱，以便使用者瞭解動作的用途。在\[名稱\]方塊右側的功能表中，您可以[插入從選定欄位的值取得的變數](https://help.tableau.com/current/pro/desktop/zh-tw/actions_fieldvalues_names.htm)。
4. 選取源工作表或資料來源。若選取資料來源或儀表板，則可以選取要從中開啟動作的關聯工作表。
    
    ![「新增篩選動作」對話方塊的一部分，其中突出顯示了「來源工作簿」選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/filteraction3.png)
5. 指定動作的執行方式：
    
    - 暫留—將滑鼠暫留在檢視中的標記上時執行。
    - 選取—按一下檢視中的標記時執行。若想要避免在選取多個標記時執行動作，還可選擇僅單一選取。
    - 功能表—右鍵按一下 (Windows) 或按住 Control 按一下 (macOS) 檢視中的標記，然後按一下工具提示功能表中的選項時執行。
6. 選取目標工作表。選取儀表板時，您可以選取其中一個或多個工作表。
    
    ![「新增篩選動作」對話方塊的「目標工作表」部分。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/filteraction5.png)
7. 指定在清除檢視中的選取後執行的動作。
    
    - **保留篩選器** — 繼續在目標工作表上顯示篩選後的結果。（在 Web 製作模式下，此會標記為「保留篩選的值」。）
    - **顯示所有值** — 將篩選器變更為包含所有值。
    - **排除所有值** — 將篩選器變更為排除所有值。如果在另一個工作表中選取了值，可使用此選項生成只顯示部分工作表的儀表板。
8. 指定要在目標工作表中顯示的資料。可以篩選 \[所有欄位\] 或 \[選定的欄位\] 。
9. 若已選擇選取的欄位，請按一下來源欄位欄中的下拉式功能表，然後選取一個欄位。然後選取目標資料來源和欄位。
    
    ![包含來源欄位、目標資料來源和目標欄位的資料列的資料表。資料表中的空單元格突出顯示為「按一下新增」文字。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/filteraction_web.png)
    
    **附註**：依賴[使用者函數](https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_user.htm)（例如 USERNAME()）的篩選器動作將無法工作，因為[列層級安全性](https://help.tableau.com/current/pro/desktop/zh-tw/publish_userfilters.htm)會限制對資料的存取。

## 瞭解可用目標欄位

在 \[新增篩選器\] 對話方塊中， \[目標欄位\] 下拉清單中的可用欄位受源欄位的資料類型限制。舉例來說，如果為源欄位選取文字欄位，則只能使用文字欄位作為目標。

若您連線到關聯式資料來源，即使欄位名稱不相符，您也可以跨資料來源新增工作表連結。例如，若一個資料來源有 Latitude 欄位，另一個資料來源有 Lat 欄位，您可以使用「新增篩選器」對話方塊中的下拉清單關聯這些欄位。當使用多維資料來源時，目標工作表與源工作表必須使用同一資料來源，並且源和目標欄位名稱必須相符。（在 Tableau 中，只支援 Windows 中的多維資料來源。）
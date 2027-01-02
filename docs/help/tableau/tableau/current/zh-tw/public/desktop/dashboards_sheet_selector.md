---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c11e428eac3878b4c3e1ecb5e53d6058dde9bd61ae0e775f48b19610a28c26d
title: 為儀表板建立工作表選取功能表
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/dashboards_sheet_selector.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/dashboards_sheet_selector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 90983ed534829c455b1e2db0614d7330c84383816d3ea66a5b414255455bd345
description: Create a sheet selection menu using a parameter and calculated field to swap views in a dashboard.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 為儀表板建立工作表選取功能表

使用參數和計算欄位的組合，可以建立下拉式功能表，讓使用者選擇自動展開以填入儀表板的個別檢視。

**提示：**要使用單獨的按鈕而不是單一功能表顯示工作表，請使用[「顯示/隱藏」按鈕](https://help.tableau.com/current/public/desktop/zh-tw/dashboards_create.htm#Show)。此方法較為簡便，不過每個按鈕都會顯示單獨的物件。若要離開儀表板並開啟完全不同的工作表，請使用[瀏覽物件](https://help.tableau.com/current/public/desktop/zh-tw/dashboards_create.htm#Add)。

![選取顯示全部、地圖、長條圖和折線圖選項的檢視下拉式功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/CreatingSheetSelector_Main.png)

1. 在單獨的工作表上，以右鍵按一下左側 \[資料\] 窗格的空白區域，並選取 \[**建立參數**\] 。
    
    ![在工作表上建立參數。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/sheet_selector_parameter.png)
2. 在 \[建立參數\] 對話方塊中，執行以下操作：
    
    - 輸入將出現在功能表上方的名稱，比如 \[**Select a View**\] （選取檢視）。
    - 對於 \[資料類型\] ，選取 **\[字串\]** 。
    - 對於 \[允許的值\]，選取 \[清單\]。
    - 在 \[值清單\] 下，為第一個值鍵入 **\[All\]** ，然後新增具有儀表板中每個檢視的名稱的值。
        
        ![顯示「名稱欄位」的「編輯參數」對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/CreatingSheetSelector_Parameter.png)
3. 按一下 \[**OK**\] （確定）。
4. 在任何工作表上，以右鍵按一下左側 \[資料\] 窗格的空白區域，並選取 \[**建立計算欄位**\] 。
5. 為計算指定一個描述性名稱，比如 \[Display sheet\] （顯示工作表）。在公式文字方塊中，輸入您在上面建立的參數的名稱。然後按一下 \[確定\] 。
    
    ![用於確認計算有效性的對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/CreatingSheetSelector_CalcParameter.png)
6. 開啟您排程新增到儀表板的工作表，並將新計算拖曳到 \[篩選器\] 架。然後，在 \[篩選器\] 對話方塊中執行以下操作：
    
    - 選取 **\[自訂值清單\]** 。
    - 在文字方塊中鍵入 \[**All**\] ，並按一下 **\[新增項\]** 按鈕。
    - 在文字方塊中鍵入當前檢視的名稱（比如 \[Map\] ），並按一下 **\[新增項\]** 按鈕。
    
    完成後，按一下「確定」。
    
    ![顯示「新增項目」圖示「篩選器」對話方塊以建立自訂值清單。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/CreatingSheetSelector_FilterBarChart.png)
7. 對於計劃新增到儀表板的每個工作表，重複步驟 6。
8. 選取 **\[儀表板\]** \> **\[新建儀表板\]**。
9. 從左下方的 \[物件\] 部分中，將 **\[垂直\]** 或 \[水準\] 配置容器拖到儀表板。
    
    ![將物件拖曳到儀表板上。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/sheet_selector_layout_container.png)
10. 現在，將每個工作表拖曳至以深藍色外框標識的版面配置容器。
    
    ![將兩個工作表拖曳到儀表板窗格中。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/sheet_selector_layout_container_addto.png)
11. 要顯示工作表選取器，請在檢視頂端的下拉式功能表中，選擇 \[參數\] > \[新參數名稱\]。
    
    ![將參數套用到儀表板。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/sheet_selector_parameter_apply.png)
12. 若要確保所選檢視填入儀表板，請執行以下操作：
    
    - 從每個檢視頂端的下拉式功能表中，確認_未_選擇「固定寬度」。
    - 以右鍵按一下儀表板中每個檢視的標題區域，並選取 \[隱藏標題\] 。

您的工作表選取器已準備就緒！有關類似範例，請參閱[使用參數使檢視更具交互性](https://help.tableau.com/current/public/desktop/zh-tw/changing-views-using-parameters.htm)。
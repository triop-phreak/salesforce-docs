---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 674b2ca56add71bb07ac1dfb2e3d49610a74405bffab8185d2f343b067aa776f
title: 建立進階反白顯示動作
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/actions_highlight_advanced.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/actions_highlight_advanced.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b2c50d616db1511ec0e2ecadfcf8c6ab8b9fb6756d3418b42a7eaaac99e1ffe
description: Create advanced highlight actions specifying source sheets, target sheets, and matching fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 建立進階反白顯示動作

您可以使用 \[動作\] 對話方塊定義更高級的反白顯示動作。在該對話方塊中，可指定源和目標工作表以及要用於反白顯示的欄位。按照以下步驟建立反白顯示動作。

1. 在工作表上，選取 \[工作表\] > \[動作\] 。從儀表板上選取 \[儀表板\] > \[動作\] 。
2. 在 \[動作\] 對話方塊中，按一下 \[新增動作\] 按鈕，然後選取 \[反白顯示\] 。
    
    ![新增螢光筆動作的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/highlightaction4.png)
3. 為動作命名以在 \[動作\] 對話方塊中標識它。嘗試使名稱具有說明性，例如，_Highlight Products Shipped by Delivery Truck_。您可以從下拉清單中選取變數並在名稱中使用它們。然後根據所選欄位的值填寫它們。
4. 使用下拉清單選取源工作表或資料來源。如果選取資料來源或儀表板工作表，可進一步選取其中的單個工作表。
    
    ![對話方塊顯示新增醒目提示動作的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/highlightaction6.png)
5. 選取想要觸發動作的方式。可從以下選項中選取：
    
    - 暫留 - 透過將遊標放置在檢視的標記上執行動作。此選項適合在儀表板中反白顯示和篩選動作。
    - 選取 - 透過按一下檢視中的標記執行動作。此選項適合所有類型的動作。
    - 功能表 - 以右鍵按一下（在 Mac 上，Control+按一下）檢視中選定的標記，然後在上下文功能表中選取一個選項。此選項適合篩選和 URL 動作。
6. 選取目標工作表。如果選取儀表板，可進一步選取儀表板中的單個工作表。
    
    ![可醒目提示的目標工作表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/highlightaction8.png)
7. 選取要反白顯示的欄位。從以下選項中選取：
    
    - 所有欄位 - 反白顯示目標工作表中與源工作表中所選標記相符的標記。確定相符時，會比較所有欄位。
    - 日期和時間 - 反白顯示目標工作表中日期和時間與源工作表中所選標記相符的標記。源工作表和目標工作表各自只能有一個日期欄位，不過，日期欄位可以具有不同的名稱。
    - 選定的欄位 - 根據選定的欄位反白顯示目標工作表中的標記。舉例來說，如果用 \[Ship Mode\] （裝運模式）欄位反白顯示，則會執行以下動作：反白顯示目標工作表中裝運模式與源工作表中所選標記相同的所有標記。
8. 完成後，按一下 \[確定\] 兩次，關閉對話方塊並返回檢視。

## 另請參閱

[反白顯示動作](https://help.tableau.com/current/public/desktop/zh-tw/actions_highlight.htm)

[在上下文中反白顯示資料點](https://help.tableau.com/current/public/desktop/zh-tw/actions_highlight_highlighter.htm)
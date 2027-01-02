---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 336849043737a231f0b2106b66cc353e5eacff1b070f3406f1eaa019db8d81e3
title: 動作和儀表板
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/actions_dashboards.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/actions_dashboards.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c4a721857f63ec17d5aabd8ba6df49f595f88cb8bb4984b4cfe1082d515824e
description: Configure dashboard actions to filter views, navigate sheets, and embed web pages from user interactions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 動作和儀表板

因為儀表板可能包含多個檢視，單一篩選器或反白顯示動作可能會產生廣泛的影響。儀表板也可以包含網頁物件，您可以透過互動式 URL 動作將其作為目標。

## 使用單一檢視來篩選儀表板中的其他檢視

假設您有一個儀表板，其中包含三個有關利潤的檢視：地圖、橫條圖以及客戶名稱表格。可以使用篩選動作將儀表板中的其他一個檢視（例如地圖）控制篩選器動作。當使用者選取地圖上的一個區域時，將會對其他檢視中的資料進行篩選，以便它只與該區域相關。

1. 在儀表板上，選取要用作篩選器的檢視。
2. 在檢視的快顯功能表上，選取用作篩選器。可透過按一下「作為篩選器」圖示 ![篩選器圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/action_dashboards3.png)執行相同動作。

![Tableau 中的美國東北部地圖，其中各州以藍色和橙色進行色彩編碼，並顯示用作篩選器的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/action_dashboards4.png)

如果資料來自於多個資料來源，您也可以使用篩選動作來篩選儀表板上的資料。有關詳情，請參閱 Tableau 知識庫中的[使用參數跨多個資料來源進行篩選](http://kb.tableau.com/articles/howto/filter-multiple-data-sources-using-parameter?lang=zh-tw)。

有關篩選器動作的詳情，請參閱[篩選器動作](https://help.tableau.com/current/public/desktop/zh-tw/actions_filter.htm)。

## 使用多個檢視來篩選儀表板中的其他檢視

與使用單一檢視篩選儀表板中其他檢視的方式類似，您也可以使用多個檢視作為篩選器。技巧不僅在於將這些檢視用作篩選器，還在於防止它們本身被篩選。

1. 建立或開啟至少具有三個檢視的儀表板。
    
    ![按州顯示總利潤的美國地圖，而表格則按利潤列舉前 25 位客戶。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_dashboard_multifilter1.png)
2. 選取要用作篩選器的第一個檢視（例如地圖），並從其快顯功能表中選取 \[用作篩選器\] 。
    
    ![儀表板中地圖層選項清單，包括用作篩選器、顯示頁面控制項和檢視工具列的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_dashboard_multifilter2.png)
3. 再次開啟同一檢視的快顯功能表，並選取 \[忽略動作\] 。這可確保其他篩選器動作（包括接下來將建立的動作）將不會影響此檢視。
    
    ![儀表板中地圖的選項清單，包括用作篩選器、顯示頁面控制項和視圖工具列的選項，其中突出顯示了「忽略動作」。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_dashboard_multifilter3.png)
4. 為要用作篩選器的任何其他檢視重複步驟 2 和 3。

現在，在這些控制檢視中選取標記會篩選一個或多個詳細資料檢視中的資料 - 所有這些動作都不會影響任何其他的控制檢視。

![顯示帶有美國地圖的儀表板，其中突出顯示了伊利諾伊州，並且標註方塊提供了按該州篩選的客戶資訊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_dashboard_multifilter4.png)

## 從一個檢視巡覽到另一個檢視、儀表板或本文

「前往工作表」動作可讓使用者透過選取標記或工具提示功能表項目切換到關聯工作表。

**附註：**如果要直接從一個儀表板巡覽至另一個儀表板，不需要使用者與資料互動，則可以考慮使用[巡覽物件](https://help.tableau.com/current/public/desktop/zh-tw/dashboards_create.htm#Add_objects)。

1. 從儀表板中，選取 \[儀表板\] \> \[動作\] 。
2. 在 \[動作\] 對話方塊中，按一下 \[新增動作\] ，然後選取 \[轉到工作表\] 。
    
    ![含「移至工作表」選項的「動作」對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/go-to-sheet-action-1.png)
3. 為動作指定一個名稱。（若選擇使用工具提示功能表執行動作，您在此處指定的名稱即為工具提示顯示的內容。）
    
    ![新增工作表導覽選項對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/go-to-sheet-action.png)
4. 選取將啟動動作的源工作表。
5. 指定檢視儀表板的使用者執行動作將採用的方式。\[選取\] 或 \[功能表\] 是瀏覽動作的最佳選擇。
    
    如果選擇 \[選取\]，請考慮選取 \[僅單選\]，防止使用者在選取多個標記時瀏覽到檢視以外的內容。
6. 對於 \[目標工作表\]，請選取在使用者按一下來源工作表中的標記或工具提示項目時顯示的巡覽目的地。然後按一下 \[確定\] 。

## 在儀表板中以互動方式顯示網頁（在 Tableau Desktop 中建立）

要在儀表板中顯示來自 Web 的互動資訊，可以將 URL 動作與網頁物件一起使用。例如，您有一個儀表板，顯示按國家/地區劃分的利潤。除了在儀表板中顯示利潤資料外，還想要從一個網站上顯示有關各個國家/地區的補充資訊。

**提示：**若要組織並將儀表板中的多個網頁物件作為目標，請[將其重新命名](https://help.tableau.com/current/public/desktop/zh-tw/dashboards_organize_floatingandtiled.htm#Rename)。

1. 將網頁物件拖曳到儀表板上，然後輸入 URL。
    
    ![突出顯示網頁的儀表板物件選單。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_dashboard_urlaction4.png)
2. 從儀表板中，選取 \[儀表板\] \> \[動作\] 。
3. 在 \[動作\] 對話方塊中，按一下 \[新增動作\]，然後選取 \[前往URL\]。
4. 為連接指定一個名稱。若選擇使用功能表（例如工具提示上的功能表選項）執行動作，則您在此處指定的名稱即為顯示的內容。
    
    ![儀表板新增 URL 動作以及用於命名操作的文字輸入方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_dashboard_urlaction1.png)
5. 在 \[源工作表\] 下，選取將發起動作的檢視或資料來源。舉例來說，如果希望在使用者按一下地圖工具提示上的連結時發起動作，請選取地圖檢視。
6. 指定檢視儀表板的使用者是否將執行滑鼠暫留、選取或功能表相關動作。有關詳情，請參閱[執行動作](https://help.tableau.com/current/public/desktop/zh-tw/actions_running.htm)。
7. 輸入以 http:// 或 https:// 首碼開頭的 URL，例如 `http://www.example.com`。
    
    您可以使用欄位值作為 URL 中的參數。例如，如果 \[國家/地區\] 時儀表板中的檢視所使用的欄位，您可以使用 `<Country>` 作為 URL 中的參數。有關詳情，請參閱[URL 動作](https://help.tableau.com/current/public/desktop/zh-tw/actions_url.htm)。
    
    ![儀表板新增 URL 動作，含有用於插入 URL 的文字輸入方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/actions_dashboard_urlaction3.png)
8. 對於 URL 目標，選取 \[網頁物件\]，然後選取在步驟 1 中建立的物件。
    
    觸發動作時，不需要開啟單獨的瀏覽器視窗，就能在儀表板內自動載入網頁。
    
    ![含有網頁連結的儀表板，該網頁指向巴西的維基百科條目。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dashboard2.png)
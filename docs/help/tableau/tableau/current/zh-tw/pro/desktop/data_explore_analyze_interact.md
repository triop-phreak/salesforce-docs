---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f032d9c2c21c61313e4ca50309b16dfdd80f3b1b9e57005ae43a1ef499dfc149
title: 探索和檢查檢視中的資料
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/data_explore_analyze_interact.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/data_explore_analyze_interact.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c99635c60bfd40b9c05d56e3f2428706138cd01fb9f5daca24830c0d41fd7c66
description: Explore and inspect data in a view using mark selection, tooltips, and analytics objects.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 探索和檢查檢視中的資料

當您準備瀏覽和分析您的檢視時，Tableau 會提供一些動態資料檢查工具，這些工具可幫助您將感興趣的資料分離出來。例如，如果您有包含大量資料的檢視，則可以重點關注一個特定區域，選取一組離群點，並檢視每個標記的基礎資料來源列。

## 選取標記以在檢視中反白顯示資料點

向檢視中新增反白顯示的最簡單的方法是選取想要反白顯示的標記。當您在檢視中手動選取標記時，所有其他標記都會變為灰色以將注意力吸引到所選內容上。您的選取會隨工作簿一起儲存。

有關如何使用選取工具的詳情，請參閱[選取標記](https://help.tableau.com/current/pro/desktop/zh-tw/inspectdata_pan_zoom.htm#Select)。另請參閱[圖例反白顯示](https://help.tableau.com/current/pro/desktop/zh-tw/actions_highlight_colorlegend.htm)、[在上下文中反白顯示資料點](https://help.tableau.com/current/pro/desktop/zh-tw/actions_highlight_highlighter.htm)、[反白顯示工具列按鈕](https://help.tableau.com/current/pro/desktop/zh-tw/actions_highlight_toolbar.htm)以及[反白顯示動作](https://help.tableau.com/current/pro/desktop/zh-tw/actions_highlight.htm)。

您可以選取多個標記，方法是按住鍵盤上的 Ctrl 鍵（在 Mac 上為 Command 鍵）選取每個標記。您還可以使用一種進階選取工具來選取特定形狀中的標記。

![在檢視中選取多個標記的範例](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/select_marks_highlight.gif)

您還可以選取標記和標題來篩選檢視中顯示的內容。有關更多詳情，請參閱[選取以在檢視中保留或排除資料點](https://help.tableau.com/current/pro/desktop/zh-tw/filtering.htm#SelectData)和[選取用於篩選資料的標題](https://help.tableau.com/current/pro/desktop/zh-tw/filtering.htm#SelectHeaders)。

## 使用工具提示分析所選標記

在檢視中選取一個或多個標記，然後繼續懸停在相同位置上時，將可在工具提示中找到用於檢查資料的若干選項。

<table><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 版本</b></td><td><b>Web 版本</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/inspectdata_select_marks1.png" alt="Tableau Desktop 的工具提示範例"></p></td><td><p><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/inspectdata_select_marks_web.png" alt="Web 製作的工具提示範例"></p></td></tr></tbody></table>

工具提示提供有關檢視中標記的附加資訊，並提供以下資料分析選項：

- 在檢視中僅保留所選標記。 ![只保留](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/inspectdata_select_marks5.png)
    
    有關詳情，請參閱[選取以在檢視中保留或排除資料點](https://help.tableau.com/current/pro/desktop/zh-tw/filtering.htm#SelectData)。
- 從檢視中排除所選標記。 ![排除](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/inspectdata_select_marks6.png)
    
    有關詳情，請參閱[選取以在檢視中保留或排除資料點](https://help.tableau.com/current/pro/desktop/zh-tw/filtering.htm#SelectData)。
- 基於所選標記建立群組。 ![迴紋針圖示](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/inspectdata_select_marks7.png) 有關詳情，請參閱[透過將資料分組來糾正資料錯誤或合併維度成員](https://help.tableau.com/current/pro/desktop/zh-tw/sortgroup_groups.htm)。
- 建立一個包含選定標記的集（僅限 Tableau Desktop）。 ![集合圖示](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/inspectdata_select_marks8.png) 有關詳情，請參閱[建立集合](https://help.tableau.com/current/pro/desktop/zh-tw/sortgroup_sets_create.htm)。
- 檢視所選標記的基礎資料。![檢視基礎資料圖示](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/inspectdata_select_marks9.png)有關詳情，請參閱[檢視基礎資料](https://help.tableau.com/current/pro/desktop/zh-tw/inspectdata_viewdata.htm)。

若要瞭解工具提示的相關資訊，請參閱[工具提示](https://help.tableau.com/current/pro/desktop/zh-tw/view_parts.htm#Tooltips)。

有關相關分析工具的詳情，請參閱[縮放和平移檢視，以及選取標記](https://help.tableau.com/current/pro/desktop/zh-tw/inspectdata_pan_zoom.htm)、[復原和重做](https://help.tableau.com/current/pro/desktop/zh-tw/inspectdata_undo.htm)、和[標記線](https://help.tableau.com/current/pro/desktop/zh-tw/inspectdata_droplines.htm)。

## 在工具提示中按類別反白顯示資料

如果在工具提示中包括離散（分類）維度或度量，則可以使用它們選取檢視中具有相同值的標記。如果為您的工作表開啟了「工具提示」選項，則當滑鼠懸停在這些欄位上時，這些欄位將顯示為帶底線的文字。如果按一下工具提示，則會選取檢視中具有相同值的所有標記。

在下面的範例中，當您按一下工具提示中的 Bill Shonely（客戶名稱的值）時，檢視中任何也包括 Bill Shonely 作為客戶的標記都會被選中，所有其他標記都顯示為灰色。

![工具提示篩選器範例](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tooltipselection2.png)

若要關閉或開啟此功能，請選中「編輯工具提示」對話方塊中的「允許按類別選取」核取方塊。有關設定工具提示屬性的詳情，請參閱[向標記中新增工具提示](https://help.tableau.com/current/pro/desktop/zh-tw/viewparts_marks_markproperties.htm#TooltipProp)。

## 瀏覽地圖中的資料

Tableau 地圖可幫助您快速查找位置和分析全球範圍內的資料。可透過許多方式來瀏覽地圖檢視並與其交互。您可以放大和縮小、進行平移、使用檢視工具列選取標記，甚至可以透過地圖搜尋來搜尋全球各地的位置。

![Tableau 地圖範例](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/zoom_pan_maps_srvr.png)

有關詳情，請參閱[瀏覽地圖中的資料](https://help.tableau.com/current/pro/desktop/zh-tw/maps_explore.htm)、[在地圖中搜尋位置](https://help.tableau.com/current/pro/desktop/zh-tw/maps_mapsearch.htm)以及[在地圖中測量資料點與位置之間的距離](https://help.tableau.com/current/pro/desktop/zh-tw/maps_measure_distance.htm)。

## 向檢視中新增分析物件（趨勢線、預測、參考線和區間）

從工作區左側顯示的「分析」窗格中將參考線、盒狀圖、趨勢線預測和其他項拖入檢視。透過按一下側欄頂端的索引標籤，可以在「資料」窗格與「分析」窗格之間切換：有關詳情，請參閱[將進階分析套用於檢視（\[分析\] 窗格）](environ_workspace_analytics_pane.htm)。

![「分析」窗格](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/environ_analytics_pane.png)

Tableau Desktop 分析窗格

在 Tableau Desktop 中，「分析」窗格、功能表或檢視的上下文中提供了用於將分析物件新增到檢視中的選項。舉例來說，參考線和區間可在編輯軸時找到，而趨勢線和預測可從「分析」功能表中找到。

在「分析」窗格中，能夠拖放各個選項。

在 Web 上，大多數「分析」物件都可以從「分析」窗格中獲得。

## 使用重新計算的線比較標記資料

如果檢視中有分析物件，例如平均線、常量線、趨勢線、參考線或者分佈線或區間，則在檢視中選取一個或多個標記使您能夠將所選標記的分析資料與檢視中的所有資料進行即時比較。

例如，在包含趨勢線的檢視中選取標記時，將會建立另一個重新計算的趨勢線，該趨勢線的值僅由所選標記確定，因此您可以將該趨勢與總體趨勢進行比較。

![將兩個檢視以重新計算的趨勢線進行比較](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/inspectdata_select_marks2.png)

當您在已包含分析物件的檢視中選取標記時，預設情況下將顯示重新計算的線。在 Tableau Desktop 中，如果不想建立重新計算的線，則可以將其關閉。

**關閉重新計算的線（僅限 Tableau Desktop）：**

1. 在檢視中選取一個分析物件（例如趨勢線），並按一下「編輯」。
2. 在**「編輯」**對話方塊中，清除「為反白顯示或選定的資料點顯示重新計算的線」。
    
    ![編輯對話方塊選取](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/inspectdata_select_marks3.png)

或者，您可以在檢視中以右鍵按一下（在 Mac 上，Control+按一下）一個分析物件，並清除「顯示重新計算的線」。

返回到檢視並且選取或反白顯示標記時，重新計算的線將不會出現。有關詳情，請參閱[反白顯示動作](https://help.tableau.com/current/pro/desktop/zh-tw/actions_highlight.htm)。

### 重新計算的線和反白顯示動作

重新計算的線還可在工作表和儀錶板中與反白顯示動作搭配使用。

例如，如果在儀錶板中建立反白顯示動作，則在一個工作表中選取標記時，將會反白顯示儀錶板中其他工作表中的標記。如果那些其他工作表有趨勢線、參考線或其他分析物件，則重新計算的線將在檢視更新時出現。

![重新計算的線和醒目顯示動作範例](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/inspectdata_select_marks4.png)

## 使用資料詳細資料查看視覺效果資訊

從 2019.3 開始，Tableau Server 和 Tableau Cloud 的 資料管理 供應項目中提供 Tableau Catalog。在環境中啟用 Tableau Catalog 時，您可以使用「資料詳細資訊」窗格查看視覺效果資訊。有關 Tableau Catalog 的詳情，請參閱 [Tableau Server](https://help.tableau.com/current/server/zh-tw/dm_catalog_overview.htm) 或 [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/dm_catalog_overview.htm) 說明中的「關於 Tableau Catalog」。

您在查看已發佈的檢視且您的環境中已啟用 Tableau Catalog 時，就可以在工作簿和儀表板窗格中選取檢視上方工具列中的「資料詳細資料」，以查看檢視中使用之資料的相關資訊。詳細資訊包括：

- 一張迷你圖，會顯示過去 12 週內檢視過工作表或儀表板的次數。
- 有關工作簿的資訊（名稱、專案、作者、修改日期、資料品質警告）。
- 工作表或儀表板中使用的資料來源。
- 使用中的欄位清單。選取欄位可查看欄位中繼資料，例如描述或計算。

![資料詳細資訊範例窗格](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dm_data_details_sparkline.png)

「資料詳細資料」窗格中的連結會將您帶往該項目，且以單獨的視窗開啟。

如果檢視、工作簿或儀表板中使用之任何資料的歷程出現資料品質警告，則「資料詳細資訊」索引標籤會顯示內含白色驚嘆號的藍色圓圈。按一下「資料詳細資料」索引標籤，然後按一下資料品質警告，即可查看警告的詳細資料。

![查看資料品質警告詳細資訊](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dm_data_details_dqw.png)

### 高可見性資料品質警告

當資料項目擁有者或管理員等人員將資料品質警告標示為重要警告時：

- 任何人開啟的已發佈檢視若使用了受影響的資料，即會出現一則通知，其中包含指向「資料詳細資訊」窗格的連結：  
      
    ![資料品質警告資訊出現在檢視中](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dm_dqw_hv_alert.png)
- 在「資料詳細資訊」窗格上（以及 Tableau 中的其他位置），會使用黃色警告符號提高警告的可見性：  
      
    ![「資料詳細資訊」窗格中的高可見性資料品質警告](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dm_dqw_hv_datadet.png)

### 欄位可以顯示上游描述

如果檢視中使用的欄位在工作簿中沒有描述，Catalog 可以查詢並顯示其欄位與列上游的描述（若存在）。如果發行資料來源是上游且有此欄位的描述，此「資料詳細資訊」窗格就會顯示該欄位描述。如果沒有，此欄位就會從該欄位在上游表中參照的欄來顯示描述。

欄位從上游來源獲得其描述時，「描述」旁邊會顯示一個資訊圖示，指出該描述是從何處而來的。

![資訊圖示文字描述說明的來源](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/dm_data_details_description.png)

有些欄位（例如導出欄位）、群組欄位或集合欄位不支援從上游來源顯示描述。此外，工作簿和資料源不支援顯示上游欄位或列描述。

有關新增描述的資訊，請參閱[管理 Web 內容](https://help.tableau.com/current/pro/desktop/zh-tw/qs_content_page.htm#add-or-edit-descriptions)中的《新增或編輯描述》。

## 此區段的其他文章
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d29c8518985dc8f57571e00d4b23a1841c543eb9369a92878416dc483d7a20ce
title: 「資料來源」頁面
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/environment_datasource_page.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/environment_datasource_page.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df4b0845eb6311ffcc80fdef110d55840c8e7857a24e13a5d39ad4ba4ce0d0ee
description: "Understand the Data Source page areas: left pane, canvas, data grid, and metadata grid."
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 「資料來源」頁面

在 Tableau 中進行分析期間，您可以靈活地修改資料來源。這可以在資料來源頁面上完成，在與資料建立初始連線後，Tableau 會將您導向至該頁面。此外，您可以透過從工作簿中的任何位置選取**「資料來源」**索引標籤來存取資料來源頁面。

資料來源頁面通常包含四個主要區域：左側窗格、畫布、資料格和中繼資料或語意格。

![資料來源頁面，識別四個主要區域：左窗格、畫布、資料格和中繼資料格。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/environ_workspace_datasource_page.png)

**A.** [左側窗格](#Left)：顯示已連線資料來源以及有關資料的其他詳細資訊。

**B.** [畫布](#Canvas)：邏輯層 — 畫布開啟後會顯示邏輯層，您可以在其中建立邏輯資料表之間的關係。

**C.** [畫布](#Canvas)：實體層 — 按兩下邏輯層中的資料表即可進入實體層，您可以在其中新增資料表之間的聯結和聯集。

**D.** [資料格](#Data)：顯示 Tableau 資料來源中包含的前 1000 列資料。

**E.** [中繼資料格](#Metadata)：以列的形式顯示資料來源中的欄位。

[回到頁首](#top)

* * *

## 左側窗格

資料來源頁面的左側窗格顯示有關資料的詳細資訊。也就是 Tableau Desktop 連線到的資料。您也可以使用左側窗格新增與資料來源的更多連線來建立跨資料庫聯接。

- 對於基於檔案的資料，左側窗格會顯示檔案名稱和檔案中的工作表。
- 對於基於關聯的資料，左側窗格會顯示伺服器、資料庫或結構描述以及資料庫中的資料表。
- 對於多維資料集（多維）資料，左側窗格不會顯示。

## 畫布

在 Tableau 中連線到關聯式資料來源和基於檔案的資料來源時，可以將表格拖曳到畫布區域上，以開始設定資料來源。畫布分為兩個概念層：邏輯層和實體層。預設情況下，會顯示邏輯層，展示邏輯資料表之間的關係。若要切換到實體層，請按兩下邏輯資料表，然後開始在實體層中的資料表之間建立聯結和聯集。

邏輯資料表可以具有顯示在其工具提示中的描述。這些工具提示僅出現在「資料來源」索引標籤中。

若要新增說明，請在畫布中選取一個資料表，然後按一下底端窗格中說明旁邊的編輯圖示（鉛筆）。

![含欄位描述以及底部窗格的描述區段周圍的醒目提示的表工具提示](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/environ_workspace_datasource_tabledescriptions.png)

對於 Web 製作，說明中的任何連結都是即時連結，可以按一下直接開啟。

**Cube**

使用多維資料集資料來源時，資料來源頁面的頂端區段將顯示可用的目錄、查詢和多維資料集。這可讓您在 Tableau 中透過多維資料集來源連線到資料並進行分析。

### 重新整理資料來源

可以在資料發生變更時更新資料，具體取決於連線的資料類型。例如，若您連線到資料擷取，可以使用窗格左側「連線」區域旁的**「重新整理」**按鈕來對其進行重新整理。

有關重新整理選項的詳細資訊，請參閱[重新整理資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/refreshing_data.htm)。

有關重新整理資料擷取的詳細資訊，請參閱[重新整理擷取](https://help.tableau.com/current/pro/desktop/zh-tw/extracting_refresh.htm)。

## 資料格

若要分析 Tableau 資料來源中的欄位和前幾列資料，請使用資料格。資料格允許對 Tableau 資料來源進行語意修改，例如對欄位進行排序或隱藏欄位、重新命名欄位、建立計算以及新增別名。在邏輯層中工作時，可以檢視特定於所選表的資料。

實體層會顯示由聯結和聯集產生的合併資料。對於擷取模式下的 Web 資料連接器、基於檔案和關聯的資料來源，資料格會提供對擷取資料的存取權，包括僅擷取計算。

- 在邏輯層中，您可以查看所選資料表的資料。
- 在實體層中，您會看到基於聯結與聯集的合併資料。

選取欄位

若要在資料格中選取多個欄位，請選取一個欄，然後拖曳滑鼠以選取更多欄。

若要選取所有欄位，請按一下資料格左上角的區域，如下圖所示。

![圖表，顯示在網格左上角按一下何處可以選取所有欄位。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/environ_workspace_datasource_preview_click.png)

**附註：**對於多維資料集（多維）資料，不會顯示資料格。

## 中繼資料格

中繼資料格會將資料來源中的欄位顯示為列，方便您分析語意並執行重新命名欄位或隱藏多個欄位等工作。連線到多維資料集或某些僅包含擷取的資料時，預設會顯示中繼資料格。
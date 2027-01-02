---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ddbc5d5f1247beb7e4ad67b4564ce870f5defbb5304cd8d65dc00f7e9693c921
title: 檢視資料模型
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/viewdatamodel.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/viewdatamodel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 945656b9f5d3bd5c5569b2fbb2797ce25ecfc36272e086d337b3298c465c843e
description: Use View Data Model to understand the structure of your data source.
---
[跳至主要內容](#main-content)

# 使用檢視資料模型了解資料來源

檢視資料模型可讓您在視覺效果內容中查看資料來源的結構。可以在工作表索引標籤上開啟一個對話方塊，而不是在視覺效果和資料來源索引標籤之間來回切換來驗證表的相關性。與計算編輯器一樣，此對話方塊可讓您在開啟的情況下與視覺效果進行互動。

## 開啟檢視資料模型

若要存取「檢視資料模型」對話方塊，請開啟工作表功能表並選取檢視資料模型。

- 也可以使用鍵盤捷徑 Ctrl+Shift+I （Windows） 或 Command+Shift+I （Mac）。

這將出現一個對話方塊，其中顯示活動資料來源的資料模型，作為建立視覺效果時的視覺輔助工具。

![開啟「檢視資料模型」對話方塊的 Tableau 製作 UI](/tableau/current/zh-tw/public/desktop/zh-tw/Img/viewdatamodel.png)

## 使用檢視資料模型

**隱藏未使用的表**

隱藏未使用的表開啟後，在視覺效果中新增和移除欄位將自動更新檢視資料模型圖。這對於[了解具有多個基底資料表的資料來源中的欄位層級相關性](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/zh-tw/datasource_mfr_multiple_base_tables.htm#fieldlevel-latedness-in-the-analysis&sa=D&source=文件&ust=1732549180113477&usg=AOvVaw3EpjTNuL_nmSIkkr5zC28v)特別有用。

**查看欄位來自哪個表**

選取架上的欄位以查看資料模型醒目提示其本機表。在此影像中，「色彩」架上的**「公車乘客」**欄位來自**「學生」**資料表，該表周圍的光芒表說明這一點。

![](/tableau/current/zh-tw/public/desktop/zh-tw/Img/viewdatamodel_indicatedtable.png "檢視資料模型對話方塊中相關表周圍的發光效果")

**唯讀**

檢視資料模型是唯讀的，不允許檢查資料模型的詳細資訊（例如關係子句或關係的效能選項設定，或表的基礎實體層）。這些詳細資訊僅在「資料來源」索引標籤上可用。

## 處理多個資料來源

檢視資料模型顯示使用中資料來源。哪個資料來源被視為使用中資料取決於視覺效果中是否有欄位。

- **如果工作表索引標籤至少有一個欄位正在使用**，無論在「資料」窗格中選取什麼資料來源，該對話方塊都會始終顯示該資料來源。
    - 對於具有使用中資料混合的多維資料集資料來源或工作表，無法顯示資料模型。
- **如果工作表索引標籤為空**，檢視資料模型對話方塊將顯示在資料窗格中選取的任何資料來源。可以在資料來源之間切換以依序檢視每個資料模型。
- **如果有地圖圖層**涉及多個資料來源，哪個地圖圖層處於使用中就決定哪個資料來源處於使用中。

## 隱藏未使用的表

透過切換隱藏未使用的表，可以在查看整個資料來源和僅顯示視覺效果中使用的表的精簡版本之間進行變更。在此內容下，_使用中_表示該表：

- 在視覺效果中有一個欄位。
- 是一個傳遞表，用於將視覺效果中使用的欄位與彼此之間沒有直接關係的表關聯起來。

![當視覺效果中僅使用兩個欄位時，檢視資料模型對話方塊顯示三個表](/tableau/current/zh-tw/public/desktop/zh-tw/Img/viewdatamodel_passthroughtable.png)

在本案例中，視覺效果由兩個欄位組成，一個來自「庫存」表，一個來自「子類別」表。產品表出現在以下情況：隱藏未使用的表之所以開啟，是因為庫存表和子類別表都與產品相關，但彼此不直接相關。產品是一個傳遞表，在資料模型圖中是必需的。

**附註**：隱藏未使用的表不適用於空白工作表。
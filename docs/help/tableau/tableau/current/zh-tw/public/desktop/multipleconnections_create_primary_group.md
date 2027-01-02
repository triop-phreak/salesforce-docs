---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fdf8d0bdc9463c2ed35ca9ce31c1b38bf19cb096d95788ab8a6e84341b21d42c
title: 將欄位併入主資料來源
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/multipleconnections_create_primary_group.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/multipleconnections_create_primary_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68544bc32d7017dcfdb7863e923ca4b357cd537152d283f4f29074077d90e592
description: Use a primary group to bring only needed fields from a secondary data source.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 將欄位併入主資料來源

資料混合是一種合併資料的方法。資料混合的工作方式是：使用從屬資料來源中的資料補充主要資料來源中的資料。

在只需要從屬資料來源中的_部分_資料的情況下，您可以建立一個主群組以僅將您需要的欄位併入主要資料來源。這樣就不需要從屬資料來源，從而可減小工作簿的大小，並可提高工作簿效能。

例如，假設您有兩個資料來源：Superstore 和 Population。Superstore 資料來源包含大量資料，但最重要的是，它包含市/縣以及每個市/縣與之關聯的區域的資料。Population 資料來源包含市/縣及人口資料，但不包含任何有關區域的任何資料。在這種情況下，您可以混合 Population 和 Superstore 資料來源來建立一個主群組。這樣您就可以將 Superstore 資料來源中的 \[Region\] （區域）欄位拉入 Population 資料來源，從而就不需要同時有 Superstore 資料來源。

### 混合兩個資料來源並建立一個主群組

1. 下載並開啟 Tableau Public 中提供的以下工作簿。
    
    1. 轉到 [https://public.tableau.com/profile/tableau.docs.team#!/vizhome/BringaFieldintothePrimaryDataSource/Sheet1](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/BringaFieldintothePrimaryDataSource/Sheet1)。
    2. 按一下右上角的 \[下載工作簿\] ，然後開啟工作簿。
    
    在工作簿中， \[State\] （市/縣）維度已在 \[列\] 架上，從而成為檢視中的第一個欄位，並建立了 Population 資料來源作為該工作表的主要資料來源。Superstore 資料來源也包括在工作簿中，並充當從屬資料來源。
2. 在 \[資料\] 窗格中，選取 \[Superstore\] ，然後將 \[Region\] （區域）維度拖到 \[列\] 架上，放在 \[市/縣\] 前面。
    
    該檢視顯示來自 Superstore 資料來源（從屬資料來源）中的區域以及與這些區域相關聯的 Population 資料來源（主要資料來源）中的市/縣。Population 資料來源（主資料來源）中有兩個市/縣（阿拉斯加和夏威夷）與特定區域不相關聯。這兩個市/縣已指派給 \[Null\] 區域。
    
    ![資料表顯示已指派給 Null 區域的阿拉斯加和夏威夷。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/create-primary-group-null.png)
3. 從 Superstore 資料來源（從屬資料來源）中以右鍵按一下 \[列\] 架中的 \[Region\] （區域）欄位，並選取 \[建立主要群組\] 。
4. 在 \[編輯群組\] 對話方塊中，將 \[Alaska\] （阿拉斯加）和 \[Hawaii\] （夏威夷）（從 \[null\] 區域）拖到 **\[West\] （西部）**區域。此工作將 \[Null\] 區域中 Population 資料來源（主要資料來源）中的市/縣指派到一個區域中。
    
    ![將阿拉斯加從南部群組移至西部群組的「編輯群組」對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/create-primary-group-edit-group.png)
5. 按一下 \[確定\] 關閉 \[編輯群組\] 對話方塊。
6. 在 \[資料\] 窗格中，選取 \[State\] （市/縣）資料來源（從屬資料來源）。現在您將看到一個新群組欄位列在 Population 資料來源（主要資料來源）中，名為 \[State (group)\] （市/縣（群組））。
7. 將 **\[State (group)\] （市/縣（群組））**維度拖到 \[列\] 架中的 \[Region\] （區域）維度上以替換它。
8. 將 \[2016 Population\] （2016 年人口）度量拖到 \[欄\] 架，以查看基於 Superstore（從屬）資料來源中的區域的人口。
9. （可選）您可以關閉 Superstore 資料來源（從屬資料來源），然後繼續進行分析。您也可以發佈資料來源或沒有從屬資料來源的工作簿。這是因為您正在使用的來自從屬資料來源的欄位（ **\[Region\] （區域）**）已經被您在主要資料來源中建立的主要群組欄位所取代。
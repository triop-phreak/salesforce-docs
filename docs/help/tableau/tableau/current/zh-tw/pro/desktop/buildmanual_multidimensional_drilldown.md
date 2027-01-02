---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a30c77cf10fa917bca9710d8209e1015b9f50b340d2a33e605754ad3c882443
title: 在多維資料集資料來源分層結構中下鑽和上鑽
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/buildmanual_multidimensional_drilldown.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/buildmanual_multidimensional_drilldown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1df9d965a3536b7242abdb77a90207703b60921d01821044239e5074cf99a7e6
description: Drill up and down through cube data source hierarchies to navigate levels of detail.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 在多維資料集資料來源分層結構中下鑽和上鑽

**附註**：以下內容僅適用於某些多維資料來源。

多維（多維資料集）資料來源包含分層結構。下鑽或上鑽是導航分層結構的最有用方法之一。例如，如果您在檢查不同年份的銷售總額，則可以下鑽查看每年所有月份的銷售額。或者，如果您在檢查所有月份的銷售總額，則可上鑽查看每年的銷售額。

## 多維資料集資料來源中的分層結構

**連接到多維資料集資料來源時，您無法在 Tableau 中創建或自訂分層結構。**必須先在多維資料集中創建分層結構，**之后**在 Tableau 中連接到該多維資料集。

“資料”窗格中顯示的分層結構帶有以下圖標： ![cube\_hierarchy1.png](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/cube_hierarchy1.png)

您可以在下面看到一個分層結構的示例：

![擴展了產品類別層次結構，包括產品類別、子類別和產品名稱。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/cube_hierarchy2.1.png)

**附註**：您只能在屬於分層結構一部分的字段中進行上鑽查詢或下鑽查詢。

## 針對分層結構中的**所有**維度成員進行上鑽查詢和下鑽查詢

針對分層結構中的所有維度成員進行上鑽查詢或下鑽查詢：

- 在 \[欄\] 或 \[列\] 功能區或“標記”卡上，單擊字段上的加號 (+) 進行下鑽查詢，或單擊減號 (-) 進行上鑽查詢。
    
    ![ 在分層結構中針對所有維度成員進行向上切入查詢或向下切入查詢：](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/cube_hierarchy5.gif)

## 針對分層結構中的**單獨**維度成員進行上鑽查詢和下鑽查詢

針對分層結構中的單獨維度成員進行下鑽查詢和上鑽查詢：

- 右鍵單擊表標題，并選擇“下鑽查詢”或“上鑽查詢”。
    
    ![在分層結構中針對單獨維度成員進行向下切入查詢或向上切入查詢：](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/cube_hierarchy6.gif)
    
    這通常稱為非統一下鑽，因為您只顯露相關成員，而不是顯露給定級別的所有成員。
    
    例如，針對所有維度成員的下鑽查詢與針對單獨維度成員的下鑽查詢可能會有所不同，如下所示。
    
    **單獨維度成員：Bikes**
    
    ![顯示按產品類別和子類別分類的銷售額的資料表。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/cube_hierarchy3.png)
    
    **所有維度成員**
    
    ![顯示按產品子類別分類的銷售額的資料表。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/cube_hierarchy4.png)

之所以使用非統一下鑽查詢，原因之一是會出現資料來源具有參差不齊分層結構（不對稱布局）的情況。您也可能希望只查看相關成員的子級。

**附註**：下鑽查詢和上鑽查詢會對資料進行篩選。
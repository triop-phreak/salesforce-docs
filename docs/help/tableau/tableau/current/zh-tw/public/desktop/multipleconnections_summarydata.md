---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 784fc7284fe1928e4f83e9ec0fe18743e512f1d9ff4796374b67fac8fdd4f33c
title: 對摘要資料進行混合
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/multipleconnections_summarydata.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/multipleconnections_summarydata.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a271bc0db5a0de7c967ff1fac046f97409345bfd9c1c84d7cec088a3dffeccb1
description: Use data blending to combine primary data with summary data from a large source.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 對摘要資料進行混合

資料混合是一種合併資料的方法。資料混合的工作方式是：使用從屬資料來源中的資料補充主要資料來源中的資料。

當您使用的其中一個資料來源很大時，可透過使用資料混合將主資料來源中的資料與從屬資料來源（大資料來源）中的摘要資料合併，從而縮短查詢時間。

例如，假設您有以下兩個資料來源： \[Store - North\] 和 \[Store - South\] 。\[Store - North\] 是主要資料來源， \[Store - South\] 是很大的從屬資料來源。若要在使用像 \[Store - South\] 這樣的大型資料來源時縮短查詢時間，您可以使用資料混合，僅將很大的從屬資料來源 (Store - South) 中的摘要資料與可能更快的較小主要資料來源 (Store - North) 中的資料混合。

若要對摘要資料進行混合，您可以執行以下操作：

1. 在資料來源之間建立關係。
2. 將從屬資料來源中的摘要資料併入主要資料來源。
3. 將主要資料來源資料與從屬資料來源中的摘要資料進行比較。

## 步驟 1：在主要資料來源與從屬資料來源之間建立關係

1. 從 Tableau Public 下載並開啟以下內容。
    
    1. 轉到 [https://public.tableau.com/profile/tableau.docs.team#!/vizhome/BlendonSummaryData/Sheet1](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/BlendonSummaryData/Sheet1)。
    2. 按一下右上角的 \[下載工作簿\] 。
    
    在工作簿中， \[Order Date\] （訂單日期）維度已在 \[欄\] 架上，從而成為檢視中的第一個欄位，並建立了 _\[Store - North\] （商店 - 北部）_作為該工作表的主要資料來源。_\[Store - South\] （商店 - 南部）_資料來源也包括在工作簿中，並充當大型從屬資料來源。
2. 選取 \[資料\] \> \[編輯關係\] 。
3. 在 \[關係\] 對話方塊中，選擇 \[自訂\] ，然後按一下 \[新增\] 。
4. 在 \[新增/編輯欄位對應\] 對話方塊內的兩個清單中，按一下 \[Order Date\] （訂單日期）旁邊的箭頭，選取 **Year(Order Data)**，然後按一下 \[確定\] 。
5. 在 \[關係\] 對話方塊中，再次按一下 \[新增\] 。
6. 在 \[新增/編輯欄位對應\] 對話方塊內的兩個清單中，按一下 **\[Prod Type 1\] （產品類型 1）**，然後按一下 \[確定\] 。
    
    ![已選取自訂的關係對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/blending_summary_relationship.png)

## 步驟 2：將摘要資料從從屬資料來源納入主要資料來源

1. 在 \[資料\] 窗格中，選取 \[Store - North\] （商店 - 北部）資料來源。
2. 選取 \[分析\] \> \[建立計算欄位\] 。
3. 在計算對話方塊中，執行以下操作：
    
    1. 在名稱文字方塊中，輸入 **\[Sales for Store - South\] （商店的銷售額 - 南部）**。
    2. 在公式文字方塊中，鍵入 ZN 函數、SUM 函數和 \[Store - South\] （商店 - 南部）資料來源中的 \[Sales Totals\] （銷售總額）欄位。
        
        您的公式應如下所示：`ZN(SUM([Store - South].[Sales Total]))`
        
        此公式從大型從屬資料來源中只擷取銷售資料。
        
        ![計算商店總銷售額的公式。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/blending_summary_secondarycalc.png)
4. 選取 \[分析\] \> \[建立計算欄位\] 。
5. 在計算對話方塊中，執行以下操作：
    
    1. 在名稱文字方塊中，輸入 **\[Total Sales (North and South)\] （銷售總額（北部和南部））**。
    2. 在公式文字方塊中，鍵入以下內容：
        
        `IF ISNULL([Sales for Store - South]) THEN 0 ELSE [Sales for Store - South]END`
        
        `+`
        
        `IF ISNULL (SUM([Sales Total])) THEN 0 ELSE SUM([Sales Total]) END`
        
        此公式會將大型從屬資料來源中的銷售資料新增到主要資料來源中的銷售資料，以獲得 \[Store - South\] （商店 - 南部）和 \[Store - North\] （商店 - 北部）的組合銷售額。
        
        ![顯示計算總銷售額的公式代碼的視窗。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/blending_summary_combinedcalc.png)

## 步驟 3：將要資料來源資料與從屬資料來源的摘要資料進行比較

1. 從 \[資料\] 窗格中，將 **\[Order Date\] （訂單日期）**拖到 \[欄\] 架，將 **\[Prod 1\] （產品 1）**拖到 \[列\] 架。
2. 將 **\[度量名稱\]** 拖到 \[列\] 架，然後拖到 \[篩選器\] 架。
3. 在 \[篩選器\] 對話方塊中，按一下 \[無\] ，然後選中 **\[Sales Total\] （銷售總額）**、 **\[Sales for Store - South\] （商店的銷售額 - 南部）**和 **\[Total Sales (North and South)\] （銷售總額（北部和南部））**核取方塊。
    
    ![選取並突出顯示以下值的「篩選器」對話方塊：銷售總額、商店銷售 - 南部和銷售總額（北部和南部）。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/blending_summary_filter.png)
4. 從 \[資料\] 窗格中，將 **\[度量值\]** 拖到 \[文字\] 。

最終結果是一個針對訂單年份和產品類別匯總主要資料來源和從屬資料來源資料的檢視。

![依產品類型和年份顯示銷售額的儀表板。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/blending_summary_final.png)

**附註：** \[Store - North\] （商店 - 北部）和 \[Store - South\] （商店 - 南部）中的範例銷售資料相同，因此會針對 **\[Sales Total\] （銷售總額）**和 **\[Sales for Store - South\] （商店的銷售額 - 南部）**欄位產生相同的結果。
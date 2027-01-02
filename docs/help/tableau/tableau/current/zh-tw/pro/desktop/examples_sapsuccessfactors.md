---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ade0a00090a6943fe163afd731af0fafe27389a186b5647cf4e039b17a5f21b
title: SAP SuccessFactors
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_sapsuccessfactors.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_sapsuccessfactors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 95be7cae61ed0e7671e1577b11403ab53dc3f7e44ecbcfc49393e35e7a80f822
description: Connect Tableau to the SAP SuccessFactors application and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[跳至主要內容](#main-content)

# SAP SuccessFactors

本文將介紹如何將 Tableau 連線到 SAP SuccessFactors 應用程式，並設定資料來源。

## 開始之前

在開始之前，請收集以下連線資訊：

- 環境帳號 ID
- 認證資訊

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明。

## 進行連線並設定資料來源

1. 啟動 Tableau，然後在連線下選取 SuccessFactors。有關資料連線的完整清單，請在至伺服器下面選取更多。然後執行以下操作：
    
    1. 輸入應用程式 ID。
    2. 輸入認證資訊。
    3. 選取**登入**。
    
    **附註：**若 Tableau 無法建立連線，請驗證您的認證是否正確。若仍然無法連線，請聯絡您的網路管理員或資料庫管理員。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。例如，使用可幫助其他使用者確定要連線到哪個資料來源的資料來源命名約定。
    2. 從**資料庫**下拉清單中，選取資料庫。
    3. 在**資料表**下，選取資料表或使用搜尋欄位按名稱搜尋資料表。
    
    ## 另請參閱
    
    - [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
    - [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。
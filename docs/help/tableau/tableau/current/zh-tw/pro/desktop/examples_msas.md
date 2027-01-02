---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bff36a67f1348f16154b0137af2c6d0c447904c3e12ebf833e3ed94617d5868d
title: Microsoft Analysis Services
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_msas.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_msas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e714d1b526768431c2d12f32b9ceb0146b753090f59a9918ee117930b67c960c
description: Connect Tableau to a Microsoft Analysis Services database and set up the data source.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# Microsoft Analysis Services

本文介紹如何將 Tableau 連線到 Microsoft Analysis Services 資料庫並設定資料來源。

## 開始之前

在開始之前，請收集以下連線資訊：

- 對於遠端 Cube 檔案：伺服器名稱或 URL（如果使用 HTTP 連線到伺服器）
- 若為本機 Cube 檔案：檔案名
- 驗證方法：Windows 驗證或使用者名和密碼

在 Windows 電腦上將此連接器與 Tableau Desktop 搭配使用。

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明。

## 進行連線並設定資料來源

1. 啟動 Tableau，然後在連線下，選取 Microsoft SQL Server Analysis Services。有關資料連線的完整清單，請在 \[至伺服器\] 下面選取 \[更多\]。然後執行以下操作：
    
    1. 選取是連線到伺服器上的遠端 Cube 檔案還是連線到本機 Cube 檔案。
        
        若要連線到遠端 Cube 檔案，請選取 \[伺服器\] 並在文字方塊中輸入伺服器的名稱。如果要使用 HTTP 連線到伺服器，則可輸入 URL 作為伺服器名稱。
        
        若要連線到本機 Cube 檔案，請選取 \[本機 Cube 檔案\] ，並選取 \[瀏覽\] 以巡覽到電腦上的 Cube 檔案。
    2. 選取登入到伺服器的方式。指定是使用 Windows 驗證還是特定使用者名和密碼。如果該多維資料集由密碼保護，而您不在 Kerberos 環境中，則您必須輸入使用者名和密碼。
        
        指定是使用 Windows 驗證還是特定使用者名和密碼。
    3. 選取 \[登入\]。
        
        如果 Tableau 無法建立連線，請驗證您的認證是否正確。如果仍然無法連線，則說明您的電腦在定位伺服器時遇到問題。請聯絡網路管理員或資料庫管理員以取得更多協助。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 選取一個資料庫。
    3. 從資料庫中選取一個多維資料集。
    4. 選取工作表索引標籤以開始分析。

## 不相容的度量和維度

使用 Microsoft Analysis Services 多維資料集在 Tableau 中構建視圖時，您可能會看到某些欄位以灰色醒目顯示，或者您可能會在視圖中的欄位上看到警告符號，並顯示錯誤訊息 \[此度量與此視圖中的一個或多個維度不相容\] 。之所以發生此問題，是因為有些度量和維度一同放入視圖可能沒有什麼意義。例如，您可能有一個 \[銷售定額\] 度量。如果產品沒有銷售定額，則將該度量放在包含此產品的維度上沒有意義。

![「列」窗格中的欄位旁邊出現一個警告圖示。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/msas1.png)

Tableau 可將不相關的維度和度量醒目顯示為灰色，從而幫助您確定可有效同時使用的維度和度量。因此，在上例中，在將 \[銷售定額\] 放在架上時，產品維度將醒目顯示為灰色。醒目顯示的維度不會被停用，仍可以新增到視圖中。在將不相容度量新增到視圖時，該度量將標有一個警告符號。有關使用多維資料集的詳情，請參閱[多維資料集資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/cubes.htm)。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。
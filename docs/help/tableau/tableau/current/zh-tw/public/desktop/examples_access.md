---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b6efad35972c92769397fb988e07714da47ae3c33efda7980091f201e655211
title: Microsoft Access
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/examples_access.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/examples_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a15b3956da35b982b7965e11e11a88ee28f0e722726f43a9aa906d05317c712
description: Connect Tableau to a Microsoft Access database file and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[跳至主要內容](#main-content)

# Microsoft Access

本文介紹如何將 Tableau 連線到 Microsoft Access 檔案（\*.mdb、\*.accdb）並設定資料來源。Tableau 支援除 OLE 物件和超連結之外的所有 Access 資料類型。

## 開始之前

在開始之前，請收集以下連線資訊：

- Access 檔案名。
- 如果該檔案受密碼保護，您需要資料庫密碼。
- 如果該檔案具有工作群組安全性，則您需要工作群組安全認證：
    
    - 工作群組檔案名
    - 使用者
    - 密碼

在 Windows 電腦上將此連接器與 Tableau Desktop 搭配使用。

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明。

## 進行連線並設定資料來源

1. 啟動 Tableau，然後在「連線」下選取 Microsoft Access，選取要連線的 Access 檔案，然後選取「登入」。
    
    - 密碼保護-如果 Access 檔案受密碼保護，請選取 \[資料庫密碼\] ，然後輸入密碼。
    - 工作群組安全性保護-如果 Access 檔案受工作群組安全性保護，請選取 \[工作群組安全性\] ，然後在對應的文字欄位中輸入 \[工作群組檔案\] 名稱、 \[使用者\] 和 \[密碼\]。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。 預設名稱是基於檔案名自動產生的。
    2. 將一個表拖到畫布上。可拖動表或查詢。
    3. 選取工作表索引標籤以開始分析。
        
        使用自訂 SQL 連線到特定查詢，而非整個資料來源。有關詳情，請參閱[連線到自訂 SQL 查詢](https://help.tableau.com/current/public/desktop/zh-tw/customsql.htm)。

**附註：** 如果 Access 檔案中包含寬度超過 254 個字元的列，則 Tableau 將無法使用這些欄位。請在連線 Tableau 之前，從表中移除這些列或者修改這些列以使其寬度在 254 個字元以內。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/public/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/public/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。
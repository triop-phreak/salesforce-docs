---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b67b772e4126f07c61403ea97aa8d4921256aca77e426d1988aebc851e993dd0
title: SAP Sybase IQ
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_sybaseiq.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_sybaseiq.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a3977f6b471c154eb8389788c494854db3eb19a4aae65164393b7cdfae3774a2
description: Connect Tableau to an SAP Sybase IQ database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[跳至主要內容](#main-content)

# SAP Sybase IQ

本文介紹如何將 Tableau 連線到 SAP Sybase IQ 資料庫並設定資料來源。

## 開始之前

在開始之前，請收集以下連線資訊：

- 託管要連線到的資料庫的主機的名稱
- （可選）伺服器名稱。Tableau 支援 Sybase IQ 複用，因此不需要伺服器名稱。
- 驗證方法：Windows 驗證或使用者名和密碼
- （可選）要在每次 Tableau 連線時執行的初始 SQL 語句

在 Windows 電腦上將此連接器與 Tableau Desktop 搭配使用。

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明。

## 進行連線並設定資料來源

1. 啟動 Tableau，並在 \[連線\] 下選取 \[SAP Sybase IQ\] 。有關資料連線的完整清單，請在 \[至伺服器\] 下面選取 \[更多\]。然後執行以下操作：
    
    1. 輸入託管要連線到的資料庫的主機名稱稱。
    2. （可選）輸入伺服器名稱。
    3. 選取登入到伺服器的方式。指定是使用 Windows 驗證還是特定使用者名和密碼。如果伺服器有密碼保護，則您必須輸入使用者名和密碼。
    4. （選擇性）選取「初始 SQL」以指定要在每次連線開始時（例如開啟工作簿、重新整理擷取、登入到 Tableau Server 或發佈到 Tableau Server 時）執行的 SQL 命令。有關詳情，請參閱[執行初始 SQL](https://help.tableau.com/current/pro/desktop/zh-tw/connect_basic_initialsql.htm)。
    5. 選取 \[登入\]。
        
        如果 Tableau 無法建立連線，請驗證您的認證是否正確。如果仍然無法連線，則說明您的電腦在定位伺服器時遇到問題。請聯絡網路管理員或資料庫管理員以取得更多協助。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 在 \[資料庫\] 下拉清單中，選取資料庫或使用文字方塊按名稱搜尋資料庫。
    3. 在 \[表\] 下，選取表或使用文字方塊按名稱搜尋表。
    4. 將表拖到資料來源頁面的頂端區域，然後選取工作表標籤以開始分析。
        
        使用自訂 SQL 連線到特定查詢，而非整個資料來源。有關詳情，請參閱[連線到自訂 SQL 查詢](https://help.tableau.com/current/pro/desktop/zh-tw/customsql.htm)。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2bb059e2ccdd2936b72741337954d54fa68d598556dc5d59e726a42368cfa71f
title: TIBCO 資料虛擬化
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_ciscoinfoserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_ciscoinfoserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d80d128d07b1fa01201131e94dfce4189e6e9c1a3e9d43d09168d9faf0b37981
description: Connect Tableau to a TIBCO Data Virtualization (formerly Cisco Information Server) database.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# TIBCO 資料虛擬化

本文介紹如何將 Tableau 連線到 TIBCO 資料虛擬化（以前稱為 Cisco Information Server）虛擬資料庫並設定資料來源。

## 開始之前

在開始之前，請收集以下連線資訊：

- 託管要連線到的資料的伺服器的名稱
- （可選）網域名稱
- 資料來源名稱
- 驗證方法：Windows 驗證、Kerberos 或使用者名稱和密碼
- 是否要連線到 SSL 伺服器？
- （可選）要在每次 Tableau 連線時執行的初始 SQL 語句

在 Windows 電腦上將此連接器與 Tableau Desktop 搭配使用。

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明。

## 進行連線並設定資料來源

1. 啟動 Tableau，並在 \[連線\] 下選取 \[TIBCO 資料虛擬化\]。有關資料連線的完整清單，請在 \[至伺服器\] 下面選取 \[更多\]。然後執行以下操作：
    
    1. 輸入託管要連線到的資料的伺服器的名稱。
    2. （可選）輸入域的名稱。
    3. 輸入要連線到的資料來源的名稱。
    4. 選取登入到伺服器的方式。指定要使用 Windows 驗證、Kerberos，或使用者名稱和密碼。
        
        在連線到 SSL 伺服器時，選中 \[需要 SSL\] 核取方塊。
    5. （選擇性）選取「初始 SQL」以指定要在每次連線開始時（例如開啟工作簿、重新整理擷取、登入到 Tableau Server 或發佈到 Tableau Server 時）執行的 SQL 命令。有關詳情，請參閱[執行初始 SQL](https://help.tableau.com/current/pro/desktop/zh-tw/connect_basic_initialsql.htm)。
    6. 選取 \[登入\]。
        
        如果 Tableau 無法建立連線，請驗證您的認證是否正確。如果仍然無法連線，則說明您的電腦在定位伺服器時遇到問題。請聯絡網路管理員或資料庫管理員以取得更多協助。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 從 \[目錄\] 下拉清單中，在文字方塊中輸入目錄名稱，或者從清單中選取目錄。
    3. 從 \[結構描述\] 下拉清單中，在文字方塊中輸入結構描述名稱，或者從清單中選取結構描述。
    4. 從 \[表\] 下拉清單中，在文字方塊中輸入表名稱，或者從清單中選取表。
    5. 將表拖到畫布，然後選取工作表索引標籤以開始分析。
        
        使用自訂 SQL 連線到特定查詢，而非整個資料來源。有關詳情，請參閱[連線到自訂 SQL 查詢](https://help.tableau.com/current/pro/desktop/zh-tw/customsql.htm)。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。
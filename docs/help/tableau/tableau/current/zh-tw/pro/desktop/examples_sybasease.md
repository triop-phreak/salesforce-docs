---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d94eb822ae911953433852a79afcac8079a5a1f08e6bb5d73de67c05a7b724d8
title: SAP Sybase ASE
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_sybasease.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_sybasease.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3a46f9d8ac9d0625ca6d346268da1013f2b4e0e60fe68fd2e16c536d59320b2a
description: Connect Tableau to an SAP Sybase ASE database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[跳至主要內容](#main-content)

# SAP Sybase ASE

本文介紹如何將 Tableau 連線到 SAP Sybase ASE 資料庫並設定資料來源。

Tableau 可連接到 Sybase ASE 版本 15.2 及更高版本。

## 開始之前

在開始之前，請收集以下連線資訊：

- 要連線到的伺服器的名稱、埠號以及是否使用單一登入、服務名稱
- 驗證方法：整合式驗證（單一登入）或使用者名和密碼
- （可選）要在每次 Tableau 連線時執行的初始 SQL 陳述式

在 Windows 電腦上將此連接器與 Tableau Desktop 配合使用。

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明。

## 進行連線並設定資料來源

1. 啟動 Tableau，並在「連線」下選取「SAP Sybase ASE」。有關資料連線的完整清單，請在「至伺服器」下面選取「更多」。然後執行以下操作：
    
    1. 輸入要連線到的伺服器的名稱，並指定要使用的埠。（可選）輸入服務名稱。如果您使用單一登入，則必須輸入服務名稱。
    2. 選取「驗證」方法：
        
        整合驗證 - 如果針對單一登入 (SSO) 設定了您的環境，請選取此選項。
        
        使用者名和密碼 - 輸入用於登入伺服器的使用者名和密碼。
    3. （選擇性）選取「初始 SQL」以指定要在每次連線開始時（例如開啟工作簿、重新整理擷取、登入到 Tableau Server 或發佈到 Tableau Server 時）執行的 SQL 命令。有關詳情，請參閱[執行初始 SQL](https://help.tableau.com/current/pro/desktop/zh-tw/connect_basic_initialsql.htm)。
    4. 選取「登入」。
        
        如果 Tableau 無法建立連線，請驗證您的認證是否正確。如果仍然無法連線，則說明您的電腦在定位伺服器時遇到問題。請聯絡網路管理員或資料庫管理員以取得更多協助。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 在「資料庫」下拉清單中，選取資料庫或使用文字方塊按名稱搜尋資料庫。
    3. 在「結構描述」下拉清單中，選取結構描述或使用文字方塊按名稱搜尋結構描述。
    4. 在「表」下，選取表或使用文字方塊按名稱搜尋表。
        
        還可指定資料庫中的預存程式。要存取預存程式，必須使用連結的伺服器對資料庫進行相應的設定，連結的伺服器可以是遠端伺服器，也可以是指向資料庫自身的指標（稱為_回送_）。有關詳情，請參閱[使用預存程式](https://help.tableau.com/current/pro/desktop/zh-tw/connect_basic_stored_procedures.htm)。
    5. 將表或預存程式拖到畫布，然後選取工作表標籤以開始分析。
        
        使用自訂 SQL 連線到特定查詢，而非整個資料來源。有關詳情，請參閱[連線到自訂 SQL 查詢](https://help.tableau.com/current/pro/desktop/zh-tw/customsql.htm)。

附註：SAP Sybase ASE 的 Kerberos 驗證不支援委派。這表示，如果您選取了「整合式驗證」，則在將工作簿或資料來源發布至 Tableau Server 時，您將無法以「Viewer」認證作為驗證方法；您只能使用伺服器執行身分帳戶，且 Tableau 執行身分使用者帳戶必須在 SAP Sybase ASE 資料庫中有一個帳戶。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。
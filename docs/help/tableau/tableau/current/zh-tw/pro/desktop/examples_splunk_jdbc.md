---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e83ee04edaa59622666fa375caa52c21bbf9a3684d0fe5fd88549a43cc410089
title: Splunk JDBC
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_splunk_jdbc.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_splunk_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df224ccf2ba055897e0fef11675d3bffe7cd50482c62ae2d911ce4171d0925f2
description: Connect Tableau to Splunk data using the JDBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[跳至主要內容](#main-content)

# Splunk JDBC

**附註：**我們建議您使用 [Tableau Exchange 上的 Splunk JDBC 連接器](https://exchange.tableau.com/products/931 "Tableau Exchange 中有關 Splunk JDBC 連接器的資訊連結")來取代此連接器。請按照 Exchange 頁面上的說明使用 Denodo JDBC 連接器進行連線。

本文介紹如何使用 Splunk JDBC 連接器將 Tableau 與 Splunk 資料連線並設定資料來源。

## 開始之前

在開始之前，請收集以下連線資訊：

- 伺服器 URL，包括資料庫的名稱（如果有多個資料庫）
- 使用者名稱和密碼
- 存取權杖
- HTTPEventCollectorToken

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明。

## 進行連線並設定資料來源

1. 啟動 Tableau，然後在連線下選取 Splunk JDBC。有關資料連線的完整清單，請在 \[至伺服器\] 下面選取 \[更多\]。然後執行以下操作：
    
    1. 輸入伺服器 URL。應使用 HTTPS 連線到 Splunk 資料。
    2. 輸入您的使用者名與密碼。
    3. 選取「登入」
        
        如果 Tableau 無法建立連線，請驗證您的認證是否正確。如果仍然無法連線，則說明您的電腦在定位伺服器時遇到問題。請聯絡網路管理員或資料庫管理員以取得更多協助。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 在 \[已儲存搜尋\] 下的文字框中輸入儲存的搜尋名稱，或從清單中選取儲存的搜尋，並將其拖到資料來源頁面頂端的框中。
    3. 選取工作表索引標籤以開始分析。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。
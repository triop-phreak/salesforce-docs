---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be001ce17907034bbc2e041b39fc341c840020ba9d69aec45419a8e9454541e7
title: Oracle Netsuite
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_oraclenetsuite.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_oraclenetsuite.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 576c6d0bb4d43c8bc0b171f37fde2fb5c1e1f8d33646da910a76a14a5d694548
description: Connect Tableau to Oracle NetSuite and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[跳至主要內容](#main-content)

# Oracle NetSuite

本文介紹如何將 Tableau 連線到 Oracle Netsuite 並設定資料來源。

## 開始之前

在開始之前，請收集以下連線資訊：

- 環境帳戶 ID。
- 驗證資訊

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明。

## 進行連線並設定資料來源

1. 啟動 Tableau，並在「連線」下選取「Oracle NetSuite」。有關資料連線的完整清單，請在「至伺服器」下面選取「更多」。然後執行以下操作：

1. 輸入應用程式 ID。
2. 輸入驗證資訊。
3. 選取「登入」。
**附註**：如果 Tableau 無法建立連線，請驗證您的認證是否正確。若仍然無法連線，請聯絡您的資料庫或網路管理員。

3. 在資料來源頁面上，完成下列步驟：

a.（可選）在頁首選取資料來源名稱，然後輸入唯一資料來源名稱。

b. 從「資料庫」下拉清單中，選取資料庫。

在「資料表」下，選取表或使用搜尋欄位按名稱搜尋表。

d. 將表拖到畫布，然後選取工作表索引標籤以開始分析。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。
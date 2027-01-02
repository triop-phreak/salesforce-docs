---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4010e509d8f50e35e128713390f25422f6de6369d3c468677716170b968e86ca
title: Jira
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_jira.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_jira.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4c73c6bc69de89839117b992ffa9597a20fce197505dca6f8d846050b04ce63d
description: Connect Tableau to Jira and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[跳至主要內容](#main-content)

# Jira

本文會介紹如何將 Tableau 連線到 Jira 並設定資料來源。

## 開始之前

在開始之前，請收集以下連線資訊：

- Jira 端點 URL
- 使用者名稱
- API 權杖或密碼

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明。

## 進行連線並設定資料來源

1. 啟動 Tableau，然後在「連線」下選取「Jira」。有關資料連線的完整清單，請在「至伺服器」下選取「更多」。然後執行以下操作：
    
    1. 輸入 Jira 端點 **URL** 與**使用者**。
    2. 選取一個**「驗證方案」** ，並輸入所需的 API 權杖或密碼。
    3. 選取「登入」。
        
        如果 Tableau 無法建立連線，請驗證您的認證是否正確。如果仍然無法連線，則說明您的電腦在定位伺服器時遇到問題。請聯絡網路管理員或資料庫管理員以取得更多協助。
2. 在資料來源頁面上，執行下列操作： 
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 從「資料庫」下拉式清單中選取搜尋圖示，或在文字方塊中輸入方案名稱並選取搜尋圖示，然後選取該方案。
    3. 在「資料表」下選取一個文字方塊，或使用搜尋欄位搜尋資料表。
    4. 將資料表拖曳到畫布上，然後選取工作表索引標籤以開始分析。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。
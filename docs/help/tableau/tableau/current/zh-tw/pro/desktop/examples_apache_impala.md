---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d171d657bd1d6ee3d19da3dedc0f08f58284221da53b1e115e3449084892267
title: Apache Impala
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_apache_impala.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_apache_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 10fb70f7c3a6b74d93f753cda0b3c6528f7f4b4c1975063ee0b70ea8ef57b898
description: Connect Tableau to open-source Apache Impala and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[跳至主要內容](#main-content)

# Apache Impala

本文介紹了如何將 Tableau 連線到開源 Apache Impala 並設定該資料來源。

## 開始之前

在開始之前，請收集以下連線資訊：

- 要連線到的資料庫所在伺服器名稱與連接埠號
- 驗證：
    
    - 無
    - LDAP
    - 已整合（Kerberos）
- 基於您所選認證方法的使用者名稱與密碼
- 傳輸模式
- 資料庫
- Thrift 通訊協定版本
- 是否要連線到 SSL 伺服器？

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明。

## 進行連線並設定資料來源

1. 啟動 Tableau，並在「連線」下選取「Apache Impala」。有關資料連線的完整清單，請在「至伺服器」下選取「更多」。然後執行以下操作：
    
    1. 輸入**伺服器**名稱與**連接埠**。
    2. 選取**「驗證」**方法，並在出現提示時輸入使用者名稱與密碼。
    3. 選取**「傳輸模式」**
    4. （可選）輸入要連線的**資料庫**。
    5. 如果需要 SSL，請將 **「使用 SSL」**設定為 **True**。
    6. （可選）使用完整 PEM 格式指定 SSL 伺服器憑證，或提供憑證的本機檔案路徑。如果未指定，則接受該機器信任的任何憑證。
    7. 選取 Thrift **通訊協定版本**。
    8. 選取**「登入」**。
        
        **附註：**若 Tableau 無法建立連線，請驗證您的認證是否正確。若仍然無法連線，請聯絡您的資料庫或網路管理員。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁首選取資料來源名稱，然後輸入唯一資料來源名稱。
    2. 從資料庫下拉式清單中，選取一個資料庫。
    3. 在「資料表」下選取一個資料表，或使用搜尋欄位按名稱搜尋資料表。
    4. 將表拖到畫布，然後選取工作表索引標籤以開始分析。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。
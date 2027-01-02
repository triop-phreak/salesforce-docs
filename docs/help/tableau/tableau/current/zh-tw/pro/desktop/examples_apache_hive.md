---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d688d6aa88c078bc6e2abcb176a5dd750640a6406ec1205cef47714e6f4d2a71
title: Apache Hive
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_apache_hive.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_apache_hive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 66ca833ee4e343a0a3d81966393ee0d662c88566020d4a3b4cc7f38a4c60c4d6
description: Connect Tableau to open-source Apache Hive and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[跳至主要內容](#main-content)

# Apache Hive

本文介紹了如何將 Tableau 連線到開源 Apache Hive 設定該資料來源。

## 開始之前

在開始之前，請收集以下連線資訊：

- 要連線到的資料庫所在伺服器名稱與連接埠號
- 驗證方法：
    
    - 無
    - 匿名
    - 簡單
    - LDAP
    - 已整合（Kerberos）
- 基於選擇的驗證方法的使用者名稱與密碼
- 傳輸模式
- 資料庫
- 是否要連線到 SSL 伺服器？

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明。

## 進行連線並設定資料來源

1. 啟動 Tableau，並在「連線」下選取「Apache Drill」。有關資料連線的完整清單，請在「至伺服器」下選取「更多」。然後執行以下操作：
    
    1. 輸入**伺服器**名稱與**連接埠**。
    2. 選取**「驗證」**方法，並在出現提示時輸入使用者名稱與密碼。
    3. 選取**「傳輸模式」**。
    4. （可選）輸入要連線的**資料庫**。
    5. 如果需要 SSL，請將「使用 SSL」設定為 True。
    6. （可選）使用完整 PEM 格式指定 SSL 伺服器憑證，或提供憑證的本機檔案路徑。如果未指定，則接受該機器信任的任何憑證。
    7. 選取「登入」。
        
        如果 Tableau 無法建立連線，請驗證您的認證是否正確。如果仍然無法連線，則說明您的電腦在定位伺服器時遇到問題。請聯絡網路管理員或資料庫管理員以取得更多協助。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 從資料庫下拉式清單中，選取一個資料庫。
    3. 在 \[資料表\] 下，選取表或使用搜尋欄位按名稱搜尋表。
    4. 將資料表拖曳到畫布上，然後選取工作表索引標籤以開始分析。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。
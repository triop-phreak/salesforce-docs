---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 61b8dcfcacb0fff086fbfeac0456def81b5589b3a3f8b936e16abc6882eafb8e
title: Google Analytics (分析) 4
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/examples_googleanalytics_4.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/examples_googleanalytics_4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c2ed8056b1e7bf4b2c7d7cd1f196d0d847d66b6d13c7d8905e0dfb07e2161166
description: Connect Tableau to Google Analytics 4 and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# Google Analytics (分析) 4

**附註：**Tableau 堅持 [Google 的 API 服務使用者資料原則](https://developers.google.com/terms/api-services-user-data-policy)使用 Google API 或將資訊從 Google API 傳輸到其他應用程式時的限制使用要求。

本文介紹如何將 Tableau 連線到 Google Analytics (分析) 4 並設定資料來源。

## 開始之前

在開始之前，請收集以下連線資訊：

- Google Analytics (分析) 電子郵件地址和密碼

## 推薦設定

### 設定 OAuth 用戶端以使用貴公司的 IT 原則

您可以使用自訂 OAuth 用戶端，根據您自己的 IT 原則完全控制自己 OAuth 配置。使用您自己的 OAuth 用戶端的選項使您免於受制於 Tableau 發布週期和 Tableau 的 OAuth 用戶端輪替排程。有關如何設定您自己的 OAuth 用戶端的資訊，請參閱[為站點設定自訂 OAuth。](https://help.tableau.com/current/server/zh-tw/config_oauth_google.htm#custom)

## 進行連線並設定資料來源

1. 啟動 Tableau 並在**「連線」**下，從**「其他連接器」**清單中選取 **「Google Analytics (分析) 4」**。
2. 選取**「安裝並重新啟動 Tableau」**以安裝該連接器。
3. Tableau 重新啟動後，在**「連線」**下，從已安裝的連接器清單中選取**「Google Analytics (分析) 4」**。
4. 使用您的 Google 電子郵件地址和密碼登入。
5. 勾選權限方塊以允許 Tableau 查看和下載您的 Google Analytics (分析) 資料。
6. 按照 Google Analytics (分析) 4 對話視窗中的步驟完成連線。

1. 選取**「帳戶」**和**「屬性」**。
2. 在**「日期範圍」**中，選取預設日期範圍或特定日期。

日期範圍可以是相對於「固定開始日期」的「固定開始」和「結束日期」，或相對於重新整理日期（即建立或重新整理連線的當前日期）。

4. 新增維度和指標（度量）。
    
    **附註：**有些維度和度量不能一起使用。有關詳情，請參閱 Google 開發人員網站上的[維度和指標參考指南](https://ga-dev-tools.google/ga4/dimensions-metrics-explorer/)。
5. 檢查您的連線屬性並選取**「連線」**。

1. （可選）在**「資料來源」**頁面上，在頁面頂部選取預設資料來源名稱，然後輸入在 Tableau 中使用的唯一資料來源名稱。
    
    舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
2. 選取工作表索引標籤以開始分析。選取工作表索引標籤後，Tableau 將透過建立擷取來匯入資料。

**請注意：**Tableau 只支援 Google Analytics (分析) 4 的擷取。您可透過重新整理擷取來更新資料。有關詳情，請參閱[擷取資料](https://help.tableau.com/current/pro/desktop/zh-tw/extracting_data.htm)。

## Google Analytics (分析) 4 疑難排解

### 報告類型

Google Analytics (分析) 4 連接器依賴於 Google Analytics (分析) 資料 API 的基本核心報告功能。目前不支援世代、樞紐、即時和漏斗報告。

## 配額

Google Analytics (分析) 4 連接器的使用受核心配額類別中 Google Analytics (分析) 資料 API 配額的限制。其他詳情可以在 [Google Analytics (分析) 資料 API 指南](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas)。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/public/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/public/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。

[幫助您更加充分利用 Google Analytics (分析) 的 5 點技巧](https://www.tableau.com/zh-tw/learn/whitepapers/5-tips-get-more-google-analytics) - 閱讀 Tableau 白皮書（需要註冊或登入）。
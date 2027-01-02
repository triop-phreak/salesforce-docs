---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 91cdba631e6cd527f6db129a05bcbd3ef55a5345b84a31f3639c167c0b2c01a8
title: Google Analytics (分析)
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_googleanalytics.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_googleanalytics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 07a4ec36f1307cc330311895cfa793c5bca59e14fd16b0eeda295db824eb8335
description: Connect Tableau to Google Analytics (Universal Analytics) and set up the data source.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# Google Analytics (分析)

**附註：**Tableau 堅持 [Google 的 API 服務使用者資料原則](https://developers.google.com/terms/api-services-user-data-policy)使用 Google API 或將資訊從 Google API 傳輸到其他應用程式時的限制使用要求。

本文介紹如何將 Tableau 連線到 Google Analytics (分析) 並設定資料來源。

**附註：**不支援 Google Analytics (分析) 4 屬性。

## 開始之前

在開始之前，請收集以下連線資訊：

- GA 電子郵件地址和密碼

## 推薦設定

### 設定自訂 OAuth 用戶端以使用貴公司的 IT 原則

您可以使用自訂 OAuth 用戶端，根據您自己的 IT 原則完全控制自己 OAuth 配置。使用您自己的 OAuth 用戶端的選項使您免於受制於 Tableau 發布週期和 Tableau 的 OAuth 用戶端輪替排程。有關如何設定您自己的 OAuth 用戶端的資訊，請參閱[為站點設定自訂 OAuth。](https://help.tableau.com/current/server/zh-tw/config_oauth_google.htm#custom)

## 進行連線並設定資料來源

1. 啟動 Tableau，並在 \[連線\] 下選取 \[Google Analytics (分析)\] 。有關資料連線的完整清單，請在 \[至伺服器\] 下面選取 \[更多\]。在 Tableau 在預設瀏覽器中開啟的索引標籤內，請執行以下操作：

1. 使用您的電子郵件或電話登入 GA，然後選取 \[下一步\] 以輸入您的密碼。

![Google Analytics (分析)登入畫面，其中包含輸入您的電子郵件或電話號碼的欄位。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/example_googleanalytics2.png)

3. 選取 \[允許\] ，以便 Tableau Desktop 能夠存取您的 GA 資料。
4. 收到通知時關閉瀏覽器窗口。

3. 在資料來源頁面上，執行下列操作：

1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
2. 按照資料來源頁首的步驟進行操作以完成連線。
    
    1. 步驟 1 - 使用下拉式功能表選取「帳戶」、「屬性」和「設定檔」。
    2. 步驟 2 – 為日期範圍和分段選取篩選器。
        
        - 對於 \[日期範圍\] ，您可以選取其中一個預定義的日期範圍或者選取特定日期。選取日期範圍時，GA 只能提供直至上一個整天的完整資料。例如，如果選取 \[前 30 天\] ，則將檢索到昨天為止的過去 30 天的資料。
        - 對於 \[分段\] ，選取要篩選資料的分段。分段是可以為 GA 連線設定的現有篩選器。預設分段由 Google 定義，自訂分段由使用者在 GA 網站上定義。分段還有助於防止透過篩選分段所定義的資料來進行抽樣。例如，您可以利用分段來獲取特定平台（例如平板電腦）或特定搜尋引擎（例如 Google）的結果。
    3. **附註：** GA 會限制它在查詢中返回的資料量。當您嘗試檢索的資料量超過 GA 在單一查詢中所允許的資料量時，GA 會改為返回抽樣資料。如果 Tableau 檢測到您的 GA 查詢可能會返回抽樣資料，Tableau 會改為嘗試繞過查詢限制以返回所有資料。有關詳情，請參閱以下[所有資料與查詢返回的抽樣資料](#Return)。  
        
        步驟 3 – 使用「新增維度」和「新增度量」下拉式功能表新增維度和度量，或者從「選取度量群組」下拉式功能表中選取預定義的一組度量。有些維度和度量不能一起使用。有關詳情，請參閱 Google 開發人員網站上的[維度和指標參考指南](https://developers.google.com/analytics/devguides/reporting/core/dimsmets)。
3. 選取工作表索引標籤以開始分析。選取工作表索引標籤後，Tableau 將透過建立擷取來匯入資料。Tableau Desktop 只支援 Google Analytics (分析) 的擷取。您可透過重新整理擷取來更新資料。有關詳情，請參閱[擷取資料](https://help.tableau.com/current/pro/desktop/zh-tw/extracting_data.htm)。

## 所有資料與查詢返回的抽樣資料

GA 可限制它從查詢中返回的資料量，並改為提供抽樣資料。抽樣資料是隨機的資料子集。對抽樣資料執行分析時，可能會錯過感興趣的異常值，因此彙總可能不正確。如果 Tableau 檢測到您的查詢可能會返回抽樣資料，預設情況下，Tableau 會根據您的查詢建立多個查詢，然後合併查詢結果以返回所有資料。

當 Tableau 返回所有資料時，您可能會看到以下訊息。

![查詢傳回範例資料。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/ga_alldata_queryreturns.png)

如果查詢在查詢限制範圍內，則 GA 不會返回抽樣資料，並且您看不到上述訊息。

#### 排查返回所有資料的問題

如果您的查詢繼續返回抽樣資料，請考慮以下原因：

- **缺少必需的內容變數** \- 不支援 Google Analytics（分析）4 屬性。
- **缺少日期維度** – 必須在查詢中使用日期維度才能返回所有資料。
- **資料太多** – 查詢包含的資料可能太多。縮小日期範圍。小日期範圍為一天。
- **不可彙總的維度和度量** – 某些維度和度量無法分為多個查詢。如果您懷疑查詢中某個有問題的維度或度量，請將遊標暫留在 \[所有資料\] 按鈕上以查看顯示要從查詢中移除哪些維度或度量的工具提示。
- **舊版工作簿** – 在 Tableau Desktop 9.1 及更早版本中建立的工作簿無法返回所有資料。在 Tableau Desktop 9.2 及更高版本中開啟舊版工作簿，並儲存該工作簿。

#### 返回抽樣資料

某些情況下，當工作簿性能很重要，或者有一些您想要在查詢中使用的特定維度和度量不受 Tableau 的預設查詢流程支援，請改用抽樣資料。若要返回抽樣資料，請選取 \[抽樣資料\] 按鈕。

![查詢傳回範例資料。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/ga_all_to_sampled.png)

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。

[幫助您更加充分利用 Google Analytics (分析) 的 5 點技巧](https://www.tableau.com/zh-tw/learn/whitepapers/5-tips-get-more-google-analytics) - 閱讀 Tableau 白皮書（需要註冊或登入）。
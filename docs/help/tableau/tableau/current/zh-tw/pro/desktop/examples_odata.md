---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8dfcbc54e9c46f4076cf178c4cdf5b70d47585166317884b3bc742e1dd225099
title: OData
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_odata.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_odata.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d414b491316662264eb61a43866b00f20c9932255cb1d755c7b2aee7c744baef
description: Connect Tableau to an OData data source (V1, V2, and V4).
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# OData

本文介紹如何將 Tableau 連線到 OData 資料來源。Tableau 可連線到 OData V1、V2 和 V4。

## 開始之前

在開始之前，請收集以下連線資訊：

- 要連線到的資料的伺服器 URL
- 必要時使用登入認證（使用者名和密碼）

## 進行連線並設定資料來源

1. 啟動 Tableau，並在 \[連線\] 下選取 \[OData\]。有關資料連線的完整清單，請在「至伺服器」下選取「更多」。然後執行以下操作：
    1. 在**伺服器**中，請執行以下操作之一：
        - 用來存取服務內所有摘要的服務 URL。
        - 用於存取特定資料摘要的摘要 URL。
    2. 在**「驗證**」下拉清單中，選擇此連線的驗證模式。
        
        - 如果選取「使用者名稱和密碼」，請一併輸入使用者名稱和密碼。
        
        - 否則，請選取**「無驗證」**。
    3. 選取「登入」。
        
        如果 Tableau 無法建立連線，請驗證您的認證是否正確。如果仍然無法連線，則說明您的電腦在定位伺服器時遇到問題。請聯絡網路管理員或資料庫管理員以取得更多協助。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
        
        附註：如果將資料來源發佈到 Tableau Server 或 Tableau Cloud，則資料來源名稱限制為 255 個字元。更長的名稱會導致 `RepositoryException` 錯誤。
    2. 選取工作表索引標籤以開始分析。
        
        選取工作表索引標籤後，Tableau 將透過建立擷取來匯入資料。有關擷取的詳情，請參閱[擷取資料](https://help.tableau.com/current/pro/desktop/zh-tw/extracting_data.htm)。
        
        **附註：**Tableau Desktop 僅支援 OData 擷取。

## OData 連接器支援

- OData 連接器僅支援擷取，這意味著不支援某些 OData V4 功能。例如，互動式查詢引數，如 `$expand` 或 `$select`。
- Tableau 支援下列 OData 版本與格式：
    - OData V1 和 V2–我們支援使用 OData XML/Atom 格式來進行摘要回應。
    - OData V4 和 V4.01–我們支援使用 OData-JSON 格式來進行摘要回應。
- Tableau 假設所有支援的 OData 服務的中繼資料文件都是採用 XML 格式。
- 不支援集合值屬性，Tableau 會將它們詮釋為 null。

**附注：**Tableau 無法保證使用協力廠商 OData 服務或摘要可成功進行連線和擷取資料。Tableau 客戶支援可為協力廠商 OData 連線提供基本層級的疑難排解。Tableau 客戶支援沒有存取 Apache Olingo 程式庫的權限。請聯繫系統管理員以獲取深入的 OData 疑難排解。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7577baed5799881c15686b63ca7e549ea8b494c9e7a2f9dff20a2b7061d69ea
title: Creator：在 Web 上準備資料
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/creator_data_prep.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/creator_data_prep.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ea59773e8a8551d9bbdb63f5e3780679559e4e21377b58cc45e40b98e8f5d06
description: As a Creator, prepare data on the web using the Data Source page in Tableau Cloud or Server.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 在 Web 上準備資料

在 Tableau Cloud 或 Tableau Server 中連線到資料後，可以使用「資料來源」頁面設定資料來源並準備要分析的資料。具有以 Tableau 期望的方式設定格式的資料對於在 Tableau 中組建檢視或執行分析以及向正確的人傳遞正確的資訊至關重要。

本文介紹使用 Tableau Cloud 或 Tableau Server 在瀏覽器中準備資料。對於在瀏覽器中準備要分析的資料，儘管 Tableau 支援許多與 Tableau Desktop 相同的功能，不過，若要瞭解兩者之間的具體差異，請參閱 [Web 製作和 Tableau Desktop 功能比較](https://help.tableau.com/current/pro/desktop/zh-tw/server_desktop_web_edit_differences.htm)。

**有關使資料保持最新的注意事項**：如果連線到發佈的**一般檔案**（Excel 或文字檔案），該資料即使在已修改的情況下也不會重新整理。如果您的資料位於**本機伺服器**中，並且已透過 Tableau Desktop 發佈到 Web，它將呈現為擷取並且將不會重新整理。如果需要使透過 Tableau Desktop 發佈的資料在 Web 上保持最新，可以使用 Tableau Bridge。若要詳細瞭解這些要求，請參閱[使資料保持最新](https://help.tableau.com/current/online/zh-tw/to_keep_data_fresh.htm)和[使用 Bridge 來保持資料的最新狀態](https://help.tableau.com/current/pro/desktop/zh-tw/qs_refresh_local_data.htm)。

## 瀏覽 \[資料來源\] 頁面

![Tableau Cloud 中的資料來源窗格。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/online_datasource.png)

資料來源頁面有四個部分： 

### A: 左側窗格

顯示有關資料連線的詳情。例如，對於基於 Excel 的資料，左側窗格顯示 Excel 工作簿名稱，以及該工作簿中包含的工作表。對於資料庫，左側窗格顯示伺服器、資料庫或結構描述以及資料庫中的表。

### B: 畫布

連線到多數關係資料和檔案型資料時，您可以將一個或多個表拖到畫布區域來聯接要分析的表。

在畫布中，您還可以連線同一資料來源或多個資料來源中的表。

### C: 資料網格

您可以使用資料網格來檢視或重命名欄位、建立計算、預覽變更以及執行更多操作。

### D: 中繼資料網格

選取中繼資料網格按鈕，以列的形式檢視資料來源中的欄位。此檢視對於理解資料來源的結構很有說明。

## 設定資料來源

連線到您的資料之後，使用 \[資料來源\] 頁面來設定資料來源並準備要分析的資料。有多個您可以在開始分析之前進行的可選設定。您在 \[資料來源\] 頁面上進行的設定會建立資料來源，Tableau 使用該資料來源解釋您的資料並與其進行交互。

[規劃資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_plan.htm)

[與您的資料建立關聯](https://help.tableau.com/current/pro/desktop/zh-tw/relate_tables.htm)

[連線到自訂 SQL 查詢](https://help.tableau.com/current/pro/desktop/zh-tw/customsql.htm)

[聯結資料](https://help.tableau.com/current/pro/desktop/zh-tw/joining_tables.htm)

[聯集資料](https://help.tableau.com/current/pro/desktop/zh-tw/union.htm)

[將欄位轉換為日期欄位](https://help.tableau.com/current/pro/desktop/zh-tw/data_dateparse.htm)

[樞紐分析表資料（從資料欄到列）](https://help.tableau.com/current/pro/desktop/zh-tw/pivot.htm)

[使用 Data Interpreter 清理 Excel、CSV、PDF 和 Google Sheets 中的資料](https://help.tableau.com/current/pro/desktop/zh-tw/data_interpreter.htm)

### 編輯資料網格中的欄位並對其排序

您可以對資料網格中的欄位進行變更。您可以重命名欄位、將欄位分組、建立別名、建立計算欄位、變更資料類型以及轉換為度量。

[瞭解欄位類型偵測和命名改進之處](https://help.tableau.com/current/pro/desktop/zh-tw/data_clean_adm.htm)

[Tableau 中的計算入門](https://help.tableau.com/current/pro/desktop/zh-tw/calculations_calculatedfields_create.htm)

[將欄位轉換為日期欄位](https://help.tableau.com/current/pro/desktop/zh-tw/data_dateparse.htm)

[資料類型](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_typesandroles_datatypes.htm)

[欄位類型：維度和度量（藍色和綠色）](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_typesandroles.htm)

## 管理資料來源

[編輯資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/howto_connect.htm)

[重新整理資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/refreshing_data.htm)

[取代資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/connect_basic_replace.htm)

[關閉資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/close_connection.htm)

[儲存資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/export_connection.htm)

[執行初始 SQL](https://help.tableau.com/current/pro/desktop/zh-tw/connect_basic_initialsql.htm)
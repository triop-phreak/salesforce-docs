---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b546fe5392a44bb152a1be7cf12ab363c5641f6055881573c0dbe0ae9ed4085d
title: LinkedIn Sales Navigator（已棄用）
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_linkedin_sales_navigator.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_linkedin_sales_navigator.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a6677c7d8c6430eda0c2dc9bf89a5f34592d683989105f0145e440dac52f1386
description: Connect Tableau to LinkedIn Sales Navigator and set up the data source (connector retiring).
products:
  - Tableau Desktop
  - Tableau Server
---
[跳至主要內容](#main-content)

# LinkedIn Sales Navigator（已棄用）

本主題說明如何將 Tableau 連線至 LinkedIn Sales Navigator 資料庫並設定資料來源。

> [!WARNING]
> 
> **警告：**LinkedIn Sales Navigator 連接器將與 2026.3 版本（2026 年秋季）一起淘汰。自 2023.1 版本起，連接器已棄用。可以在其被淘汰前使用該連接器。該連接器淘汰後，會將其從 Tableau 使用者介面中移除，使用連接器的任何資料來源將不再按預期工作。

**附註：**Microsoft 已限制 LinkedIn Sales API，這限制我們建立取代連接器的能力。有關詳情，請參閱 Microsoft 文件。

## 開始之前

在開始之前，請取得電子郵件地址或電話號碼，以及 LinkedIn Sales Navigator 帳戶的密碼。

您需要 Sales Navigator Enterprise 計劃和 Sales Navigator 管理員權限或報告權限。請注意，報告使用者不會佔用合約上的 Sales Navigator 席位。

## 進行連線並設定資料來源

1. 啟動 Tableau，並在「連線」下選取「LinkedIn Sales Navigator」。有關資料連線的完整清單，請在「至伺服器」下面選取「更多」。然後執行以下操作：
    
    1. 選擇登入以針對對預設瀏覽器中的 LinkedIn 進行驗證。
    2. 輸入您的電子郵件或電話號碼以及 LinkedIn Sales Navigator 帳戶的密碼。
    3. 選取「登入」。
    4. 收到通知時關閉瀏覽器窗口。
    5. 在「LinkedIn Sales Navigator 連線」對話方塊中，選取以下項目：
    
    - 合約：自訂或全部
    - 日期範圍：相對或固定
    
    7. 選取「連線」。
        
        如果 Tableau 無法建立連線，請驗證您的認證是否正確。如果仍然無法連線，表示您的電腦無法存取 LinkedIn。請聯絡網路管理員或資料庫管理員。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 選取標準連線或建立您自己的自訂連線。
        
        在「標準連線」下，您可以從表示常見情況和使用案例的預先定義表和聯結的清單中加以選取。或在「表」之下，您可以選取表或按名稱搜尋表。
    3. 將標準連線或表拖曳至畫布，然後選取工作表索引標籤以開始分析。

## 使用加速器

您可以使用「加速器」以快速建立專門針對 Tableau Desktop 和 Tableau Cloud 上的關鍵業務指標的資訊豐富的儀表板設計。有關詳情，請參閱[使用加速器快速視覺化資料](https://help.tableau.com/current/pro/desktop/zh-tw/accelerators.htm)。

## 日期範圍選取可能會影響效能

厭執行分析時，盡可能收集更多的資料是極具吸引力的。Tableau 在擷取資料前無法獲悉特定日期範圍內有多少資料。為此，您應首先限制日期範圍，然後在評估效能後再行擴展。

## 重新整理 LinkedIn Sales Navigator 資料

按一下工作表標籤後，Tableau 將透過建立擷取來匯入資料。Tableau Desktop 僅支援 LinkedIn Sales Navigator 的擷取。請注意，初始擷取可能需要一些時間。

若要重新整理，請選取「資料」>「資料來源名稱」>「擷取」>「重新整理」。
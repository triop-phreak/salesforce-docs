---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc94e30544205a0a238e38ececc23a48c5de81864bed25c4e69d4e0e2789762f
title: Marketo
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_marketo.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_marketo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0dab50479bbb858b3e2e3d420454d494690e00ff7e428dd37594407231e5cbd7
description: Connect Tableau to Marketo and set up the data source.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# Marketo

本文會介紹如何將 Tableau 連線到 Marketo 並設定資料來源。

**附註：**此連接器會取代下面 [Marketo （已棄用）](#Marketo_deprecated)中所述的已棄用的 Marketo 連接器。

## 開始之前

在開始之前，請收集以下連線資訊：

- REST 端點 URL
- 用戶端 ID
- 用戶端密碼

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明。

## 進行連線並設定資料來源

1. 啟動 Tableau，並在 \[連線\] 下選取 \[Marketo\]。有關資料連線的完整清單，請在「至伺服器」下選取「更多」。然後執行以下操作：
    1. 輸入 REST 端點 URL。
    2. 輸入 OAuth 用戶端 ID 和密碼。
    3. 選擇是否使用大量擷取 API。
    4. 選取「登入」。
        
        **附註：**若 Tableau 無法建立連線，請驗證您的認證是否正確。若仍然無法連線，請聯絡您的資料庫或網路管理員。
2. 在資料來源頁面上，完成下列步驟：
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 從資料庫下拉式清單中，選取一個資料庫。
    3. 在 \[資料表\] 下，選取表或使用搜尋欄位按名稱搜尋表。
    4. 將資料表拖曳到畫布上，然後選取工作表索引標籤以開始分析。

Marketo （已棄用）

> [!WARNING]
> 
> **警告：**Marketo 連接器將於 2026 年 7 月 1 日 淘汰。該連接器已在 2023.1 版本中棄用。可以在其被淘汰前使用該連接器。該連接器淘汰後，會將其從 Tableau 使用者介面中移除，使用連接器的任何資料來源將不再按預期工作。

**重要提示：**本主題介紹的連接器已棄用，將在即將發佈的版本中淘汰。此已棄用的連接器淘汰後，本文件將會被移除。

## 開始之前

在開始之前，請收集以下連線資訊：

- 自訂服務端點
- 用戶端 ID
- 用戶端密碼

有關如何建立從 Marketo 中進行連線所需的自訂服務資訊的詳細資訊，請參閱 Marketo 網站上的 [自訂服務](http://developers.marketo.com/documentation/rest/custom-service/)主題。

## 進行連線並設定資料來源

1. 啟動 Tableau，並在 \[連線\] 下選取 \[Marketo\]。有關資料連線的完整清單，請在「至伺服器」下選取「更多」。然後執行以下操作：
    1. 輸入您的自訂服務端點、用戶端 ID 和用戶端密碼。
    2. 選取「登入」。
    3. 選取 \[篩選器類型\] ： \[相對日期範圍\] 或 \[固定日期範圍\] ，然後選取或指定範圍。
    4. 選取 \[連線\] 以授權 Marketo 與 Tableau Desktop 以安全方式共用您的資料。  
        
        如果 Tableau 無法建立連線，請驗證您的認證是否正確。如果仍然無法連線，則說明您的電腦在定位伺服器時遇到問題。請與您的網路系統管理員或 Marketo 管理員聯絡。
2. 在資料來源頁面上，執行下列操作：
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 在 \[表\] 下方，選取一個表並將它拖到畫布的頂端。
    3. 選取工作表索引標籤以開始分析。  
        
        選取工作表索引標籤後，Tableau 將透過建立資料擷取來匯入資料。請注意，Tableau Desktop 只支援 Marketo 的資料擷取。您可透過重新整理資料擷取來更新資料。有關詳情，請參閱[擷取資料](https://help.tableau.com/current/pro/desktop/zh-tw/extracting_data.htm)。
        
        根據包含的資料量，建立資料擷取可能需要一些時間。

### 大量 API 會擷取某些資料表的資料

Tableau 會使用大量 API 來擷取 **\[所有活動\]**、**\[潛在客戶\]** 及 **\[依清單排序的潛在客戶 - <清單名稱>\]** 等資料表，從而減少呼叫 API 的次數。有關詳情，請參閱 Marketo 網站上的[大量擷取](https://developers.marketo.com/rest-api/bulk-extract/)文件。

您可以使用「每日 API 使用情況」和「每週 API 使用情況」資料表來監控 API 使用情況。

## 使用加速器

您可以使用「加速器」以快速建立專門針對 Tableau Desktop 和 Tableau Cloud 上的關鍵業務指標的資訊豐富的儀表板設計。有關詳情，請參閱[使用加速器快速視覺化資料](https://help.tableau.com/current/pro/desktop/zh-tw/accelerators.htm)。

## 日期範圍選取可能會影響效能

在執行分析時收集盡可能多的資料很有誘惑力，但是，從 Marketo 中檢索記錄可能很耗時間。Tableau 在檢索資料之前並不知道特定日期範圍內有多少資料。為此，您應首先限制日期範圍，然後在評估效能之後再擴展。

為了能讓您大致瞭解從 Marketo 中檢索資料可能要花費多長時間，我們使用高速連線執行了一些測試。下表顯示了在測試環境中檢索給定數量的記錄所花費的時間。

<table cellspacing="0" class="TableStyle-Basic-Border" style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;border-collapse: separate;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">記錄數</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>檢索所花費的時間</p></th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>1,000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>4.5 秒</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>10,000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>45 秒</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>100,000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>8 分鐘</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>1,000,000</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>75 分鐘</p></td></tr></tbody></table>

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。
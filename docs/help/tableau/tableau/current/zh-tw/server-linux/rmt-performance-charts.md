---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ac546bd16cb527605867582c124d05fe01ab197ada4959af6dc635724df8595
title: Tableau Resource Monitoring Tool 效能圖表
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-performance-charts.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-performance-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5f3650c0a0273e8c72dd686ea7ca8c7d78954dd5854e2ff9668d0e74c5800473
description: Understand the Resource Monitoring Tool performance charts and dashboards.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# Tableau Resource Monitoring Tool 效能圖表

Tableau Resource Monitoring Tool 包括可幫助監視和分析各種效能指標的儀表板，例如硬體資源使用情況、使用者活動和 Tableau Server 處理序的狀態。這些儀表板可用於識別效能瓶頸和 Tableau Server 的整體健康情況。

本主題介紹**效能**頁面上的資訊。效能頁面提供 Tableau Server 整體執行狀況的儀表板檢視，包括以下索引標籤：

1. **環境：**特定於選取的環境效能指標的儀表板。
2. **伺服器：**側重於硬體資源指標。
3. **見解：**突出顯示最慢檢視和最長資料擷取重新整理。
4. **狀態：** Tableau Server 處理序狀態。有關節點上每個過程的資訊，無論它們是活動的、忙碌的還是關閉的。這類似於可能在 Tableau Server 設定頁面上看到的內容。

![Tableau Server 中的效能下拉式功能表。](/tableau/current/zh-tw/server-linux/zh-tw/Img/rmt-perf-charts-tabs.png)

## 「環境」索引標籤

環境索引標籤上的圖表為您提供 Tableau Server 執行狀況的整體檢視。

- 頁面左側有與資源相關的指標：效能、Tableau 過程和背景任務。
- 右側圖表側重於使用者活動和影響：並行使用者數、檢視緩慢負載請求和檢視負載請求總數。

> [!TIP]
> 
> **巡覽提示：**  
> 在頁面的左上角，可以選取套用於此頁面上所有圖表的時間軸。還可以透過選取特定圖表的一部分來選取時間範圍（範圍選取）。  
> \- 當在硬體效能和背景任務圖表中進行範圍選取時，時間軸將充當此索引標籤上所有圖表的篩選器。  
> \- 當在檢視緩慢負載和使用者活動圖表中進行範圍選取時，將被自動巡覽到「活動」頁面，該頁面提供所選時間範圍的更多詳細資訊。

### 效能圖表

此圖表上的資訊顯示每個 Tableau Server 節點的硬體資源的整體執行狀況和使用情況。此圖表中包含的硬體資源有 CPU、記憶體、磁碟佇列和網路。

**注意：**網路資訊不可用且當前不支援在 Linux 上執行的 Tableau Server。

### Tableau 處理序圖表

使用此圖表可獲取有關特定節點和在該節點上執行過程的更多詳細資訊。**從 2021.4 開始**，幾乎所有 Tableau Server 流程都會被追蹤，但有一些例外，例如設定為 Tableau Server 叢集外部的叢集控制項目和流程，如外部存放庫、外部檔案存放區和獨立閘道。此圖表允許識別在特定節點上驅動 CPU 或記憶體利用率的過程。該圖表會動態更新以突出顯示選定時間範圍內在節點上使用最多資源的前十個過程。

**附註：**某些 Tableau Server 子流程（如 tabprotosrv、postgres 和閘道）不會被 RMT 伺服器擷取，並且可能會導致效能圖表與 Tableau 流程圖表中所有值的總和之間出現明顯差異。

### 背景任務圖表

該圖表是背景任務量的概觀，按任務類型分類。使用切換按鈕查看任務總數、這些任務持續時間中位數，以及顯示所選時間範圍執行時間的直方圖。這可以是一種快速深入查看哪些任務需要很長時間才能執行的方法。

### 並行使用者

此圖表顯示在所選時間範圍內發傳送請求的使用者數。

**附註：**選取此圖表的一部分時，它會自動將您帶到相關活動頁面並顯示該特定時間範圍的資訊。

### 檢視緩慢負載請求圖表

此圖表使用為每個檢視建立的**基線**，然後使用它來比較呈現該檢視所需的時間，以確定該檢視是否比預期的時間長。

**在版本 2021.4 中**，是透過計算成功呈現特定工作簿的前十次的中位數值來建立基線。

**在版本 2021.4.1**及更高版本中，是透過成功呈現特定工作簿 50 次的第 95 個百分位來建立基線。

建立基線後每次呈現相同的工作簿時，都會將負載工作簿所需的時間與基線進行比較。根據渲染檢視所花費的時間是在預期範圍內還是在不同程度上超出預期範圍，它們分為以下幾類：

- **正常：**<=2x 基線
- **長：**\>=2x 基線
- **很長：**\>=4x 基線
- **失敗**：負載失敗或導致錯誤

此基線和比較僅適用於檢視的初始渲染。它確實適用於篩選器選取等後續操作。此外，發佈工作簿的新版本時，它會觸發基線的重新計算。

**附註：**選取此圖表的一部分時，它會自動將您帶到相關活動頁面並顯示該特定時間範圍的資訊。

如需詳細了解如何使用此圖表並透過檢視渲染調查效能，請參閱[調查檢視緩慢負載請求](https://help.tableau.com/current/server-linux/zh-tw/rmt-slow-view-load-requests.htm)。

### 總檢視負載請求圖表

此圖表讓您對一段時間內渲染了多少檢視有總體感。此圖表可用於評估特定事件的影響範圍。

**附註：**選取此圖表的一部分時，它會自動將您帶到相關活動頁面並顯示該特定時間範圍的資訊。

## 「伺服器」索引標籤

此索引標籤上的圖表提供了**環境**索引標籤上**效能**圖表的更詳細檢視。

## 「見解」索引標籤

### 最慢檢視

此圖表顯示按平均檢視負載持續時間排序的最慢檢視。橘色點指標表示檢視的最長負載持續時間。此處表示的時間範圍是可用資料的全部範圍，預設為兩週。

### 最長擷取重新整理

此圖表顯示按持續時間排序的最慢重新整理擷取任務。資料來源擷取和工作簿都會被考慮在內。以其名稱旁邊的圖示區分它們。此處表示的時間範圍是可用資料的全部範圍，預設為兩週。

## 「狀態」索引標籤

此索引標籤列出了 Tableau Server 過程及其在 Tableau Server 叢集每個節點上的狀態。這不包括設定為 Tableau Server 叢集外部的 Tableau Server 流程，例如外部存放庫、外部檔案存放區和獨立閘道。

## 誰可以執行此動作

任何 Resource Monitoring Tool 使用者都可以檢視圖表。

## 相關主題

- [使用 Tableau Resource Monitoring Tool 監視 Tableau Server 效能](https://help.tableau.com/current/server-linux/zh-tw/rmt-charts.htm)
- [Tableau Resource Monitoring Tool 活動頁面](https://help.tableau.com/current/server-linux/zh-tw/rmt-activity-charts.htm)
- [Tableau Resource Monitoring Tool 內容頁面](https://help.tableau.com/current/server-linux/zh-tw/rmt-content-pages.htm)
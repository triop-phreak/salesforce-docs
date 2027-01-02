---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d0f54ba20222bf0729dd184cf0a7b46bb8b285bf01d5ab875744514bf557d85f
title: 使用範例效能工作簿分析資料
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/perf_analyze_sample_workbook.md
canonical_url: https://help.tableau.com/current/server/zh-tw/perf_analyze_sample_workbook.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f548f8d74769fa7f102c9f4199baf6c5ae58e181ad9ca4a8ccc7ea4368fe859
description: Analyze server data using the sample performance workbook for Tableau Server.
---
[跳至主要內容](#main-content)

# 使用範例效能工作簿分析資料

**重要資訊：**在閱讀本主題之前，您需要完成[使用 Windows 效能監視器收集資料](https://help.tableau.com/current/server/zh-tw/perf_collect_perfmon.htm)和[使用 Tableau Server 存放庫收集資料](https://help.tableau.com/current/server/zh-tw/perf_collect_server_repo.htm)中的步驟。

若要開始分析使用 Windows 效能監視器 (PerfMon) 以及 Tableau Server 存放庫收集的資料，您可以下載和使用 Tableau 提供的範例效能工作簿。範例工作簿包含一些最重要的效能指標的工作表，包括按流程、磁片活動、檢視載入時間等列出的 CPU 和記憶體利用率。下載工作簿後，請使用它作為起點來探索資料，並對其進行擴展來滿足您的需求。

## 下載範例效能工作簿

1. 在下面嵌入的工作簿中，按一下工作簿右下角的 \[下載\] 按鈕。
2. 巡覽到工作簿所下載到的目錄，然後按兩下工作簿以在 Tableau Desktop. 中開啟該工作簿。

## 編輯到 Tableau Server 存放庫的連線

開啟工作簿後，您必須編輯資料連線，使其指向您安裝的 Tableau Server 的 PostgreSQL 存放庫。

此範例工作簿包括下列資料來源連線：

- **背景工作** - 到 Tableau Server 存放庫的連線，用於聯接 `_background_tasks` 表和 `_sites` 表。
- **歷史事件** — 與聯接 `historical_events`、`hist_users` 和 `historical_event_types` 表的 Tableau Server 存放庫的連線。
- **資源使用量** - 從 PerfMon 中收集的資料的連線。
- **會話和載入時間** - 到 Tableau Server 存放庫的連線，用於聯接 `_users`、`_http_requests`、`_sessions` 和 `_sites` 表。

1. 從工作簿內的任何工作表中，以右鍵按一下 **\[資料\]** 窗格中的 **\[背景工作\]** 資料來源，然後按一下 **\[編輯資料來源\]** 。（請注意，您可能必須以右鍵按一下儀表板並按一下 \[取消隱藏所有工作表\] 。）
    
    ![PostgreSQL 連線對話方塊會顯示可在其中輸入伺服器位址、使用者名稱和密碼的欄位。](/tableau/current/zh-tw/server/zh-tw/Img/perf_repo_connection_workbook.png)
2. 將伺服器的主機名稱或 IP 地址取代為伺服器地址。
3. 請輸入您為 `readonly` 使用者設定的密碼。
4. 按一下 \[**OK**\] （確定）。
5. 對 **\[會話和載入時間\]** 資料來源重複以上步驟。

## 編輯到 PerfMon 資料的連線

1. 按一下 **\[資料來源\]** 索引標籤。
2. 在資料來源清單中，選取 **\[資源使用量\]** 。
    
    ![在下拉中選取「資源使用」。](/tableau/current/zh-tw/server/zh-tw/Img/perf_ds_resource_usage.png)
3. 在此功能表中，按一下 **\[資料\]** \> **\[資源使用量\]** \> **\[編輯連線\]** 。
4. 巡覽到您在其中存儲 PerfMon 資料的目錄。
5. 選取該檔案，然後按一下 **\[開啟\]** 。

## 取代對 PerfMon 欄位的引用

因為從 PerfMon 收集的資料包括對特定主機名稱的特定引用，所以您也必須為特定欄位名稱取代工作簿中的引用。例如，按一下 **CPU** 工作表時，您可能會注意到大多數欄位旁邊有一個紅色的感嘆號。這表示新資料來源中缺少該欄位。

![資料來源參考資料以其旁邊的紅色驚嘆號分別顯示。](/tableau/current/zh-tw/server/zh-tw/Img/perf_broken_ds_reference.png)

若要將您的資料中的欄位對應到工作簿中的欄位，請執行以下步驟：

1. 巡覽到 **CPU** 工作表或任何使用 \[資源使用量\] 資料來源的工作表。
2. 以右鍵按一下 **\[度量\]** 清單中旁邊具有紅色感嘆號的欄位。
3. 按一下 **\[取代引用\]** 。
4. 在對話方塊中選取相應的欄位。
    
    例如，您可以取代對 **\\\\YOUR-SERVER\\LogicalDisk(C:)\\Current Disk Queue Length** 的引用。

## 更新計算

範例工作簿包括對多個處理序的處理器利用率進行彙總的計算。若要檢視伺服器上所有處理序的資料，您必須編輯計算以包括伺服器處理序的其他實例。

例如， \[VizQL Server CPU %\] （VizQL Server CPU 百分比）計算包括對一個處理序的引用：

\[\\\\YOUR-SERVER\\Process(vizqlserver)\\% Processor Time\]

但是，如果伺服器執行多個 VizQL Server 處理序，則您必須在計算中對其他處理序進行彙總。例如，您可能輸入以下內容：

_\[\\\\YOUR-SERVER\\Process(vizqlserver)\\% Processor Time\] + \[\\\\YOUR-SERVER\\Process(vizqlserver#1)\\% Processor Time\]_

## 從擷取中移除日期篩選器

為了限制範例效能工作簿中捆綁的資料量（並減少下載大小），工作簿包括一個針對所附帶擷取的日期篩選器。在移除日期篩選器之前，工作簿中的視覺效果將顯示為空白。

1. 按一下 \[資料來源\] 索引標籤。
2. 在右上方，按一下 \[編輯\] 。
    
    ![按一下「連線」選項按鈕旁邊的「編輯」。](/tableau/current/zh-tw/server/zh-tw/Img/perf_edit_extract.png)
3. 選取資料來源篩選器。
4. 按一下 \[移除\] 。
    
    ![按一下「移除」按鈕。](/tableau/current/zh-tw/server/zh-tw/Img/perf_remove_date_filter.png)

## 發佈到 Tableau Server

完成更新效能工作簿的操作後，您可以根據需要將其發佈到 Tableau Server，以便可以從 Tableau Server 介面中存取工作簿中的檢視。
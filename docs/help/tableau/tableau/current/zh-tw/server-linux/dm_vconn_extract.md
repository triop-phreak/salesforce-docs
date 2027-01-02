---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f48345221707e10b1f1253c85c7bb1496f43ea6e9f86a3827e6f6f06973c954
title: 為虛擬連線排程擷取重新整理
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/dm_vconn_extract.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/dm_vconn_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d82e63f4862fcd3fd1c6755074435f1b23446880061b695531d4cd0b849199fc
description: Schedule extract refreshes for the tables in a virtual connection to keep data fresh.
products:
  - Tableau Data Management
---
[跳至主要內容](#main-content)

# 為虛擬連線排程擷取重新整理

虛擬連線的好處之一是您可以多次重複使用同一個擷取，從而減少資料擴散，並移除冗餘的擷取重新整理作業。為確保使用虛擬連線的任何內容的擷取資料為最新狀態，可以在發佈連線後為連線中的資料表建立擷取重新整理排程。

還可以排程使用虛擬連線的資料來源和工作簿的擷取重新整理。請參閱[在 Tableau Cloud 上排程重新整理](https://help.tableau.com/current/online/zh-tw/schedule_add.htm)和[按排程重新整理資料](https://help.tableau.com/current/server/zh-tw/schedule_add.htm) (Tableau Server)。

## 擷取資料表

請參閱[擷取資料表資料](https://help.tableau.com/current/online/zh-tw/dm_vconn_create_conn.htm#vconn_extract_table_data)。

## 在 Tableau Server 上排程重新整理擷取

1. 巡覽到虛擬連線頁面。（在「首頁」或「探索」頁面，從下拉式功能表按一下「虛擬連線」，然後選取虛擬連線。）
2. 在頁面頂部，標題應該說資料是擷取的。如果它說資料是即時的，請重新整理瀏覽器。
3. 選取「排程工作」索引標籤，然後按一下+新建工作。
4. 建立排程工作對話方塊開啟。建立排程工作對話方塊在 Tableau Server 和 Tableau Cloud 中看起來不同。如果使用的是 Tableau Cloud，請參閱 Tableau Cloud 產品說明中的[為虛擬連線排程擷取重新整理](https://help.tableau.com/current/online/zh-tw/dm_vconn_extract.htm#schedule-extract-refreshes-on-tableau-cloud)。
5. 從下拉式功能表中選取排程。
6. 對於多個表使用擷取的情況，選取相依或獨立。（在 Tableau Server 2023.3 及更早版本中，這些選項是「保持表同步」和「獨立重新整理表」，但基礎含義是相同的。）
    - 相依代表如果一個或多個表的擷取重新整理作業失敗，則不會更新任何擷取。
    - 獨立代表資料表擷取作業的成功或失敗不會影響其他表的擷取作業是否更新。
7. 選取重新整理類型。可以在虛擬連線編輯器中設定擷取類型。有關詳情，請參閱[建立虛擬連線頁面](https://help.tableau.com/current/server-linux/zh-tw/dm_vconn_create_conn.htm#incremental-extract)的累加式擷取區段。 （在 Tableau Server 2023.3 及更早版本中，虛擬連線不支援累加式擷取，因此不會看到這些選項。）
    - 完整代表完整擷取重新整理作業將在虛擬連線中的所有擷取上執行，無論它們是設定為完整擷取重新整理還是累加式擷取重新整理。
    - 累加式代表累加式擷取重新整理作業將在虛擬連線中的所有累加式資料擷取上執行。對於虛擬連線中的所有其他擷取，將執行完整擷取重新整理作業。
8. 選取新增或編輯資料表，並選取要重新整理的資料表。
9. 選取「確定」。
10. 選取「套用」。
![](/tableau/current/zh-tw/server-linux/zh-tw/Img/dm_vconn_server_extract_sched.png)

## 擷取重新整理的時間限制

為確保長時間執行的重新整理工作不會佔用所有系統資源並且不會阻止重新整理站台上的其他擷取，虛擬連線的擷取重新整理受兩個小時的時間限制。有關重新整理工作的逾時限制和解決這些錯誤的建議的詳細資訊，請參閱[擷取重新整理的時間限制](https://help.tableau.com/current/online/zh-tw/schedule_add.htm#timeout)。附註：從 Tableau Cloud 2024 年 6 月和 Tableau Server 2024.2 開始，虛擬連線支援對資料表擷取進行累加式重新整理。在該版本之前，虛擬連線僅支援完整重新整理。

## 誰可以執行此動作

要發佈虛擬連線或設定權限，您必須

- 具有虛擬連線連線到的資料庫的認證，以及
- 為伺服器或站點管理員，或 Creator。

## 後續步驟

為虛擬連線排程擷取重新整理後，可以[使用虛擬連線](https://help.tableau.com/current/server-linux/zh-tw/dm_vconn_use.htm)
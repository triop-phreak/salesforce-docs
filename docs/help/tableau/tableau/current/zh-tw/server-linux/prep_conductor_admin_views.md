---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc9e2af973e5cc3a4a073347c18dc350aba8af1c518d745fb46514af948e8a4c
title: 流程的管理檢視
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/prep_conductor_admin_views.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/prep_conductor_admin_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 929ffdaa18bacdb6844e916c2f799d8f43e78c1e96a1857d76d6368bf92232d1
description: Use administrative views to monitor flow activity and performance.
products:
  - Tableau Prep
  - Tableau Data Management
---
[跳至主要內容](#main-content)

# 流程的管理檢視

管理檢視可用於監控與流程、效能歷史記錄和使用的磁盤空間相關的活動。**狀態**頁面包含帶有各種管理檢視的內嵌 Tableau 工作簿，可用於監控不同類型的伺服器或站台活動。

**附註：**必須安裝 PostgreSQL 驅動程式才能看到管理檢視。詳細資訊，請參閱[資料庫驅動程式](https://help.tableau.com/current/server-linux/zh-tw/dbdriver.htm) (Linux)、[資料庫驅動程式](https://help.tableau.com/current/server/zh-tw/dbdriver.htm) (Windows)。伺服器管理員可以使用這些檢視查看伺服器層級（為所有站台彙總）或特定站台的活動。僅伺服器管理員可按網站進行篩選。

## 誰可以執行此動作？

Tableau Server 管理員和 Tableau 站台管理員都可以查看和使用管理檢視。僅伺服器管理員可按網站進行篩選。

## 所有使用者動作

使用此檢視可以深入了解如何使用流程。這包括發佈、下載和流程執行等動作。可按動作和時間範圍來篩選檢視。「使用者總數」計數顯示執行了動作的使用者的數量。此值不受任何篩選影響。活動使用者數顯示在選取的時間段內處於活動狀態並執行選取操作之一的使用者數。

![顯示流量折線圖及其使用方式的管理檢視。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_conductor_admin_views_action_allusers.png)

## 特定使用者動作

使用此檢視可收集有關單一使用者如何使用流程的見解。可以按使用者名稱、動作類型、時間範圍和站台篩選檢視。

![顯示單一使用者如何使用流程的管理檢視。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_conductor_admin_views_action_specificuser.png)

## 近期使用者動作

此檢視顯示過去二十四小時內哪些使用者在 Tableau Server 上處於活動狀態。

如果需要在伺服器上進行維護活動並想知道這會影響哪些和多少使用者，以及他們在做什麼，則此檢視非常有用。

該檢視顯示當前登入到 Tableau Server **活動**、**近期活動過**和**閒置**的使用者。

對於此檢視，活動使用者是指在最近 5 分鐘執行了動作的使用者，最近活動使用者是指在 30 分鐘內執行了動作的使用者，空閒使用者是指在超過 30 分鐘以前執行了動作的使用者。

選取一個使用者以僅檢視該使用者最近執行的動作。將滑鼠暫留在某個動作上可檢視該動作的詳情。

![顯示過去二十四小時內哪些使用者或在 Tableau Server 或 Tableau Cloud 上處於活動狀態的管理檢視。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_conductor_admin_views_action_recentusers.png)

## 背景任務延遲

此檢視顯示資料擷取重新整理任務、訂閱和流程任務的延遲，即它們計劃執行與實際執行之間的時間量。可以使用該檢視，透過分配工作排程和最佳化任務來說明確定伺服器效能的可改進之處。

![顯示擷取、訂閱和流程等待時間的管理檢視。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_conductor_admin_views_backgrounder_delays.png)

延誤的可能原因和減少延誤的方法包括：

- 同時排程了多項工作。
    
    在範例檢視中，顯示長時間延遲的工作集中出現在每天的同一時間，從而在等待時間中造成了峰值。可以針對某一天設定「時間範圍」篩選器，以按小時檢視工作延遲，並確定一天中同時排程了多項工作的時段。一種解決方案是將任務分攤到非高峰時段來降低伺服器上的負載。
- 其他伺服器處理序會同時執行，消耗伺服器資源，並拖慢效能。
    
    監視伺服器處理序的 CPU 和記憶體使用情況，識別字哪些處理序消耗的資源最多，然後在伺服器上調整處理序的設定。
    
    有關監視處理序的詳細資料，請參閱[使用 Windows 效能監視器收集資料](https://help.tableau.com/current/server/zh-tw/perf_collect_perfmon.htm)。

## 非擷取背景工作

建立後台任務以執行流程（排程和臨機）。可以用此檢視查看此站台上有多少流程任務成功或失敗。有關工作的詳情，請將滑鼠暫留在其圖示上。

![顯示此站台上有多少流程任務成功或失敗的管理檢視。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_conductor_admin_views_backgrounder_tasks.png)

## 流程執行的效能

使用此檢視可查看網站上所有流程的效能歷程記錄。可以依據流程名稱、輸出步驟名稱、流程擁有者、執行類型（排程和臨機操作），以及流程執行開始的時間來篩選。

![顯示隨時間變化的串流效能的管理檢視。圖表上的每個點對應一個具體流程執行，顯示流程名稱、匯出步驟、流程擁有者、執行類型以及開始和結束時間。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_conductor_admin_views_flow_performance.png)

可以使用此檢視回答的問題包括：

- **目前排定了哪些流程工作？**– 若要執行這項動作，請使用 \[開始時間\] 篩選器，並選取您要查看的時間範圍。例如，若要查看在接下來的 3 小時內排程的流程工作，請選取 **\[小時\]** -> **\[下一步\]** -> ，並輸入 **3**。
- **流程工作的持續時間是多久？**\- 若要回答此問題，請按一下檢視中的標記，您應該會看到包括工作工期的詳細資料。
- **多少流程是臨時執行，而多少流程是排定執行？**\- 若要回答此問題，請使用**執行類型**篩選器並選取**臨機操作**或**已排定**。

該檢視還可顯示以下資訊：

- 執行頻率最高的流程具有最多的標記。
- 若要查看同時執行的流程，請將滑鼠懸停在顯示「**進行中**」或「**擱置」並選取**「**僅保留**」的標記上方，以篩選所有目前正在執行的流程執行。
- 若要查看特定時間範圍內同時執行的流程，請選取「**開始時間**」篩選的範圍。例如，可以選取「**接下來三小時**」，以查看在接下來三小時內執行的流程。

## 空間使用情況統計資料

使用此檢視可確定哪些流程輸出佔用了伺服器上最多的磁盤空間。磁碟空間使用情況會依使用者、專案，以及流程輸出的大小顯示，並捨入為最接近的數字：

![可確定哪些流程輸出佔用了伺服器上最多磁盤空間的管理檢視。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_conductor_admin_views_spaceusage.png)

使用「最小大小」篩選器，根據資料來源和工作簿的空間占用量來控制顯示哪些流程輸出。對流程使用物件類型篩選器。

- **哪些使用者使用最多空間** – 此區段顯示其擁有的流程（對流程進行篩選的時候）佔用最多空間的使用者。按一下使用者名以篩選該使用者接下來的兩個圖形。
- **哪些專案使用最多空間** – 此圖顯示所含流程（對流程進行篩選的時候）使用最多空間的專案。
- **哪些工作簿、資料來源和流程使用最多的空間**\- 此區段顯示佔用最多空間的流程（對流程進行篩選的時候）。

## 誰可以執行此動作

- **Tableau Server 管理員**：
    - 在伺服器層級設定電子郵件通知
    - 為站台設定電子郵件通知
    - 檢視錯誤
    - 恢復暫停的工作
    - 檢視警示
    - 檢視處理序狀態
- **Tableau 站台管理員：**
    - 在站台層級設定電子郵件通知
    - 檢視錯誤
    - 恢復暫停的工作
    - 檢視警示
- 流程擁有者、專案負責人和任何被授予檢視流程權限的使用者：
    - 檢視錯誤
    - 恢復暫停的工作
    - 檢視警示（流程擁有者）
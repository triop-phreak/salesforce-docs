---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a28249d49b93e60e6605c4a81e2ab08a361f05fa4ac1f8535a62614755c76972
title: 背景工作延遲
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/adminview_background_task_delay.md
canonical_url: https://help.tableau.com/current/server/zh-tw/adminview_background_task_delay.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 07063d2d5cd28120d8c479e11edc7f6cf4a5dbfa11fc24ab5e579f4705cb8d98
description: Use the Background Task Delay admin view to see queue delays for extract, flow, and subscription tasks.
---
[跳至主要內容](#main-content)

# 背景工作延遲

**附註：**只有伺服器管理員才能使用此檢視。要存取多站台部署上的伺服器檢視，請按一下站台功能表，並選取**管理所有站台**。有關如何巡覽到管理檢視的資訊，請參閱[管理檢視](https://help.tableau.com/current/server/zh-tw/adminview.htm) 。

「背景工作延遲」檢視會顯示流程工作、擷取重新整理工作和訂閱工作的延遲，也就是這些工作的排程執行時間和實際執行時間所相差的時間。可以使用該檢視，透過分配工作排程和優化工作來說明您確定伺服器效能的可改進之處。

![散佈圖直觀地呈現五天內擷取和訂閱的等待時間。](/tableau/current/zh-tw/server/zh-tw/Img/adminview_background_task_delay.png)

下面是可能導致延遲的原因，以及可用於減少延遲的方法：

- 同時排程了多項工作。在範例檢視中，顯示長時間延遲的工作集中出現在每天的同一時間，從而在等待時間中造成了峰值。請注意，您可以針對某一天設定「時間範圍」篩選器，以按小時檢視工作延遲，並確定一天中同時排程了多項工作的時段。可透過將工作分攤到非高峰時段來降低伺服器上的負載，從而解決此問題。
- 特定工作長時間執行，並使其他工作無法執行。例如，可能會存在連線到慢速資料來源或處理大量資料的擷取重新整理作業。使用「擷取的背景工作」管理檢視來確定哪些擷取重新整理工作執行緩慢。然後，您可以透過篩選資料、彙總資料或為資料來源中單獨的表建立多個資料來源來優化擷取重新整理工作。
- 其他伺服器處理序會同時執行，消耗伺服器資源，並拖慢效能。監視伺服器處理序的 CPU 和記憶體使用情況，檢視哪些處理序消耗的資源最多，然後在伺服器上調整處理序的設定。有關監視處理序的詳細資料，請參閱[使用 Windows 效能監視器收集資料](https://help.tableau.com/current/server/zh-tw/perf_collect_perfmon.htm)。有關調整伺服器處理序效能的詳細資料，請參閱[效能調整](https://help.tableau.com/current/server/zh-tw/perf_tuning.htm)。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a8e287c07197c1313b4d994f038b6f2d2e83a45a38313c3a7d644945f3c8ba27
title: 何時新增節點和重新設定
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/distrib_when.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/distrib_when.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e27993222e5144fd6f6fb512546ccac55ce5278400721fedc427cfc2885e5199
description: Guidelines for when to add nodes or reconfigure Tableau Server as needs grow.
---
[跳至主要內容](#main-content)

# 何時新增節點和重新設定

Tableau Server 可以隨需求的變化縱向和橫向擴展。下面是一些準則，有助於您確定是否是時候向系統新增更多節點和/或重新設定伺服器：

- **超過 100 個同時存在的使用者**：如果部署是使用者密集型（超過 100 個同時存在的 Viewer（檢視者）），則務必執行足夠的 VizQL 處理序，但處理序數量不能超過硬體的處理能力。另外，啟用 Tableau Server [來賓使用者帳戶](https://help.tableau.com/current/server-linux/zh-tw/maintenance_set.htm)可以將同時存在的潛在 Viewer（檢視者）數量增加到超過您可能認為自己擁有的使用者清單範圍。管理檢視可幫助您對此進行衡量。有關詳情，請參閱[特定使用者的動作](https://help.tableau.com/current/server-linux/zh-tw/adminview_user.htm)。
- **大量使用擷取**和**頻繁重新整理擷取**：擷取可能會佔用大量記憶體和 CPU 資源。沒有一種度量方法可以將網站限定為擷取密集型。僅有一些過大的擷取時，可能會將網站歸入此類別，這與有眾多小擷取一樣。通常，對於頻繁重新整理擷取（例如，一天重新整理多次）的網站，更重視處理重新整理工作的背景處理程序會很有說明。使用[擷取背景工作](https://help.tableau.com/current/server-linux/zh-tw/adminview_backgrnd.htm)管理檢視來檢視當前重新整理率。對於大量使用擷取的網站，在自己的電腦上將背景程式處理序隔離開，會獲益良多。有關詳情，請參閱[推薦的基準設定](https://help.tableau.com/current/server-linux/zh-tw/server_baseline_config.htm#two-node)主題中的雙節點設定。
- **大量查詢環境**：如果您在查詢中使用擷取的工作簿效能緩慢，將處理擷取查詢的節點與 VizQL 處理序隔離可以改善和穩定效能。有關詳情，請參閱[對擷取查詢密集型環境進行最佳化](https://help.tableau.com/current/server-linux/zh-tw/perf_tuning_long_queries_for_extracts.htm)。
- **停機可能性**：如果伺服器系統被視為工作關鍵的伺服器系統，且要求高層級的可用性，則可以設定伺服器系統，使處理擷取、存放庫和閘道的伺服器處理序有備援。
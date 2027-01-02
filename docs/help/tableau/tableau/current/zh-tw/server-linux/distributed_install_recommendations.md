---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 54ac6f8c36d9b9fb5fbe781373846b1ba4162e7e4871b0ebb402c5be2b9d5a10
title: 分散式安裝建議
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/distributed_install_recommendations.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/distributed_install_recommendations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ee61a0685d914c3489bcabab7be1acdd5807c9812c489f14a81d403d05bfc17
description: Recommendations for how many processes to run on each node in a distributed install.
---
[跳至主要內容](#main-content)

# 分散式安裝建議

在向 Tableau Server 安裝中新增節點時，您必須決定要在每台電腦上執行多少個處理序。本文提供一些常規建議，這些建議只是用作基礎。

除了這些常規建議外，您還應：

- 瞭解您的組織如何使用 Tableau Server 並針對您的用例微調設定 — 例如，您是要針對使用者回應還是擷取重新整理進行優化。
- 執行徹底的效能測試，確定調整處理序設定的最佳位置。

有關根據組織需求定制 Tableau Server 安裝的詳細資料，請參閱[效能調整](https://help.tableau.com/current/server-linux/zh-tw/perf_tuning.htm)。

有關分散式安裝的要求的詳細資料，以及有關設定附加節點的資訊，請參閱[分散式和高可用性 Tableau Server 安裝](https://help.tableau.com/current/server-linux/zh-tw/distrib_ha.htm)。

## 適用於所有安裝的建議

儘管組成 Tableau Server 叢集的電腦無需具有相同的硬體，但它們必須都滿足相同的最低系統要求。本頁面上的建議假定您在其中安裝 Tableau Server 的電腦具有八個或更多內核。

以下建議適用於所有伺服器設定：

- 在您打算頻繁重新整理擷取的情況下，在專用電腦上執行背景程式處理序。背景程式處理序通常佔用最多 CPU 資源，並且可能拖慢同一電腦上的其他處理序。
- 如果您排程頻繁重新整理擷取，或者排程重新整理大型擷取，請增加背景程式處理序的處理序數。
- 在與執行背景程式處理序的電腦不同的其他電腦上執行 VizQL 處理序。讓它們在同一台電腦上意味著擷取重新整理可能會影響使用者檢視。
- 在安裝檔案存放區的節點上安裝的資料引擎執行個體用於查詢檢視請求的資料。請考慮將檔存儲處理序與背景程式處理序分離，以說明最大程度降低背景程式工作對使用者檢視的影響。
- **使用拓撲設定進行最佳化：**
    
    - 將檔案存放區與管理控制器放置於相同的節點，可減少或消除備份過程中在節點之間傳輸資料的需求，從而縮短備份 Tableau Server 的時間。若您的組織使用許多擷取，情況尤其如此。
    - 將存放庫 (pgsql) 與管理控制器節點放置於相同的位置，也有助於縮短備份時間，但節省的時間遠遠少於檔案存放區可節省的時間。
    
    除非發生初始節點故障，且您已將控制器移至另一個節點，否則管理控制器通常位於初始節點上。

**附註：**在具有三個或更多個節點的分散式安裝中，最多只能有兩個存放庫執行個體（主動和被動）。您也可以執行包含一個存放庫的 Tableau Server，但這樣做意味著無法對存放庫進行容錯移轉。有關詳情，請參閱 [Tableau Server 存放庫](https://help.tableau.com/current/server-linux/zh-tw/server_process_repository.htm)。
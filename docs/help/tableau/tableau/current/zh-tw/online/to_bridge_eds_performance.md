---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9cfc2232763e82ff3764b84362e26659314e63b3ad7561ad0e53fb9f12f66bc3
title: 最佳化 Bridge 更新效能
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/to_bridge_eds_performance.md
canonical_url: https://help.tableau.com/current/online/zh-tw/to_bridge_eds_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 56fe5e132c0b7ff8bba74a81bde8fbde18187765c7d51334fd468a82a1d17e4d
description: Optimize Tableau Bridge refresh performance for embedded data sources.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 最佳化 Bridge 更新效能

Tableau Bridge 支援已發佈資料來源和內嵌資料來源的資料擷取重新整理。發佈資料來源可讓您擴大組織內資料分析的觀眾。內嵌資料來源存放到工作簿中，可以輕鬆共用，而無需單獨共用資料來源。

發佈資料來源和內嵌資料來源各有優勢。一般來說，透過 Bridge 發佈的資料來源重新整理最適合長時間執行的重新整理工作。透過 Bridge 的內嵌資料來源重新整理最適合短期執行的重新整理工作和整合資料來源。

下表顯示使用 Bridge 時根據效能在發佈資料來源和內嵌資料來源之間進行選擇的一些建議。

**附註**：效能可能會有所不同，具體取決於您所執行的硬體和架構。

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 280px;"><col style="width: 300px;"></colgroup><tbody><tr><td><b>使用已發佈資料來源 </b></td><td><b>使用內嵌資料來源</b></td></tr><tr><td>發佈資料來源是實現資料集中管理的一步。可以與多個工作簿共用資料來源，並建立旨在最大限度地減少資料來源擴散並幫助人們找到適合其工作的資料的策略。有關已發佈資料來源的詳情，請參閱<a href="https://help.tableau.com/current/pro/desktop/zh-tw/publish_datasources_about.htm">已發佈資料來源的最佳做法</a>。</td><td>無須共用資料來源。資料只能用於工作簿內部；無法供其他使用者連線。</td></tr><tr><td>連線到僅包含私人網路連線的整合資料來源或僅存在輕量級公共連線和私人網路連線時。</td><td>內嵌資料來源包括來自公共網路資料來源的大型資料集和來自私人網路連線的短期執行工作。</td></tr><tr><td>對於長時間執行的重新整理工作，根據 Bridge 部署，已發佈資料來源可以提供更好的效能。</td><td><p>適用於短期執行的重新整理工作。如果在現有的已發佈資料來源或直接連線資料的工作簿上資料來源的重新整理時間預計超過 10 分鐘，則使用內嵌資料來源可能無法提供最佳效能。</p><p>為了確保長時間執行的重新整理任務不會佔用所有系統資源，並且不會阻止站台上其他資料擷取的重新整理，Tableau Cloud 對重新整理工作強制執行 120 分鐘的逾時限制。請參閱<a href="https://help.tableau.com/current/online/zh-tw/schedule_add.htm">擷取重新整理的時間限制</a>。</p></td></tr></tbody></table>

## 內嵌資料來源資料擷取重新整理疑難排解

如果重新整理工作達到逾時限制，可以嘗試使用以下選項解決問題。

- 減少擷取的大小。有關詳情，請參閱[最佳化擷取](https://help.tableau.com/current/server/zh-tw/perf_optimize_extracts.htm)。
- 如果使用完全重新整理，則在某些情況下使用累加式重新整理可能會有所幫助。有關詳情，請參閱[保持在逾時限制內](https://help.tableau.com/current/online/zh-tw/schedule_add.htm)。
- 將內嵌資料來源轉換為已發佈資料來源。
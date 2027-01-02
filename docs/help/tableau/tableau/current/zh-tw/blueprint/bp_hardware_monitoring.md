---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5c0f4def4de21954be8e45fc85d8f2c8bffe23b364c4876e057885b48605ffe
title: 硬體監控
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/blueprint/bp_hardware_monitoring.md
canonical_url: https://help.tableau.com/current/blueprint/zh-tw/bp_hardware_monitoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08bbebc32e613f7d9cf6263deb4747859a3a699ddf332b6c9369a9a398df1966
description: Blueprint guidance on routinely monitoring the hardware underlying Tableau Server for capacity and reliability.
---
[跳至主要內容](#main-content)

# 硬體監控

> [!TIP]
> 
> 此內容是 Tableau Blueprint 的一部分，這是一個成熟度架構，可讓您放大並改進組織使用資料推動影響的方式。請使用我們的[評估](https://www.tableau.com/zh-tw/learn/webinars/tableaus-blueprint-self-assessment)開啟您的旅程。

任何應用程式只有搭配與其執行的硬體才會可靠且達到高效能。定期監控 Tableau Server 部署的基礎架構是否受到容量限制相當重要，以避免系統（無論是實體伺服器還是虛擬機器）、內部部署或雲端環境負擔過重。系統管理員應監控 CPU、記憶體使用率、儲存 I/O、儲存空間和網路頻寬使用。

## Tableau Server

[Resource Monitoring Tool](https://help.tableau.com/current/server/zh-tw/rmt-intro.htm) 屬於 [Tableau Advanced Management](https://help.tableau.com/current/server/zh-tw/itm_intro.htm) 授權的一部分，自 2019.3 版起，此工具會透過網路使用者介面提供所有功能，讓使用者能全方位掌握 Tableau Server 的健康狀態。[Resource Monitoring Tools Agent](https://help.tableau.com/current/server/zh-tw/rmt-concepts.htm#agent-service) 在 Tableau 叢集中的每個節點上執行，以監控由 [Resource Monitoring Tool Master Server](https://help.tableau.com/current/server/zh-tw/rmt-concepts.htm#master-service) 整理的硬體運用、效能和活動。使用 WMI 每秒對處理器、記憶體、磁碟佇列和網路進行多次取樣以得出平均值。在預設情況下，記錄為嚴重的「環境關閉」事件在 15 秒的輪詢間隔中進行監控，並遵守三振規則。如果狀態在三個連續的輪詢間隔中處於離線狀態，或在 30 秒內未回覆，則將建立重大事件。如需詳細資訊，請參閱[效能](https://help.tableau.com/current/server/zh-tw/rmt-charts.htm#performance)和[環境關閉](https://help.tableau.com/current/server/zh-tw/rmt-incidents-environment-down.htm)。

![Tableau Resource Monitoring Tool 環境概觀。](/tableau/current/zh-tw/blueprint/zh-tw/Img/rmt-charts-environment-overview-performance.png)

最佳做法建議：

為了保持預留空間足夠並降低發生資源受限的可能，請根據您的硬體規格計算下列值，並根據這些值設定 Resource Monitoring Tool 的[硬體事件閾值](https://help.tableau.com/current/server/zh-tw/rmt-incidents-hardware.htm)：

- CPU 超過 80% 持續 5 分鐘
- 可用記憶體不足 25%
- 磁碟少於 20%

根據您的企業監控方法，可以使用代理程式型企業監控服務或 Windows 上的 [PerfMon](https://help.tableau.com/current/server/zh-tw/perf_collect_perfmon.htm)（[範例工作簿](https://help.tableau.com/current/server/zh-tw/perf_analyze_sample_workbook.htm)）完成硬體監控。Linux 管理員將使用 sysstat 工具或 vmstat 收集要在類似於 Windows 版本的工作簿中進行分析的資料。在 VMware、HyperV 或 Citrix 等虛擬平台上或在 [AWS](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring_ec2.html) (CloudWatch)、[Microsoft Azure](https://docs.microsoft.com/zh-tw/azure/virtual-machines/windows/monitor)（Azure 入口網站）和 [Google Cloud Platform](https://cloud.google.com/products/management/) (Google Stackdriver) 的公用雲端中部署時，這些平台有本身的公用程式可監控虛擬機器的使用情況。這些工具通常支援自動監控您的基礎結構，並在超出預設的 75-85% 運用閾值時發出警示。

另外，[TabMon](https://github.com/tableau/TabMon) 是免費提供的開放原始碼 Tableau Server 叢集監控工具。TabMon 提供使用 Tableau Desktop 分析的結構化輸出。如需詳細資訊，請觀看 [TabMon 範例工作簿引導](https://www.youtube.com/watch?v=62fZ3py0ZDA)，其中介紹如何在 Tableau Server 程序層級監控 CPU、記憶體使用率、儲存 I/O、儲存空間和網路頻寬。這些資訊將協助您瞭解何時擴展 Tableau Server。在 TabMon.config 檔案中，您應該每 300 秒監控一次，並將資料保留 30 天的間隔以管理資料庫的大小。

## Tableau Cloud

Tableau Cloud 的好處之一是系統會由 Tableau 管理和最佳化，因為它是 SaaS 分析平台。如果您正在連線到內部資料，則應監視 Tableau Bridge 的可用性和活動。身為站台管理員，您可以透過以下幾種方式監視 Tableau Bridge 用戶端：

- 使用內建的管理檢視[監視即時連線的資料來源流量](https://help.tableau.com/current/online/zh-tw/adminview_bridge_datasources.htm)
- [在站台設定頁面上監視用戶端狀態](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm#understand-client-status)
- 使用內建的管理檢視[監視 Bridge 擷取效能](https://help.tableau.com/current/online/zh-tw/adminview_bridge_extract.htm)
- 設定擷取重新整理通知的資料來源擁有者

需要注意的是，資料來源擁有者是指當資料來源發生故障時，會收到電子郵件的使用者。這點在集中管理模式下特別息息相關，因為 Bridge 用戶端的擁有者是站台管理員，當發生問題需要排除故障時，通常需要他們的介入。因為他們不會自動收到通知，所以不是 Bridge 用戶端擁有者的資料來源擁有者一般都會設定自動轉寄電子郵件給站台管理員，讓他們及時瞭解問題。

身為資料來源發佈者，如果您認為擷取需要花費比平常多的時間，可執行幾個疑難排解的方法。透過 Bridge 重新整理擷取有兩個元素：用 Bridge 在本機擷取，然後將該擷取項目傳送到 Online 並使其變為可用的項目。為了杜絕造成該問題的潛在原因，可能的謹慎做法是在 Tableau Desktop 中擷取相同的擷取項目，並將擷取持續時間與 Bridge 擷取該項目所需時間進行比較。如果發生任何異常情況，您應將其回報給您的 Tableau 聯絡人來檢查並取得支援。
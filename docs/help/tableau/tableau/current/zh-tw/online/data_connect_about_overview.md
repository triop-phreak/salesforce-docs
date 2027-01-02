---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 88d262cbefa1570f0a3b91ff7404f0ab8cb964343b90b149386621f5c046b76c
title: 關於 Data Connect
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/data_connect_about_overview.md
canonical_url: https://help.tableau.com/current/online/zh-tw/data_connect_about_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 97770dbdb13bf925b189a4d7ae8bf0f0a759d369ebb2a4f2b5f490b71510937f
description: Overview of Data Connect for accessing private network data, now closed to new deployments.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 關於 Data Connect

自 2025 年 9 月起，Tableau Data Connect 不再可用於新部署。我們建議現有客戶將其 Data Connect 部署移轉到[私人連線](https://help.tableau.com/current/online/zh-tw/private_connect_migrate_from_bridge.htm)或 [Tableau Bridge](https://help.tableau.com/current/online/zh-tw/data_fresh_sync_section.htm)。Data Connect 將在未來淘汰。

Data Connect 可讓 Tableau Cloud 使用者存取您的私人網路或雲端服務上的資料來源。Data Connect 作為共用責任模型運作。透過此模型，客戶提供實體或虛擬計算資源，Tableau 託管並管理這些資源上的 Data Connect Kubernetes 叢集。

在您的環境中，Data Connect Kubernetes 叢集負責管理一組容器。容器支援由一個或多個 Bridge 用戶端組成的執行階段環境。Bridge 用戶端是執行工作並支援組織之間跨防火牆進行安全通訊的程式。

Data Connect 服務包括：

- 叢集監視與疑難排解：Tableau 會監視 Bridge 用戶端的健康情況和使用情況。收集遙測資料是為了確保以最有效和最有效率的方式利用資源。
- 叢集維護：自動部署升級，叢集作業和維護由 Tableau 擁有並完全執行。Data Connect 會根據需求和可用計算集區自動最佳化工作負載的部署。
- 警示監視：持續提供事件管理，以快速解決問題，從而限制業務影響。

## 連接器支援

Data Connect 支援的連接器與適用於 Linux 的 Tableau Bridge 支援的連接器相同。要完整檢閱連線選項，請參閱[與 Bridge 的連線](https://help.tableau.com/current/online/zh-tw/to_sync_local_data.htm)。

## 環境支援

Data Connect 目前支援內部部署和 VCP 環境：Amazon Web Services (AWS)、Microsoft Azure 和 Google Cloud Platform (GCP)。Data Connect 節點與單一 Tableau Cloud 站台相容。節點必須與資料安裝在同一網路中。因此，客戶應為每個私人網路規劃至少三個節點，以維持服務的可用性。Data Connect 節點必須專用於 Data Connect。無法將任何其他容器部署到 Tableau 擁有的叢集。且不能將現有叢集用於 Data Connect。

## 架構

Data Connect 架構由三個主要元件和職責邊界組成。雖然存在一些重疊，但 Tableau 主要負責應用程式和協調流程層，而客戶則負責基礎結構（計算、作業系統、網路和儲存空間）及其所在的位置。

![](/tableau/current/zh-tw/online/zh-tw/Img/data_connect_setup_579x566.png)

1. Tableau Cloud 與 Kubernetes 業務流程服務通訊，以部署、監視和管理 Kubernetes 業務流程。
2. 初始化 Data Connect 時，透過連接埠 443 與協調流程提供者服務建立安全連線。
3. 設定服務後，Kubernetes 叢集將部署具有 Bridge 用戶端的容器。這些 Bridge 用戶端將負責執行 Tableau 工作負載。
4. Tableau Cloud 使用者登入 Tableau Cloud 以與資料連線服務互動。
5. 在設定時，Bridge 用戶端使用 HTTPS 初始化與 Tableau Cloud 的連線。連線成功後，Bridge 用戶端將使用 WebSocket (wss://) 連線與 Tableau Cloud 環境建立安全的雙向通訊。
6. 從 Tableau Cloud 發起的查詢針對資料庫執行，以支援終端使用者分析。

## 安全性

請參閱 [Data Connect 安全性](https://help.tableau.com/current/online/zh-tw/data_connect_security.htm)。

## Data Connect 元件

![](/tableau/current/zh-tw/online/zh-tw/Img/data_connect_object_relationship.png)

Data Connect 解決方案的主要元件是叢集。叢集是由一個或多個節點組成的 Kubernetes 叢集。每個 Kubernetes 節點至少託管一個容器，而該容器又託管 Bridge 用戶端。Bridge 用戶端執行即時和擷取查詢。

集區是網路規則的邏輯分組，指定哪些叢集應完成特定查詢。在部署規劃的內容中，集區託管一組端點（網域或 IP 位址），以實現負載平衡。網域包括私人雲端資料、關聯式資料、檔案資料等。

為讓叢集可存取和重新整理資料來源，每個集區都會指派給一個叢集。若要分散負載，可以向叢集新增多個集區。

## 部署概觀

![](/tableau/current/zh-tw/online/zh-tw/Img/data_connect_admin-tasks.png)

首先，在每台 Linux 伺服器上執行一個指令碼。此指令碼在您的環境中設定 Tableau 管理的 Kubernetes 叢集。Kubernetes 叢集由 Tableau 管理。

設定 Kubernetes 後，將 Docker 容器部署到叢集。然後，Tableau 會在容器內部署並遠端管理 Bridge 用戶端。建立 Tableau 的此設定後，將連線對應到私人網路資料來源。

有關部署 Data Connect 的更多資訊，請下載白皮書[《使用 Tableau Cloud 存取私人網路資料 - Data Connect 和 Tableau Bridge 的最佳做法》](https://www.tableau.com/zh-tw/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide)。

## 資料庫連線

查詢透過叢集中的 Bridge 用戶端進行管理。資料會直接從 Bridge 用戶端傳輸到 Tableau Cloud。Data Connect 不需要外部網路存取、防火牆洞或遠端電腦存取。

![](/tableau/current/zh-tw/online/zh-tw/Img/data_connect_query_data_flow.png)

1. Bridge 用戶端會使用安全的 WebSockets（wss://）建立與 Tableau Cloud Data Connect 服務的持久連線。然後，用戶端會等候 Tableau Cloud 發出的請求。
2. - 對於具有即時連線或虛擬連線的資料來源，Tableau Cloud 會向 Bridge 用戶端發起查詢。
    - 對於具有使用重新整理排程的擷取連線的資料來源，用戶端會收到重新整理排程請求並聯絡 Tableau Cloud 對資料來源 (.tds) 檔案使用安全連線 (https://)。
3. Bridge 用戶端使用作業請求中包含的認證連線到私人網路資料。
4. 資料庫傳回查詢結果。
5. Bridge 用戶端接收有效負載並將其傳回給 Data Connect 服務。
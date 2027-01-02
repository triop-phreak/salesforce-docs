---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d923fb27885b5c7c788fe20e6c59f36530f124e993453d57df0b3d8af1e79170
title: Data Connect 安全性
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/data_connect_security.md
canonical_url: https://help.tableau.com/current/online/zh-tw/data_connect_security.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b49c7a8b62a827214050c25223824d66f2a885c6d1d980727445e8df0b9ae00f
description: Understand Data Connect security architecture, layers, and authentication.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# Data Connect 安全性

自 2025 年 9 月起，Tableau Data Connect 不再可用於新部署。我們建議現有客戶將其 Data Connect 部署移轉到[私人連線](https://help.tableau.com/current/online/zh-tw/private_connect_migrate_from_bridge.htm)或 [Tableau Bridge](https://help.tableau.com/current/online/zh-tw/data_fresh_sync_section.htm)。Data Connect 將在未來淘汰。

Data Connect 作為共用責任模型運作。使用此模型，您可提供實體或虛擬計算資源，Tableau 會託管並管理這些資源上的 Data Connect Kubernetes 叢集。Tableau 可透過遠端管理、監視和維護 Kubernetes 叢集來減少管理開銷。Tableau 能夠執行補救動作以實現持續可用性，因此無需監視流量和連線狀態。此外，為減少延遲並降低網路擁塞，Data Connect 可讓您確定最能滿足您的效能要求的資料中心、邊緣位置和環境。在此模型中，Tableau 負責安全地操作 Data Connect 服務，您負責管理基礎結構和網路層。

![Data Connect 環境的各種元件以及管理這些元件的責任。](/tableau/current/zh-tw/online/zh-tw/Img/data_connect-security_894x611.png)

## 安全性設計

Data Connect 套用以下安全性設計：

- Data Connect 服務是一項控制平面服務，無法存取您的資料。Data Connect 服務的基礎元件是 Tableau Bridge。
- 為便於安全地傳輸資料，Data Connect 使用 Tableau Bridge，它可利用安全的 Web 通訊端與 Tableau Cloud 建立持續連線。
- Data Connect 服務不與資料庫認證或資料庫存取互動。資料庫認證安全地儲存在 Tableau Cloud 上，並傳遞到選取執行重新整理的 Tableau Bridge 用戶端。
- 所有通訊均從防火牆後面啟動，因此不需要任何額外的明確輸入防火牆規則來管理例外。

除其他作業外，Bridge 用戶端負責存取您的資料並與 Tableau Cloud 建立安全的 Web 通訊端連線。請參閱 [Bridge 安全性](https://help.tableau.com/current/online/zh-tw/to_bridge_security.htm)。

## 架構

![](/tableau/current/zh-tw/online/zh-tw/Img/data_connect_setup_579x566.png)

1. Tableau Cloud 與 Kubernetes 業務流程服務通訊，以部署、監視和管理 Kubernetes 業務流程。
2. 初始化 Data Connect 時，透過連接埠 443 與協調流程提供者服務建立安全連線。
3. 設定服務後，Kubernetes 叢集將部署具有 Bridge 用戶端的容器。這些 Bridge 用戶端將負責執行 Tableau 工作負載。
4. Tableau Cloud 使用者登入 Tableau Cloud 以與資料連線服務互動。
5. 在設定時，Bridge 用戶端使用 HTTPS 初始化與 Tableau Cloud 的連線。連線成功後，Bridge 用戶端將使用 WebSocket (wss://) 連線與 Tableau Cloud 環境建立安全的雙向通訊。
6. 從 Tableau Cloud 發起的查詢針對資料庫執行，以支援終端使用者分析。

## 安全性層

Data Connect 解決方案分為三個層。安裝在基礎結構中的_應用程式_、用於部署和管理應用程式的_協調流程_層以及支援網路和硬體的_基礎結構_。

- 應用程式層：資料庫驗證、將資料傳送至 Tableau Cloud 以及網路注意事項，請參閱 [Bridge 安全性](https://help.tableau.com/current/online/zh-tw/to_bridge_security.htm)。
- 協調流程層：請參閱下方的[容器協調流程](#orchestration)部分。
- 基礎結構層：在 Data Connect 共用責任模型中，基礎結構本身的安全性將由您負責。以下部分會介紹 Data Connect 協調流程層如何與基礎結構互動的安全性詳細資訊。

## 服務設定

在設定 Data Connect 期間，您將負責從網路內設定和啟動該服務。此流程會提供正確的存取層級，並指定要與 Tableau Cloud 站台整合的資料存取節點。有關 Data Connect 服務設定的詳細資訊，請參閱[步驟 1：設定叢集](https://help.tableau.com/current/online/zh-tw/data_connect_setup.htm#setup-cluster)。

初始化 Data Connect 解決方案時，會發生以下情況：

- 驗證 Data Connect 節點健康情況。
- 透過連接埠 443 與協調流程提供者服務建立安全連線。
- 下載 Kubernetes 作業軟體並安裝到電腦上。此軟體可讓 Tableau 遠端部署和管理 Data Connect。
- 透過安全連線查詢 Data Connect 節點資訊，以維護服務的健康情況。

您的資料絕不會透過協調流程連線傳輸。

## Tableau Cloud 通訊

從基礎結構到 Tableau Cloud 的所有通訊均從防火牆後面啟動。您不必管理其他例外。

有關 Data Connect 通訊和基礎結構設定的更多資訊，請參閱[網路規格](https://help.tableau.com/current/online/zh-tw/data_connect_get_started.htm#Networki)。

## Tableau Cloud 驗證

Data Connect 可建立用於保護 Tableau Bridge 與 Tableau Cloud 的連線安全性的驗證權杖。這些權杖特定於站台，並由與其關聯的 Bridge 用戶端集區使用。權杖儲存在叢集上的 [Kubernetes 密碼](http://kubernetes.io/docs/concepts/configuration/secret/)中，由 Data Connect 管理。部署在該叢集上的 Bridge 用戶端會存取這些權杖來登入 Tableau Cloud，但這些權杖不會儲存在用戶端上。

為讓 Data Connect 服務順利執行，所有使用 Data Connect 站台的站台管理員都需要在 Tableau Cloud 中每 90 天重新整理一次其集區的權杖。若未重新整理權杖，則該集區中的 Bridge 用戶端將無法向 Tableau Cloud 站台進行驗證，並且使用該集區的作業將失敗。

## 資料庫驗證

可以在 [Bridge 安全性](https://help.tableau.com/current/online/zh-tw/to_bridge_security.htm)中找到有關驗證的更多詳細資訊。

在資料庫驗證的內容中，請務必瞭解 Data Connect 僅支援 Bridge 重新整理排程，而不支援 Bridge 舊版排程。

## 容器協調流程

協調流程層只是一個控制層，無法存取資料層，因此不會與客戶資料互動。Data Connect 與資料層互動的唯一層面是安裝在基礎結構上的應用程式。此應用程式是 Bridge 用戶端。

## 安全性常見問題集

### 容器上佈建了哪些程式碼？

除了 Kubernetes 作業 (kops) 所需的軟體之外，還部署了適用於 Linux 容器的 Tableau Bridge。建立基礎映像時，必須佈建資料庫驅動程式。

### 如何管理 Data Connect 部署的軟體上偵測到的漏洞？

您透過基礎映像提供 Data Connect 部署的所有軟體。若要變更部署的軟體，需要提供新的基礎映像。然後，該映像將部署到該集區中的所有 Data Connect 節點。

### Data Connect 需要何種層級的電腦存取權？

Data Connect 需要對您的基礎結構進行管理層級的存取。此存取權可讓 Tableau 進行更新和維護服務。
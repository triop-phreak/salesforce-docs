---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e08ffcfcada043c5cc414ed94e908dd242ad5ceb701be290dfcfef15405cb0b0
title: 管理 Data Connect
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/data_connect_admin.md
canonical_url: https://help.tableau.com/current/online/zh-tw/data_connect_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 39204921af6d1b383cae48e52f36bf77d8543e1c925656d0d422bf972760005a
description: Manage Data Connect nodes, licenses, health, and capacity in a shared responsibility model.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 管理 Data Connect

自 2025 年 9 月起，Tableau Data Connect 不再可用於新部署。我們建議現有客戶將其 Data Connect 部署移轉到[私人連線](https://help.tableau.com/current/online/zh-tw/private_connect_migrate_from_bridge.htm)或 [Tableau Bridge](https://help.tableau.com/current/online/zh-tw/data_fresh_sync_section.htm)。Data Connect 將在未來淘汰。

Data Connect 作為共用責任模型運作。透過此模型，客戶提供實體或虛擬計算資源，Tableau 託管並管理這些資源上的 Data Connect Kubernetes 叢集。Tableau 可透過遠端管理、監視和維護 Kubernetes 叢集來減少管理開銷。在此模型中，Tableau 負責安全地營運 Data Connect 服務，而客戶則負責管理基礎結構和網路層。

![](/tableau/current/zh-tw/online/zh-tw/Img/data_connect-security_616x420.png)

## 管理 Data Connect 節點

作為共用責任模型的一部分，Tableau 負責對部署在 Data Connect 節點上 Bridge 用戶端的健康情況進行疑難排解。您負責節點本身的健康情況，保持電腦為最新狀態且健康，並管理網路連線。為支援管理 Data Connect 節點，需要節點動作時，Tableau 會在 Tableau Cloud 中提供通知。

### 節點授權

Data Connect 按節點授權，可供使用 Tableau Cloud Enterprise 或 Tableau + 版本的客戶購買。一次只能將節點新增到單一叢集。瞭解詳情，請參閱[關於 Data Connect](https://help.tableau.com/current/online/zh-tw/data_connect_about_overview.htm)。

節點授權可在 Tableau Cloud Manager 租用戶上的所有站台之間共用。這可讓您跨不同站台共用叢集，而無需為個別節點授權支付費用。若您在設定叢集之前發現 Data Connect 節點授權已被耗用，則表示租用戶上的另一個站台已設定 Data Connect 節點。請考慮與租用戶上的其他站台共用 Data Connect 節點，以降低整體成本。

### 監視節點健康情況

若某個節點變得狀態不良或與 Tableau Cloud 失去連線，則系統會向 Tableau Cloud 站台管理員提供詳細資訊。

系統會提供節點使用率百分比，以便近乎即時地監視您的部署。提供的值每 15 秒重新整理一次，並會在您重新整理瀏覽器時顯示更新的值。節點電腦的 CPU 使用率超過 90% 或記憶體負載超過 80% 時，Tableau Cloud 使用者體驗中會顯示通知。

有關對節點問題進行疑難排解的更多資訊，請參閱[對服務初始化和健康情況進行疑難排解](#Troubles)。

### 從叢集中新增和移除節點

可以從叢集中新增和移除節點，以適應不同的使用模式。但是，它們每次只能服務於一個叢集，並不適用於在叢集之間進行動態變更。若要新增或移除節點，您必須是叢集擁有者站台上的站台管理員。請參閱[從現有叢集中新增節點](https://help.tableau.com/current/online/zh-tw/data_connect_setup.htm#add-node)和[從現有叢集中移除節點](https://help.tableau.com/current/online/zh-tw/data_connect_setup.htm#remove-node)。

### 管理節點容量

隨著 Data Connect 工作負載的增長，您可能會開始遇到最初提供的現有基礎結構的限制。擴充 Data Connect 服務容量有兩種方法。第一種方法是增加用於 Data Connect 節點的電腦的大小。第二種方法是增加叢集中的節點數量。

增加電腦的 CPU 將特別有利於節點上即時查詢和內嵌資料來源擷取的輸送量。增加記憶體將特別有利於節點上已發佈資料來源擷取的效能。

增加叢集內的節點數量將增加整個系統的輸送量。

有關容量規劃的更多資訊，請下載白皮書[使用 Tableau Cloud 存取私人網路資料](https://www.tableau.com/zh-tw/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide)。

### 變更現有節點

在 Data Connect 積極部署期間，可能需要對節點基礎結構進行運作變更。這可以包括向基礎結構新增記憶體或 CPU、輪換節點新電腦或在節點上執行維護。

變更節點身分（主機名稱或 IP 位址）或以其他方式影響網路可用性，會導致 Data Connect 節點停機。

若要變更節點身分（主機名稱或 IP 位址），則需要在進行變更之前採取額外步驟刪除 Tableau Cloud 中的節點，然後在變更完成後將該節點上線為新節點。

**範例情境 #1：無需重新啟動即可為現有電腦新增資源**

一些雲端提供者可讓您向現有電腦新增資源（CPU/記憶體），而無需重新啟動電腦。在這種情況下，不需要進行任何 Data Connect 變更，並且服務將利用額外的資源，而不需要 Data Connect 動作。

**範例情境 #2：進行需要重新啟動電腦但不影響網路或電腦身分的變更**

通常，電腦維護或為現有電腦新增資源（CPU/記憶體）需要重新啟動電腦本身，但不會影響電腦身分或網路。在這些情況下，需要重新啟動的節點會在重新啟動期間與 Tableau Cloud 中斷連線。重新啟動後，還需要在電腦上啟動 Data Connect 服務。此流程完成後（通常少於 1 小時），節點會在 Tableau Cloud 中顯示為「可用」。啟用 Data Connect 不需要其他動作。

若您意外變更了電腦身分，請參閱範例情境 #3。

若在維護期間意外影響了電腦的網路，請參閱[對服務初始化和健康情況進行疑難排解](#Troubles)。

**範例情境 #3：進行需要變更節點身分（主機名稱或 IP 位址）的變更**

在這種情況下，必須先刪除節點以中斷節點與 Tableau Cloud 的連線，然後再進行任何變更。節點中斷連線後，進行必要的維護，並將節點新增回叢集。

**範例情境 #4：進行影響網路的變更**

若您組織中的另一個團隊或協力廠商為您託管電腦，這種情境最為常見。若他們對電腦進行維護並且影響電腦的網路，則節點將在 Tableau Cloud 中變得不可用。要解決此問題，需要解決網路問題，在某些情況下，還需要重新啟動電腦。有關適當網路設定的更多詳細資訊，請參閱[對服務初始化和健康情況進行疑難排解](#Troubles)。

## 共用 Data Connect 叢集

Tableau Cloud 租用戶（Tableau Cloud Manager）上的所有站台都可以使用 Data Connect 叢集及其對應的節點。共用基礎結構可降低在 Tableau Cloud 部署中執行 Data Connect 的成本。共用叢集可讓租用戶內不同站台上的查詢使用相同的節點基礎結構。

共用叢集後，共用站台上的站台管理員將負責在其站台中設定集區。建立集區之後，站台上的查詢將開始使用 Data Connect，以便查詢傳送至集區中指定的網域。

請參閱[（可選）步驟 4：跨站台共用叢集](https://help.tableau.com/current/online/zh-tw/data_connect_setup.htm#\(Optiona)。

### 共用叢集的角色和職責

叢集擁有者和叢集接收者共同管理共用叢集。

#### 叢集擁有者

最初設定 Data Connect 叢集的站台的站台管理員稱為_叢集擁有者_。叢集擁有者負責代表使用該叢集的所有站台確保 Data Connect 節點的健康情況。叢集擁有者還負責設定擁有叢集的站台上的集區，以及監視該站台的個別查詢的健康情況。但是，在所有其他站台上設定集區和監視個別查詢的健康情況將由設定這些集區的站台負責。

#### 叢集接收者

最初未設定 Data Connect 叢集的站台的站台管理員稱為_叢集接收者_。叢集接收者無法瞭解節點的健康情況，也無法從其站台對節點健康情況採取措施。叢集接收者站台管理員僅負責建立集區和監視個別查詢的健康情況。

任何有關跨站台用途節點健康情況的通訊都必須在 Tableau Cloud 之外進行。

#### 共用叢集責任摘要

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>責任</th><th>叢集擁有者</th><th>叢集接收者</th></tr><tr><td><p>設定</p></td><td><p>叢集設定</p><p>網路設定</p><p>為所有站台安裝驅動程式</p><p>為所有接收者站台新增基礎映像</p></td><td>向叢集擁有者提供集區 ID 和驅動程式要求</td></tr><tr><td>啟用</td><td>共用叢集</td><td>&nbsp;</td></tr><tr><td>集區設定</td><td>由擁有站台的站台管理員管理</td><td>由接收站台的站台管理員管理</td></tr><tr><td>監視</td><td>叢集擁有者在叢集層級監視 Data Connect 健康情況</td><td>&nbsp;</td></tr><tr><td>重新整理權杖（90 天）</td><td>在自己的站台上進行重新整理</td><td>在自己的站台上進行重新整理</td></tr><tr><td><p>重新整理基礎映像</p><p>附註：</p><ul><li><p>流量將暫停，直到 Pod 恢復到執行狀態。</p></li><li><p>若您正在使用舊版的 Bridge 用戶端執行 Data Connect，而我們的團隊已在雲端升級了基礎映像版本，那麼下次重新整理基礎映像時，系統將使用升級後的 Bridge 用戶端版本。</p></li></ul></td><td>在自己的站台上進行重新整理</td><td>在自己的站台上進行重新整理</td></tr><tr><td>查詢健康情況</td><td>在自己的站台上進行監視</td><td>在自己的站台上進行監視</td></tr></tbody></table>

## 對服務初始化和健康情況進行疑難排解

Data Connect 使用共用責任模型在您的環境中部署 Tableau Bridge，並將私人網路資料保持為最新狀態。本疑難排解部分涵蓋設定 Data Connect 時可能出現的問題以及導致現有叢集和節點無法使用的問題。

![](/tableau/current/zh-tw/online/zh-tw/Img/data_connect_setup_526x514.png)

若您遇到啟動問題，請驗證以下連線和存取：

- Data Connect 基礎結構、叢集和容器需要對編排提供者服務（上圖中的#2）和 Tableau Cloud（僅限出站，#5）進行網路存取。
- Data Connect 基礎結構、叢集、容器和代理程式需要透過網路存取您的資料庫 (#6)。

參看[網路規格](https://help.tableau.com/current/online/zh-tw/data_connect_get_started.htm#Networki)。

## 監視 Data Connect 查詢健康情況

Data Connect 部署並管理 Bridge 用戶端。個別 Bridge 用戶端負責傳送到私人網路資料的查詢。要深入瞭解，請參閱[架構](https://help.tableau.com/current/online/zh-tw/data_connect_about_overview.htm#Architec)。

Tableau Cloud 中提供了多種監視解決方案，可協助您管理 Data Connect 處理的個別查詢的不同監視情境。所有這些解決方案均可供所有管理員使用。管理員可以向非管理員使用者提供管理員洞察和活動記錄檔。

**即時監視**

- 作業頁面：監視過去 24 小時內執行的作業的即時擷取作業狀態。請參閱[在 Tableau Cloud 中管理背景作業](https://help.tableau.com/current/online/zh-tw/server_backgrounder_job_management.htm)。
- 管理員檢視：監視即時擷取作業狀態和效能。包括近期工作歷史以供長期分析。參閱 [尋找管理視圖](https://help.tableau.com/current/online/zh-tw/adminview.htm)。

**歷史分析**

- 管理員洞察：使用在您的環境中發佈的 Tableau Cloud 資料來源監視作業狀態和效能。這些資料每天更新，並顯示歷史資料以供長期分析。如果需要，可以與非管理員使用者共用。請參閱[使用管理員洞察建立自訂檢視](https://help.tableau.com/current/online/zh-tw/adminview_insights.htm)。
- 活動記錄檔：使用記錄檔資料來監視作業狀態和效能，記錄檔資料可以根據您的分析需求儲存。若需要，可以與非管理員使用者共用這些資料。僅適用於 Tableau Cloud Enterprise 和 Tableau+ 客戶。請參閱[活動記錄檔](https://help.tableau.com/current/online/zh-tw/activity_log_overview.htm)。

請注意，對於共用 Data Connect 叢集，Data Connect 查詢的監視在站台層級進行管理。站台管理員僅能夠監視使用其站台中的集區的查詢。

有關透過各種使用者情境監視個別作業的完整描述，請下載白皮書[使用 Tableau Cloud 存取私人網路資料](https://www.tableau.com/zh-tw/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide)。

有關對個別錯誤進行疑難排解的資訊，請參閱「對個別查詢中的錯誤進行疑難排解」。
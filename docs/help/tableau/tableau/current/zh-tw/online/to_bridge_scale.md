---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d4f68a9fc2fdfb80c6055b25e18c889cbd0621b89a28bb6a5f13713469001153
title: 規劃您的 Bridge 部署
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/to_bridge_scale.md
canonical_url: https://help.tableau.com/current/online/zh-tw/to_bridge_scale.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 23399a28599d52e515173839c003e9a5e2e427ed8c247ec7e0b43d2d070cd2b4
description: Plan and optimize your Tableau Bridge deployment.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 規劃您的 Bridge 部署

作為網站管理員，如果您是首次設定 Tableau Bridge 或進行升級，則應遵循一組建議、最佳作法和規劃工作，以便為您的組織最佳化 Bridge。

有關 Bridge 的一般概觀，請參閱[使用 Bridge 來保持資料的最新狀態](https://help.tableau.com/current/online/zh-tw/qs_refresh_local_data.htm)。

在部署 Bridge 之前，請檢閱下列資訊，以利身為網站管理員的您瞭解 Bridge 的不同元件、這些元件如何搭配運作，及其對您的 Bridge 部署有何影響。

### Bridge 軟體

Bridge 是一款獨立軟體，免費提供，可與 Tableau Cloud 一同使用。Bridge 是一個安裝在防火牆後方的精簡型用戶端，可讓私人網路資料與 Tableau Cloud 之間進行連線。

要利用最新的安全性和功能更新，請始終從[下載](https://www.tableau.com/zh-tw/support/releases/bridge)頁面安裝最新版本的 Bridge 用戶端。有關詳情，請參閱[安裝 Bridge](https://help.tableau.com/current/online/zh-tw/to_bridge_install.htm) 主題。

多數情況下，您將掌控組織中數個用戶端或用戶端集區的設定與管理。

- 用戶端一次只能註冊到一個網站。
- 一個網站可註冊的用戶端沒有數量上的限制。

### 資料庫驅動程式

為了讓私人網路資料與 Tableau Cloud 能夠互相順暢地連線，Bridge 需要以驅動程式與某些資料庫進行通訊。有些驅動程式軟體會隨用戶端安裝。有些驅動程式軟體則必須個別下載並安裝。有關詳情，請參閱「安裝 Bridge」主題中的[安裝 Bridge](https://help.tableau.com/current/online/zh-tw/to_bridge_install.htm#database-drivers)一節。

### 共用容量

預設情況下，資料新鮮度工作、即時查詢以及使用透過 Bridge 重新整理排程重新整理的擷取連線的資料來源或虛擬連線均會在某個集區的所有可用用戶端中分佈並進行負載平衡。Tableau Cloud 會將每個作業傳送至集區中已連線的一個用戶端。無法選擇由哪個用戶端執行作業。顯示為**「已中斷連線」**的用戶端不會收到作業。

| 資料重新整理工作 | 共用支援 | 並行容量 |
| --- | --- | --- |
| 即時查詢 | 是 | 每個用戶端 16 個即時查詢 |
| 擷取連線 - Bridge 重新整理排程（已發佈資料來源） | 是 | 每個用戶端 10 次重新整理（[可設定](https://help.tableau.com/current/online/zh-tw/to_sync_change_computer_site.htm#poolcapacity)） |
| 擷取連線 - Bridge 舊版排程 | 否 |  每個用戶端 1 次重新整理 |

關於即時查詢並行的附註：

- 每個用戶端 16 個即時查詢的容量是預設設定，而不是可設定的客戶設定。
- 用戶端達到此上限後，任何其他傳入的請求都會在該特定用戶端的佇列中等待；這些請求不會遭到拒絕，也不會重新指派或移至其他用戶端。
- Tableau Cloud 會從集區中已連線的用戶端進行選取，而不考慮目前的用戶端負載。
- 每個站台單獨的上限也會同時套用於您的部署。

Bridge 的設計是為了向上擴充和向外擴充。設定 Bridge 部署時，請考量以下事項：

- 對於在較高規格的機器上執行的較小用戶端集區，可將每個用戶端縱向擴展，以並行執行更多排程的重新整理作業。
- 對於在較低規格的機器上執行的較大用戶端集區，雖然每個用戶端可並行執行的重新整理作業較少，但整體而言，每個用戶端仍可為集區提供高輸送量和容量。

有關 Tableau 站台容量的資訊，請參閱[並行作業能力](https://help.tableau.com/current/online/zh-tw/to_site_capacity.htm#concurrent-jobs-capacity)。

### 資料存取和驗證

資料來源或虛擬連線連線到的基礎資料通常需要驗證。如果需要驗證，可由發佈者或擁有者設定取得資料庫認證的方式。

資料來源

資料來源身分驗證組態選項為：提示使用者或內嵌密碼。

如果資料來源設定為提示使用者，則資料庫認證不會隨著連線一起儲存。這表示，開啟資料來源（或使用資料來源的工作簿）的使用者必須輸入自己的資料庫認證才能存取資料。若設定資料來源時內嵌了密碼，則資料庫認證會與連線一起儲存，並供存取資料來源（或使用該資料來源的工作簿）的任何人使用。有關詳情，請參閱[設定認證以存取您發佈的資料](https://help.tableau.com/current/pro/desktop/zh-tw/publishing_sharing_authentication.htm)。

**虛擬連線**

資料庫憑證與虛擬連線的連線一起儲存，供存取虛擬連線的任何人使用。

### 內容管理

多數情況下，網站管理員會控管 Bridge 用戶端。內容所有者自行管理資料來源或虛擬連線以進行各項工作，包括發佈及更新資料庫認證和重新整理排程。

### 逾時限制

Tableau Cloud（而非 Bridge）強制執行 15 分鐘的逾時限制。此限制會按每個請求套用於即時查詢與內嵌資料來源（EDS）擷取重新整理，且包含在 Bridge 用戶端佇列中等待的任何時間。使用者工作階段整體的執行時間可能更長，因為一個工作階段可以包含多個單獨請求。此 15 分鐘限制不適用於已發佈資料來源 (PDS) 擷取重新整理，其預設逾時為 24 小時（可由用戶端設定）。

達到 15 分鐘限制後：

- 您會在介面中收到逾時錯誤。
- Tableau Cloud 會停止等待回應。但是，這並不會取消或停止基礎資料庫上正在執行的查詢。
- 查詢會繼續在資料庫上執行，並消耗 Bridge 用戶端容量，直到完成為止。
- 最終傳回查詢後，會捨棄遲來的結果。

有關詳情，請參閱[變更 Bridge 用戶端設定](https://help.tableau.com/current/online/zh-tw/to_sync_change_computer_site.htm#timeout)。

### 硬體推薦設定

下表顯示了執行 Bridge 之虛擬環境的硬體指南。這些準則是根據每個用戶端能夠並行執行所需的並行重新整理數。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" rowspan="2">&nbsp;</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" colspan="2" style="text-align: center;">每個用戶端並行值行重新整理</th></tr><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: left;">&lt;=5</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">&lt;=10</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">vCPU</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">8</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">RAM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">16 GB</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">32 GB</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">NVMe SSD</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">150 GB</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">300 GB</td></tr></tbody></table>

**磁碟空間注意事項**

所需的可用空間由在 Bridge 用戶端上平行建立的資料擷取（.hyper 檔案）的合併大小決定。此過程類似於在 Tableau Desktop 中建立擷取，其中需要將擷取檔案暫時儲存到磁碟。

若要規劃磁碟空間，請計算預期同時重新整理的資料來源的最大大小。確保系統磁碟機至少有該大小的可用空間，再加上緩衝區，以容納暫存檔案。

對於 Windows 版 Tableau Bridge，規劃時務必考慮臨時磁碟使用情況。請參閱下面的 [Windows 磁碟空間規劃](#disk-windows)部分。

**虛擬環境**

任何 Tableau 產品只要設定了適當的基礎 Windows 作業系統和最低硬體需求，就可在虛擬化環境中運作。

- Amazon EC2
- Citrix 環境（非串流）
- Google Cloud Platform
- Microsoft Azure
- Microsoft Hyper-V
- 並行
- VMware

## Linux 部署

要在 Linux 上使用 Bridge，則必須建立自訂 Docker 映像，安裝 RPM 套件，然後在容器映像內部執行 Bridge。Red Hat 與 Amazon Linux 支援 Linux 版 Bridge 專案 。更多資訊請參閱[為容器安裝針對 Linux 的 Bridge](https://help.tableau.com/current/online/zh-tw/to_bridge_linux_install.htm)。

## **Windows 部署**

Tableau 建議在防火牆後的專用電腦中安裝 Bridge 用戶端。每台電腦僅執行一個 Bridge 用戶端，並在「服務」模式下進行設定。請勿在同一台電腦上執行多個用戶端。這包括從個別的 Windows 使用者帳戶登入，或使用不同的 Tableau Cloud 帳戶。這樣做會破壞用戶端的穩定性，並觸發非預期的服務終止。

**附註：**如果有多個用戶端在不同 Windows 使用者帳戶下執行，Tableau Cloud 會將每個用戶端分別列為獨立用戶端，並在電腦名稱後附加數字（比如 MYPC\_1），而且兩者可能都會顯示為「已連線」。如果發現此情況，請在所有次要使用者帳戶上登出並關閉 Bridge，以避免與您的 **服務模式** 部署發生衝突。

- Microsoft Windows 10 或更高版本（64 位元）
- Windows Server 2016、Windows Server 2019、Windows Server 2022
    
    **附註**：目前尚不支援 Windows Server 2025。有關詳細資訊，請參閱產品 Knowledge 文章 [Tableau Server 與 Windows Server 2025 不相容](https://help.salesforce.com/s/articleView?id=004811287&type=1)。
- CPU 必須支援 SSE4.2 和 POPCNT 指令集

有關更多資訊，請參閱[Windows 用戶端要求](https://help.tableau.com/current/online/zh-tw/to_bridge_client.htm#reqs)。[Windows 用戶端要求](https://help.tableau.com/current/online/zh-tw/to_bridge_client.htm#reqs)

### Windows 磁碟空間規劃

在 Windows 上部署 Tableau Bridge 時，磁碟空間規劃的主要關注事項是確保系統磁碟機（通常為 C:）上有足夠的可用空間，無論 Tableau Bridge 應用程式安裝在何處：

- 預設行為：與將其所有檔案移動至所選安裝磁碟機的 Tableau Server 不同，Tableau Bridge 用戶端使用執行它的使用者的預設 Windows 設定檔設定。
- 使用位置：擷取重新整理所需的大量磁碟空間會被暫存 (TEMP/TMP) 檔案和「我的 Tableau Bridge 存放庫」資料夾佔用。
- 系統磁碟機相依性：除非 Windows 管理員已明確變更使用者的預設設定檔設定，否則即使 Bridge 用戶端安裝在個別磁碟機（例如 D:）上，TEMP 目錄和使用者設定檔也將位於系統磁碟機（例如 C:）上。

始終確認系統磁碟機 (C:) 有足夠的可用磁碟空間來處理擷取建立期間產生的暫存檔案，因為這是 TEMP/TMP 資料夾的預設位置。

### Windows 所需帳戶

Bridge 部署需要兩種類型的帳戶：Windows 服務帳戶和 Tableau Cloud 帳戶。

**Windows 服務帳戶**

Bridge 用戶端可在兩種模式下執行：應用程式或服務。要在服務模式下執行用戶端，必須具備「以使用者身分登入」權限的 Windows 服務帳戶。服務模式可讓用戶端連續執行，而無需專屬的已登入使用者。建議使用服務模式以支援 1) 即時連線到私人網路資料的資料來源或虛擬連線，以及 2) 用戶端的負載平衡（集區）。有關這兩種模式的詳情，請參閱[關於 Bridge 用戶端](https://help.tableau.com/current/online/zh-tw/to_bridge_client.htm)。

**附註：** 建議在單一 Windows 服務帳戶下執行的用戶端不要超過 10 個。

**Tableau Cloud 帳戶**

Tableau Cloud 會依據登入用戶端並加以管理的使用者對用戶端進行驗證。因此，必須要有 Tableau Cloud 站台管理員帳戶才能執行某些管理工作（例如，在集區新增或從集區移除用戶端），在用戶端和 Tableau Cloud 站台上都是如此。

必須具備下列其中一個網站角色，才可管理 Bridge：

- 站台管理員 Creator
- 站台管理員 Explorer

非管理員站台角色，比如 Creator 和 Explorer 可以發佈資料來源、重新整理資料並使用 Bridge 在 Tableau Cloud 和私人網路資料之間的輔助即時和擷取連線。需要 Creator 或 Explorer（可發佈）角色及資料管理，才能使用 Bridge 發佈虛擬連線，並讓資料保持在最新狀態。

#### 排程容量

由於 Bridge 用戶端可以輕鬆連線與中斷連線，因此可以利用指令碼在預期的將資料保持為最新狀態工作負載之前排程 Bridge 容量（即正在執行的用戶端電腦的數量）。

例如，若 Bridge 用戶端在 AWS 的虛擬機器上執行，則以下 AWS 資源可以幫助您開始進行排程： 

- [AWS 執行個體排程器](https://docs.aws.amazon.com/solutions/latest/instance-scheduler/welcome.html)
- [如何使用 AWS 執行個體排程器停止和啟動執行個體？](https://aws.amazon.com/premiumsupport/knowledge-center/stop-start-instance-scheduler/)
- [如何使用 Lambda 定期停止和啟動 Amazon EC2 執行個體？](https://aws.amazon.com/premiumsupport/knowledge-center/start-stop-lambda-cloudwatch/)

### Windows 中的新 Bridge 部署

要部署 Bridge，請執行以下動作：

1. 在每台電腦中使用 Windows 服務帳戶登入，並安裝最新的用戶端。
2. 安裝完成後，使用 Tableau Cloud 站台管理員認證登入該用戶端，以確保用戶端 [在服務模式下執行](https://help.tableau.com/current/online/zh-tw/to_bridge_client.htm)（預設為開啟）。
3. 開啟瀏覽器，使用您的網站管理員認證登入 Tableau Cloud，然後移至 Bridge 設定頁面，以確保：
    
    1. [安裝的用戶端已正確連結至網站。](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm#step-1-ensure-clients-can-connect-to-the-site)
    2. [用戶端是客戶集區的一部分。](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm#step-2-enable-pooling)
4. 使用與 Bridge 連線的資料來源管理檢視[監視](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm#monitor-data-freshness-tasks) Bridge 即時查詢，並重新整理Tableau Cloud 的「作業」頁面上的作業。

## 升級現有的 Bridge 部署

與以前的版本一樣，此版本中的企業改進旨在補強現有的 Bridge 部署。與其他部署一樣，我們建議執行以下步驟。

**附註：** 

- 無法將包含預設集區的站台設定為存取特定私人網路。為減少此集區的存取範圍並啟用更多進階排程功能，我們建議您建立新集區並將其對應到特定網域。有關詳情，請參閱[步驟 2：設定集區](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm#step2)。
- 由於 Bridge 集區對應到特定網域並重新整理來自特定網域的資料，我們強烈建議透過以下方式之一更新包含與多個網域的連線的資料擷取資料來源：
    
    - 整合基礎資料位置，使連線在同一個網域中
    - 變更每個連線的連線類型，以使用即時查詢
    - 將每個連線轉換為資料來源
    - 設定專案範圍的路由規則，以跨網域引導流量。如需詳細資訊，請參閱[管理路由規則](https://help.tableau.com/current/online/zh-tw/routing_rules.htm)。
- 在 1) Mac 上使用 Tableau Desktop，2) 從 Windows 網路檔案共用發佈基於檔案的資料來源，然後 3) 設定 Bridge 重新整理排程時，重新整理將會失敗。若此基於檔案的資料來源是您組織的業務關鍵資源，請考慮改為設定 Bridge 舊版排程。有關詳情，請參閱[設定 Bridge 舊版排程](https://help.tableau.com/current/online/zh-tw/to_sync_schedule.htm#Set)。
- 現有資料來源，包括所有已使用 Bridge 舊版排程設定檔基於檔案的資料來源，並與特定用戶端關聯，將繼續按預期執行。**重要提示：**版本 2025.2 中將移除對 Bridge 舊版排程的支援。為確保平穩過渡，我們建議您使用 Bridge 重新整理排程。有關詳細資訊，請參閱[從 Bridge 舊版移轉到 Bridge 重新整理排程](https://help.tableau.com/current/online/zh-tw/to_sync_schedule.htm#migrate)。

### 升級步驟

1. 新增用戶端。
2. 建立新集區，將網域與集區對應，並將版本用戶端指派給集區。
    
    按照[步驟 2：設定集區](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm#step2)、[步驟 3：為集區設定路由規則](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm#step3)以及[步驟 4：將用戶端新增至集區](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm#step4)。
3. 如果您使用 Bridge 舊排除，請要求資料來源擁有者轉換（舊）排程。請參閱[從 Bridge 舊版移轉到 Bridge 重新整理排程](https://help.tableau.com/current/online/zh-tw/to_sync_schedule.htm#migrate-from-bridge-legacy-to-online-schedules)。
    
    > [!IMPORTANT]
    > 
    > **重要資訊：**我們建議，資料來源擁有者在此程序中，應先針對日常業務最不需要的擷取資料來源轉換重新整理排程。這是因為將 Bridge 舊版改為 Bridge 重新整理排程將立即刪除現有的重新整理排程。
4. 升級現有客戶端。有關詳情，請參閱[安裝 Bridge](https://help.tableau.com/current/online/zh-tw/to_bridge_install.htm#upgrade)。
5. 在集區中新增現有用戶端。

升級後，請確定已升級的用戶端以 Window 服務的形式執行，然後將這些用戶端新增至集區。有關詳情，請參閱[步驟 4：將用戶端新增至集區](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm#step4)。

## 此區段的其他文章
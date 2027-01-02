---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c97cd91197c5372567c9c68665afd3b702f966c1b12aa21b5bca5643935232dc
title: 設定集區
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/to_enable_bridge_live_connections.md
canonical_url: https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ecf374ab03587d2505c948a712d83bda92c8c10d14807219e819cd2323e4ceb0
description: Configure pools for load balancing Tableau Bridge clients.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 設定集區

本主題將介紹網站管理員可以如何設定和管理 Bridge 用戶端的集區。集區可允許網站中的用戶端為連線至私人網路資料的資料來源的資料新鮮度工作進行負載平衡。

集區的目的是在集區中可用的用戶端之間指派資料新鮮度工作（或負載平衡）。集區對應到網域，使您能夠限制對私人網路中受保護網域的存取，將集區專用於保持特定資料的新鮮度和維護安全性。集區透過路由規則對應到網域，使您能夠限制對私人網路中受保護網域的存取，將集區專用於保持特定資料的新鮮度和維護安全性。

Tableau Cloud 會隨機將工作分配給集區中的可用用戶端。如果用戶端在操作過程中連線中斷，進行中的工作就會失敗。不過，即時查詢會立即在集區中的另一個用戶端上重試，無需手動介入。

雖然集區中執行資料新鮮度工作的用戶端是隨機選擇的，但如果由於任何原因，用戶端無法再執行此工作，該工作將自動重新路由到集區中另一個可用的用戶端以進行處理。您或您的使用者不需要額外的介入即可支援或管理用戶端的集區。

集區最佳化用於保持連線到一或多個私人網路資料的資料來源或虛擬連線是最新的。集區支援不擴展到使用 Bridge（舊版）排程的資料來源。

通常，集區會最佳化以適用於以下情況︰

- **Bridge 被用作關鍵服務。**您的組織要求即時查詢和已排程重新整理支援必須可用（即使在用戶端變得不可用的情況下也是如此）。
- **用戶端滿負荷執行。**您的現有網站流量超出用戶端的當前容量。
- **Tableau Cloud 管理的基於檔案資料來源的排程。**從 Bridge 用戶端版本 2021.4.1 開始，Bridge 集區為檔案型資料來源啟用 Bridge 重新整理排程。
- **在多個私人網路上保持資料最新。**
- **虛擬連線。**（需要 資料管理）需要 Bridge 來重新整理連線到私人網路資料的虛擬連線中的資料。有關虛擬連線的詳細資訊，請參閱[關於虛擬連線和資料原則](https://help.tableau.com/current/online/zh-tw/dm_vconn_overview.htm)。

### 在設定集區之前

在為站台設定用戶端集區之前，請檢閱以下內容：

- 必須安裝並執行用戶端。有關軟體和硬體的更多資訊，請參閱「[規劃您的 Bridge 部署](https://help.tableau.com/current/online/zh-tw/to_bridge_scale.htm#system)。
- 設定用戶端並執行服務。有關詳情，請參閱[應用程式模式與服務模式](https://help.tableau.com/current/online/zh-tw/to_bridge_client.htm#mode)。
- 在用戶端經過身份驗證的使用者是 Tableau Cloud 網站管理員。有關部署 Bridge 的詳情，請參閱「[規劃您的 Bridge 部署](https://help.tableau.com/current/online/zh-tw/to_bridge_scale.htm)。
- 要保持虛擬連線最新，請確保集區中的所有用戶端都執行 Bridge 2021.4（或更高版本）。
- 要負載平衡以檔案為基礎的資料來源，請確保：
    - 集區中的所有用戶端都執行 Bridge 2021.4（或更高版本）。
    - 檔案資料的引用必須使用包含伺服器名稱或主機名稱的完整 UNC 路徑。有關詳情，請參閱[關於 Bridge 用戶端](https://help.tableau.com/current/online/zh-tw/to_bridge_client.htm)。
    - 基於檔案的資料啦元僅為擷取。

#### 有關使用者角色的註釋

只有網站管理員或具有網站管理員或網站管理員 Creator 角色的使用者才能設定並維護集區用戶端。無論對用戶端進行身份驗證的使用者類型如何，只有網站管理員才能新增集區、將用戶端新增至集區中、在集區刪除用戶端，並監視集區中的用戶端。

#### 關於重新整理作業的附註

「作業」頁面可以顯示使用 Bridge 重新整理排程的已完成、正在進行、擱置中、已取消和暫停的 所有 Bridge 重新整理作業。這包括重新整理基於檔案和非基於檔案的資料來源。有關詳情，請參閱[關於 Bridge 重新整理作業](https://help.tableau.com/current/online/zh-tw/server_backgrounder_job_management.htm#bridge)。有關監控 Bridge 活動的各種方法的更多資訊，請參閱[監視資料重新整理工作](https://help.tableau.com/current/online/zh-tw/to_bridge_manage.htm#monitor)。

### 步驟 1︰確保用戶端可以連線至網站

為了能夠將 Bridge 用於您的網站，您必須允許用戶端對網站進行驗證。

1. 使用網站管理員認證登入 Tableau Cloud，並前往設定頁面。
2. 按一下**「驗證」**索引標籤，並驗證是否已選取「已連線的用戶端」標題下的**「讓用戶端自動連線到此 Tableau Cloud 站台」**核取方塊。有關此核取方塊的詳情，請參閱[從連線的用戶端中存取網站](https://help.tableau.com/current/online/zh-tw/to_connected_clients.htm)。
    
    **附註：**如果啟用，則必須啟用連線的用戶端選項以支援使用 Tableau 身份驗證的多重身份驗證。若已停用站台的連線用戶端，Bridge 僅能支援 Tableau 使用者名稱和密碼驗證。

### 步驟 2：設定集區

集區（必須有 Bridge 2021.4 或更新版本）有助於路由即時查詢並將重新整理作業擷取到適當的私人網路。使用集區存取分佈在多個私人網路中的資料，為基於檔案的資料來源啟用資料擷取重新整理 ，並支援虛擬連線的資料新鮮度任務。

1. 在 Bridge 索引標籤上的「集區」下，按一下「新增集區」按鈕。
2. 在對話方塊中，在集區文字方塊中輸入新集區名稱，然後按一下儲存。

在至少設定了一個集區後，作為發佈過程的一部分，Tableau Cloud 會自動將某些資料來源或虛擬連線與 Bridge 和用戶端集區相關聯。

### 步驟 3：為集區設定路由規則

路由規則會告訴 Tableau Cloud，哪個集區應為私人網路網域（或 IP 位址），以及可選的一或多個專案，提供即時查詢與擷取重新整理服務。在 Tableau Cloud 的站台「**設定 > 路由規則**」中管理這些規則。有關詳細設定步驟，請參閱[管理路由規則](https://help.tableau.com/current/online/zh-tw/routing_rules.htm)。

貴組織中集區和路由規則的合計總數不得超過 100。

#### 路由依據

路由決策嚴格根據主機名稱或 IP 位址做出，而在使用路由規則時，則是根據包含資料來源或虛擬連線的專案。不會評估連線字串和個別連線參數，也不會將其用於路由。

#### 規則類型

- **允許**：將相符的私人網路流量對應到指定的具名集區。
- **封鎖**：在整個站台中封鎖與指定網域的 Bridge 連線。封鎖規則不會指派給任何集區，且適用於全站台（您無法僅針對特定專案封鎖網域）。

#### 跨集區共用網域

若未設定專案範圍，網域僅能對應到一個集區。透過路由規則，只要每個規則將網域與一組唯一的專案配對，多個集區就可以共用同一個網域。

範例：將相同網域路由到不同集區

如果是多個專案需要使用專用用戶端資源存取相同的底層主機：

- 規則 1：Host `database.myco.lan` + Project A → routes to Pool A
- 規則 2：Host `database.myco.lan` + Project B → routes to Pool B

每項規則會將主機網域與不同的專案配對。因此，兩個集區可以共用網域而不會發生衝突。

#### 管理網域和 IP 規格

設定路由規則時，請指定資料來源連線或虛擬連線中使用的伺服器名稱或 IP 位址：

- **確切的網域名稱**：可以是 FQDN 或 PQDN（例如 mssql.myco.lan、fitness-challenge）。不允許使用連接埠編號。
- **萬用字元**：使用後方緊接句點的開頭萬用字元來涵蓋子網域（例如 \*.myco.lan）。
- **準確的 IPv4 位址**：常值 IPv4 位址（例如 192.168.0.50）不支援 IPv6 位址。
- **子網路範圍**：使用 CIDR 標記法定義 IP 範圍（例如 10.0.0.0/16）。

附註：請勿在路由規則中使用 `*.tableau.com`。網域 `*.online.tableau.com` 用於出站連線的 Proxy 篩選。

#### 路由規則語法與準則

指定要路由或限制 Bridge 流量的網域和專案時，請使用以下規則：

- 集區與路由規則的總數不得超過 100。
- 每個網域和專案組合都必須是唯一的；無法儲存重複的組合。
- 指定集區中的所有 Bridge 用戶端都必須能夠存取指定的網域或 IP。
- 基於專案的路由會評估包含已發佈資料來源或虛擬連線的專案，而非使用它的工作簿或流程。Web 製作的內容僅根據網域進行對比。
- 建立允許規則前，確保至少存在一個命名的集區。預設集區仍可供使用以維持回溯相容性，但建議使用具名集區。
- 可選的開頭萬用字元 (\*) 包含所有子網域，且後面必須緊接句點 (`*.myco.com`)。
- 請勿包含連接埠號碼。確切的網域名稱可以是 FQDN 或 PQDN。
- 網域條目支援字母數字字元 (`A–Z, a–z, 0–9`) 與常用符號 (`- . * / @ # % & ( ) + = [ ] { } ; : " , < > ? | \`)。

**附註：**請勿在路由規則中使用 `*.tableau.com`。網域 `*.online.tableau.com` 用於出站連線的 Proxy 篩選。

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 338px;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">案例</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">描述</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">範例</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">完整的網域名稱</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">可以是 FQDN 或 PQDN。不允許使用連接埠編號。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>myco.com</code></p><p><code>

marketing.myco.com</code></p><p><code>oracle.myco.com</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">網域名稱範圍</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">使用可選的開頭萬用字元 (*) 來包含所有子網域。* 後面必須緊接著句點。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>*.myco.com</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">準確的 IPv4 位址</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">使用 IPv4 文字（不允許使用縮寫）。不允許 IPv6 位址。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><p><code>255.255.0.1</code></p><p><code>


192.168.0.0</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">IPv4 位址範圍</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">使用 CIDR 子網路遮罩標記法包括 IPv4 位址範圍。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>255.255.0.1/16</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">封鎖規則</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">全站台拒絕。無論集區為何，皆會封鎖整個站台中與相符主機的 Bridge 連線。不接受集區指派。</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="font-weight: normal;"><code>oracle.myco.com</code>（已封鎖）</td></tr></tbody></table>

#### 路由規則範例

**範例 1：資料庫資料**

假設要 Bridge 能夠：

- 對位於 `data.lan` 與 `sqlserver.myco.lan.` 中的資料執行資料新鮮度任務。
- 阻止位於 `oracle.myco.lan` 中的資料的資料新鮮度任務。

讓 Bridge 支援此情境，請在站台「**設定 > 路由規則**」中設定以下規則：

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">網域</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">規則類型</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">集區</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">專案</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">結果</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>*.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">允許</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">集區 A</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">全部</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">重新整理 <code>data.lan</code> 中的資料。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>sqlserver.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">允許</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: normal;">B 集區</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">全部</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">重新整理<code> sqlserver.myco.lan</code> 中的資料</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>*.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">封鎖</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">（無 - 全網站）</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">全部</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">在整個站台封鎖 <code>*.myco.lan</code>（包含<code> oracle.myco.lan</code>）的資料最新狀態任務，而 <code>sqlserver.myco.lan</code> 則透過其明確的「允許」規則保持解除封鎖。</td></tr></tbody></table>

**範例 2：檔案資料**

假設您有檔案資料 (`\\fileserv.myco.lan\Shared\employees.csv`)。要啟用對此檔案共用的 Bridge 存取，請使用下列其中一種網域模式建立指派給目標集區的允許規則：

- 選項 1： `*.lan`
- 選項 2：`*.myco.lan`
- 選項 3：`fileserv.myco.lan`

附註：主機電腦必須允許共用資料夾的網路存取，參照必須使用完整 UNC 路徑，且檔案型資料來源僅支援擷取重新整理。

### 步驟 4：將用戶端新增至集區

按照以下步驟指派尚未指派到集區的用戶端。

**附註：**要支援所有資料的資料新鮮度任務，請確保集區中的用戶端執行 Bridge 2021.4（或更高版本）。

1. 在**「未指派用戶端」**表格的 Bridge 索引標籤上，巡覽到要指派給集區的用戶端，然後按遺下「指派」 。
2. 在「集區」下拉功能表中，選取要與用戶端關聯的集區。
3. 對要指派至集區中的每個未指派用戶端重複步驟 2。

## 集區疑難排解

**Bridge 重新整理作業失敗，下面列出了其中一個錯誤。**

可以在「作業」頁面和「非擷取背景工作」管理檢視看到以下錯誤。

- "errorID=NO\_POOLED\_AGENTS\_ASSIGNED"
    
    此問題是預設集區特有的，可能由於以下兩種原因之一而發生： 
    
    - 如果資料來源的伺服器位址或 IP 位址不符合任何作用中的路由規則不相符。這會導致將重新整理作業路由至可能沒有指派用戶端的預設集區。請確保資料來源的網域和專案存在「允許」路由規則，且該規則指向使用中的集區。
    - 預設集區中沒有用戶端時。若要解決此問題，請至少向預設集區中新增一個 Bridge 2020.2（或更高版本）用戶端。有關詳情，請參閱[步驟 4：將用戶端新增至集區](#step4)。
- "errorID=NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL"
    
    已命名集區中沒有用戶端時，可能會出現此問題。若要解決此問題，請至少向已命名集區中新增一個 Bridge 2021.4（或更高版本）用戶端。有關詳情，請參閱[步驟 4：將用戶端新增至集區](#step4)。
- "errorID=NO\_AGENT\_IN\_POOL\_SUPPORTS\_REMOTE\_EXTRACT\_REFRESH"
    
    重新整理作業在集區中沒有至少一個 Bridge 2020.2 （或更新版本）用戶端的情況下試著執行就會發生此問題。若要解決此問題，請至少向集區中新增一個 Bridge 2020.2（或更新）用戶端。有關詳情，請參閱[步驟 3：為集區設定路由規則](#step3)。
- "errorID=NO\_POOLED\_AGENTS\_CONNECTED"
    
    當集區中沒有用戶端可以執行資料重新整理工作時可能會發生此問題。有關詳情，請參閱上方的[設定集區](#status)部分。
- 用戶端中的 “errorID=REMOTE\_EXTRACT\_REFRESH\_ALL\_AGENTS\_BUSY” 或 "errorMessage: Maximum concurrency reached"。
    
    如果在指定的時間執行的重新整理作業數超過用戶端集區的容量，則可能會出現這些問題。為了幫助解決此問題，您可以執行以下操作： 
    
    - 將其他用戶端新增至集區。有關詳情，請參閱[步驟 4：將用戶端新增至集區](#step4)。
    - 增加每個用戶端上的**連線集區**設定的大小。有關詳情，請參閱[變更 Bridge 用戶端設定](https://help.tableau.com/current/online/zh-tw/to_sync_change_computer_site.htm#poolcapacity)。
- **“errorID= AGENTS\_IN\_POOL\_REQUIRE\_UPGRADE”**
    
    從 Tableau 2021.4 開始，當集區中的用戶端需要升級到 Bridge 2021.4（或更高版本）以執行資料新鮮度任務時，可能會出現此問題。有關升級用戶端的詳情，請參閱[安裝 Bridge](https://help.tableau.com/current/online/zh-tw/to_bridge_install.htm#upgrade-bridge)。
- **重複的路由規則或不相符的專案錯誤**
    
    如果查詢路由失敗或發生錯誤：
    
    - **重複規則**：確認不存在結合完全相同網域和專案的重複規則。
    - **專案相符**：驗證資料來源或虛擬連線是否位於規則指定的專案中。如果將內容移動到另一個專案，請相應更新規則。
    
    有關更多疑難排解指南，請參閱[管理路由規則](https://help.tableau.com/current/online/zh-tw/routing_rules.htm)

**Bridge 用戶端正在登出**

如果在同一 Windows 服務帳戶下部署大量用戶端，則可能會發生這種情況。當一個 Windows 服務帳戶下執行的用戶端超過 10 個，帳戶安全措施可能會導致用戶端登出。有關詳情，請參閱[Windows 服務帳戶](https://help.tableau.com/current/online/zh-tw/to_bridge_scale.htm#windows)。

**其他潛在的集區問題**

嘗試診斷與集區相關的問題時，請考慮在 Bridge 用戶端電腦上查看用戶端的以下記錄檔：_tabbridgeclijob\_<process\_id>_、_jprotocolserver\_<process\_id_\>、_stdout\_jprotocolserver\_<process\_id>_。有關詳情，請參閱[變更 Bridge 用戶端設定](https://help.tableau.com/current/online/zh-tw/to_sync_change_computer_site.htm#log-config)。

**新增集區會導致出錯，發生內部系統錯誤**

在集區和路由規則的合計總數超過 100 上限時發生。
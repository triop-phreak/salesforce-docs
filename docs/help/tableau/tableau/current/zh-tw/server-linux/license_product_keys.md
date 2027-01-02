---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d619fa9c6ef9f5dbbdcfdd17526e224795aa25abd9f5680aa4f9b4d1de6f091b
title: 瞭解授權模式和產品金鑰
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/license_product_keys.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/license_product_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 234918ddecce095212073cd30a6a8f6f52fe67cf792073b7c6deecee02330ec4
description: Understand Tableau license models, editions, product keys, and subscriptions.
---
[跳至主要內容](#main-content)

# 瞭解授權模式和產品金鑰

本主題介紹不同的授權模式和產品金鑰，或者與其關聯的訂閱。在 Tableau Server 中如何呈現產品金鑰的實用視圖，可在 [tsm licenses list](https://help.tableau.com/current/server-linux/zh-tw/cli_licenses_tsm.htm#TSMLicenseList) 中找到。[Tableau 客戶入口網站](http://customer.tableausoftware.com/)也會顯示產品金鑰資訊，包括類型和席位計數。

使用 [tsm licenses list](https://help.tableau.com/current/server-linux/zh-tw/cli_licenses_tsm.htm#TSMLicenseList)(Tableau Server )，或在 Tableau 客戶入口網站 （Tableau Desktop和Tableau Prep Builder）中檢視產品金鑰時，請注意產品特定的首碼。

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>產品金鑰首碼</td><td>描述</td></tr><tr><td>TC</td><td>Tableau Creator 產品金鑰，可用於啟用或停用 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 和 <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>。</td></tr><tr><td>TD</td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 產品金鑰，僅可用於啟用或停用 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>。這是不再出售或提供的舊版產品金輪。</td></tr><tr><td>TS</td><td><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> 產品金鑰，可用於啟用或停用 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>。Tableau Server 產品金鑰能以角色為基礎、以核心為基礎或以功能為基礎。</td></tr></tbody></table>

## 短期授權模式

Tableau 的短期授權模式由允許使用 Tableau Server 指標定義。期限授權也稱為訂閱授權。Tableau 目前透過訂閱授權出售到 Tableau Server 的存取。在訂閱授權模式中，客戶每年支付訂閱費。如果訂閱到期，軟體將停止工作。

Tableau Server 訂閱授權 可以是基於角色或基於核心的訂閱。可以購買具有所有角色和功能的單一授權金鑰，此授權稱為可更新訂閱授權 (USL)。僅需在 Tableau Server 這激活一個金輪即可代表整個購買。

以前的訂閱授權（非 USL）為每個金鑰提供一個角色類型，授權被「堆疊」並一起激活，以獲得在 Tableau Server 上購買的設定。

- 可使用_以角色為基礎_的授權在叢集中的一台電腦或多台電腦中部署 Tableau Server。存取 Tableau Server 的每個使用者都必須獲得授權並獲指派一個角色。管理員可根據每個類型的可用授權來新增使用者。
- _以核心為基礎_的授權讓 Tableau Server 中的使用者帳戶數沒有任何限制。作為替代，授權會指定您可在其上執行 Tableau Server 的電腦內核的最大數量。只要所有電腦中的核心總數不超過授權允許的總數，您可以在單一電腦上或跨多台電腦以多節點叢集形式安裝 Tableau Server。
    
    並非所有透過 Tableau Server 一起安裝的處理序都會影響所使用核心總數的計算。處理序的子集視為「已授權處理序」。只會在執行已授權處理序的電腦上計算內核授權。如果電腦上安裝了一個或多個已授權處理序，則該電腦上的內核數將計算所使用的總內核數。有關已授權處理序的詳情，請參閱[授權的處理序](https://help.tableau.com/current/server-linux/zh-tw/processes.htm#LicensedProcess)。
- _可更新的訂閱授權_使您能夠集成授權，並使用單一產品金鑰更新您的 Tableau Server。您可以新增新功能、調整容量並將授權續訂套用到單一現有 Tableau Server 授權。您不再需要新增授權或替換現有授權。可更新訂閱授權 （USL）：
    
    - 透過減少為便於維護而必須管理的產品金鑰數量來簡化金鑰管理。
    - 最大限度地減少服務中斷，因為無需在續訂授權、調整容量或新增新功能後重新啟動 Tableau Server。

如果是可更新訂閱授權 (USL)，您在 Tableau 客戶入口網站中的產品金鑰不會變更，即使更新了新功能或變更了角色計數。使用非 USL 訂閱授權模式，每次續訂授權後，都會在客戶入口網站中獲得一個新金鑰。在檢視非 USL 訂閱產品密鑰時，前一個產品金輪過期後，TSM Web UI 中會出現新的產品金輪。如果是可更新訂閱授權 (USL)，您的產品金鑰在 UI 或 Tableau 客戶入口網站金鑰中不會變更。在 Tableau 客戶入口網站中，USL 授權在「授權詳細資訊」頁面上顯示選取的「是 USL 金鑰」核取方塊，或者在「授權」索引標籤上的「是 USL 金鑰」欄中顯示為**是** 。

在 [tsm licenses list](https://help.tableau.com/current/server-linux/zh-tw/cli_licenses_tsm.htm#TSMLicenseList) 傳回的輸出中，「類型」欄位描述使用者授權指標。在 Tableau 服務管理器 Web UI 中，將鼠標懸停在類型欄位（或列）上，驗證金鑰是否為可更新訂閱授權 (USL) 產品金鑰。

### 以角色為基礎的授權模式

Tableau 提供以角色為基礎的短期授權，這些授權可以各種價位授予一系列功能。提供四種類型之以角色為基礎的短期授權：Display、Viewer、Explorer 和 Creator。

- _顯示授權_允許使用者與廣泛的內部使用者共用並顯示 Tableau 內容，這些使用者透過共用顯示使用儀表板而無需交互。顯示授權沒有單一站台角色；使用 Display 授權時，管理員會為每個授權的 Display 位置建立專用登入帳戶，該帳戶與單一使用者的登入帳戶不同，並分配 Viewer 的最大站台角色。
- _檢視器授權_可讓使用者在 Tableau Server Tableau Server 中檢視工作簿並與其互動。Viewer 授權還讓使用者能夠存取 Tableau Mobile、為工作簿新增註解、匯出各種格式的視覺效果、下載工作簿摘要資料、為自己建立訂閱，以及接收資料驅動型警示。
- _Explorer 授權_類似以前 Tableau Server Tableau Server 版本中以使用者為基礎的授權，並包括隨 Viewer 授權一起提供的功能，以及其他功能。Explorer 授權允許使用 Web 瀏覽器存取工作簿製作功能，以及一整套協作功能。
- _Creator 授權_在使用 Tableau Server 時，允許各種功能，並同時授予使用 Tableau Desktop 和 Tableau Prep Builder。Creator 授權允許在使用 Tableau Server 時，使用 Explorer 授權下可用的所有功能，以及下列功能：
    - 依據新資料來源建立和發佈新工作簿。
    - 在「資料」窗格中編輯嵌入的資料來源。
    - 建立和發佈新資料連線。
    - 在 Tableau Desktop和Tableau Prep Builder 中使用 以登入為基礎的授權管理 激活。

**附註**：Tableau Server 管理員將一律使用可用的最高角色。如果已啟用 Creator 產品金鑰，Tableau Server 管理員將採用該角色。如果 Tableau Server 上可用的最高角色是 Explorer，則 Server 管理員將採用 Explorer 角色。如果在目前尚未啟用 Creator 的伺服器新增 Creator 授權，則使用 Explorer 授權的任何現有 Server 管理員帳戶將會自動轉換為使用 Creator 授權。  
  
TSM 管理員帳戶不需要授權。

如果是非 USL 授權，產品金鑰用於啟用授權，並將其新增至 Tableau Server。當使用非 USL 產品金鑰購買容量或功能更新時，Tableau Server 管理員可以激活這些額外的產品金鑰。如果是 USL 產品金鑰，激活一個包含所有角色和功能的產品金鑰。如果已更新 USL 授權證以更改功能、特性或角色計數，則不會出現其他產品金鑰或不需要激活其他產品金鑰。

如果是可更新訂閱授權（USL）產品金鑰，使用新的訂閱期限、功能或角色計數變更更新金鑰後，服務器 ATR 服務會自動獲取這些更新，並且無需激活其他金鑰。USL 授權和伺服器 ATR 激活不需要重新整理即可獲得這些變更。一切都將由伺服器 ATR 服務處理。如果是使用非伺服器 ATR 激活方法的 USL 產品金鑰，需要重新整理以獲取對 USL 產品金鑰的更新。如果是非 USL 產品金鑰，購買容量或功能更新時，Tableau 客戶入口網站會為您提供需要在 Tableau Server 中激活的其他產品金輪。

如果要使用非 USL 產品金輪，請從 Tableau 客戶入口網站中選取一個 Tableau Server Creator 產品金鑰，以確保可以建立 Tableau Server 管理員。然後可以啟用 Explorer 和 Viewer 產品金鑰，以新增其他授權。啟用產品金鑰後，管理員可以新增使用者，並為這些使用者指派站台角色，以便其自動使用可用授權。

在 [tsm licenses list](https://help.tableau.com/current/server-linux/zh-tw/cli_licenses_tsm.htm#TSMLicenseList) 傳回的輸出中，「CREATOR」、「EXPLORER」、「VIEWER」欄位會顯示每個角色授權類型的授權數。如果是非 USL 產品金鑰，每個角色都由其自己的產品金鑰管理。因此，如果您的組織已購買所有這三個角色的授權，您必須啟用三個產品金鑰。如果是 USL 產品金鑰，一個金鑰中會包含 TSM 中反映的所有角色和功能。

### 以核心為基礎的授權模式

在核心授權模式中，授權會定義伺服器可在其上執行的電腦核心總數，而不是可新增多少使用者。這表示伺服器可以幾乎可以無限量支援使用者（身為 Explorer 或 Viewer；這些類型的角色的舊版術語是「互動者」）。以核心為基礎的授權也允許[來賓使用者](https://help.tableau.com/current/server-linux/zh-tw/users_guest.htm)帳戶，但以角色為基礎的授權不允許。

不過，核心授權本身不包括伺服器上的 Creator 席位（新增使用者時，這些站台角色將顯示為灰色）。

新資料來源只能通過發佈於 Tableau Desktop 新增到伺服器 ，或由伺服器上具有 Creator 站台角色的使用者通過瀏覽器進行。因此，伺服器上必須有 (a) 具有 Creator 站台角色的使用者，或者 (b) 獲得授權的 Tableau Desktop 和具有 Explorer（可發佈）站台角色的使用者。對於路線(b)，在基於核心的伺服器組織中有兩種授權 Tableau Desktop 的方式 ：

- 至少一個以角色為基礎的 Creator 授權（其包含 Tableau Desktop 和 Tableau Prep Builder），或
- 至少一個使用舊版 Tableau Desktop 產品金鑰的已授權 Tableau Desktop。

請注意，如果 Creator 授權堆疊在具有基於核心授權的伺服器上，則該基於角色的 Creator 授權將由管理員使用。將 Creator 站台角色授予非管理員使用者的唯一方法是首先確保所有管理員都擁有 Creator 授權。只有這樣，才能使用額外的 Creator 授權將 Creator 站台角色指派給非管理員使用者。

在 [tsm licenses list](https://help.tableau.com/current/server-linux/zh-tw/cli_licenses_tsm.htm#TSMLicenseList) 傳回的輸出中，「類型」欄位將顯示已授權的核心數。此外，「來賓存取」欄位將顯示 `true`。

## 內嵌分析以用量為基礎的模型

Tableau 的內嵌分析為 Tableau Server 提供以用量為基礎的授權，可供要在面向外部解決方案中內嵌 Tableau Server 功能的客戶數，以便為其組織外地用戶端提供 Tableau 內容與見解。

**附註：**內嵌分析授權不能在與完全使用授權相同的環境中使用。要變更為內嵌分析授權，請首先停用現有的完全使用授權，然後啟動內嵌分析授權。

例如，假設組織執行一項服務，在該服務中分析消費者資料，並產生有關不同消費者人口統計的行為模式報告。在這種情況下， Tableau Server 動作支援名為「Demographics Analyzer」的特定專屬應用程式，並與匯出的 TXT 檔案和 SQL 資料庫連線。該組織在安全的入口網站中為其客戶提供視覺效果，客戶可以從中登入，以管理其帳戶並檢視結果。 終端使用者根據其用於存取該入口網站的帳戶唯一識別；這決定了以使用者為基礎的嵌入式分析服務器授權的數量。

「內嵌式分析」授權未顯示在 [tsm licenses list](https://help.tableau.com/current/server-linux/zh-tw/cli_licenses_tsm.htm#TSMLicenseList) 傳回的輸出。若要驗證授權，請聯絡[客戶成功](https://www.tableau.com/zh-tw/support/customer-success)。

## 永久授權模式（舊版）

以前，Tableau 販售 Tableau Server（具有永久授權）的存取權。雖然已無法再使用這些授權，某些客戶仍使用此授權安排。

過去在永久授權模式中，客戶支付每年續訂的維護訂閱費用。若維護到期，軟體可以繼續工作，但客戶將無法存取技術支援和軟體升級。現在無法再購買永久授權的年度維護服務。

永久授權是針對特定數量的使用者（稱為互動者）或特定數量的核心販售的：

- 互動者授權是一種具名使用者模型，客戶依席位購買許可，類似目前以角色為基礎的授權。然而，與以角色為基礎的授權不同，以角色為基礎的授權會針對不同的存取角色進行相應定價，在互動者授權中，授權不受角色約束。已授權的使用者可能是 Server 管理員、網站管理員、發行者、互動者或 Viewer。使用者角色僅由管理員設定，以管理對內容和伺服器組態的存取權。
    
    如果您在 2020.4 或更高版本上激活有效的 Server Interactor 金鑰，Interactor 計數將映射到 Explorer 角色。
    
    Interactor 永久核心授權不能使用以登入為基礎的授權證管理。您必須購買 Creator 期限授權，也稱為 Creator 訂閱授權，才能使用配備 以登入為基礎的授權管理 或者 Tableau Desktop 的 Tableau Prep Builder。
- 永久核心授權與訂閱核心授權具有相同的模型，其指定軟體可在其上執行的電腦核心數，並無限量支援使用者和來賓帳戶。

在 [tsm licenses list](https://help.tableau.com/current/server-linux/zh-tw/cli_licenses_tsm.htm#TSMLicenseList) 傳回的輸出中，「類型」欄位顯示 `Perpetual`。另請注意，也會顯示 MAINT EXP 日期。

## 授權版本

授權版本包括使用者有權使用的一套特性與功能。授權版本不能在部署中混合，即部署中的所有使用者都必須使用相同的授權版本。選擇授權版本時，請考慮整個部署需求。

### Tableau Cloud 授權版本

- #### Tableau 標準版授權
    
    Tableau 標準版是 Tableau Cloud 基礎版本。它讓每個授權使用者可以存取 Tableau Cloud ，進行管理、協作、資料準備和視覺效果分析。
- #### Tableau Enterprise 版本授權
    
    企業版旨在用於 Tableau Cloud 中複雜的商業環境 。它非常適合需要進階管理、安全性與資料管理功能，以便在更複雜的資料環境中擴展到更多使用者並滿足企業標準的組織。
    
    有關詳細資訊與 Tableau Enterprise 包含的功能清單，請參見 [關於 Tableau Enterprise](https://help.tableau.com/current/server-linux/zh-tw/to_tab_enterprise_features.htm)。
- #### Tableau Cloud+ 版本授權
    
    Tableau Cloud+ 版本僅適用於 Tableau Cloud。它專為全面採用 AI 驅動的自助服務分析而量身定制。它包含專為更大或更複雜的部署量身定制的高級功能，例如 Tableau Agent 的高級 AI 功能、50 個站台限制、版本預覽和 Tableau Cloud 的 Premier Success。
    
    有關詳情以 Tableau Cloud+ 版本中包含的功能清單，請參閱 Tableau Cloud 說明中的[關於 Tableau Cloud+](https://help.tableau.com/current/online/zh-tw/to_tab_plus_features.htm "連結至涵蓋 Tableau+ 功能的主題")。
- #### Tableau+ 搭售方案授權
    
    Tableau+ 搭售方案僅在 Tableau Cloud 上可用。它包括 Tableau Next 的代理程式分析以及 Tableau Cloud+ 版授權。
    
    有關詳情以及 Tableau+ Bundle 中包含的功能清單，請參閱 Tableau Cloud 說明中的[關於 Tableau+ Bundle](https://help.tableau.com/current/online/zh-tw/to_tab_plus_features.htm "連結至涵蓋 Tableau+ 功能的主題")。

### Tableau Server 授權版本

- #### Tableau 標準版授權
    
    Tableau 標準版是 Tableau Server 版本的基礎。它讓每個授權使用者可以存取 Tableau Server，進行管理、協作、資料準備和視覺效果分析。
- #### Tableau Enterprise 版本授權
    
    企業版旨在用於 Tableau Server 中複雜的商業環境 。它非常適合需要進階管理、安全性與資料管理功能，以便在更複雜的資料環境中擴展到更多使用者並滿足企業標準的組織。
    
    有關詳細資訊與 Tableau Enterprise 包含的功能清單，請參見 [關於 Tableau Enterprise](https://help.tableau.com/current/server-linux/zh-tw/to_tab_enterprise_features.htm)。
- #### Tableau Server+ 版本授權
    
    Server+ 版本專為希望充分發揮 Tableau Server 的全部功能以及靈活性和智慧性以進一步擴展的組織而設計。它非常適合需要擴展部署環境（1 個生產環境和最多 6 個額外的非生產環境用於測試）、使用預建容器加速設定、 與優質的成功支援，以推動採用並在整個組織中實現價值最大化。
    
    有關詳情以 Tableau Server+ 版本中包含的功能清單，請參閱[關於 Tableau Server+](https://help.tableau.com/current/server-linux/zh-tw/tab_server_plus_features.htm)。

## 私人連線授權

如果擁有 Tableau Cloud（包含 Tableau Enterprise 或 Tableau Cloud+ 版本）或 Tableau+ 搭售方案，則可以購買私人連線作為附加元件授權。每個私人連線都需要一個附加元件授權。

還需要購買資料使用情況區塊才能透過私人連線傳送和接收資料。私人連線資料使用量按 TB 計費。

每月使用情況摘要會按照[每月帳戶摘要常見問題集](https://help.salesforce.com/s/articleView?id=000390885&type=1)中的說明傳送。雲端管理員如果想要更頻繁、更細緻的統計資料，可以使用[活動記錄檔](https://help.tableau.com/current/server-linux/zh-tw/activity_log_overview.htm)來取得使用情況。Tableau Cloud Manager 中的私人連線清單中顯示的私人連線端點 ID 會對應到活動記錄檔事件中的 `endpointID`。

## 功能授權

**重要提示：**自 2024 年 9 月 16 日起，Advanced Management 和「資料管理」不再作為獨立的附加元件選項提供。Advanced Management 和「資料管理」功能僅在您先前已購買這些功能，或已購買以下特定授權版本後可用：Tableau Enterprise、Tableau Cloud+ 或 Tableau+ Bundle（適用於 Tableau Cloud），或 Tableau Enterprise 或 Tableau Server+（適用於 Tableau Server）。

功能授權的銷售方式與其他授權不同。具有獨立授權的功能必須獲得授權，以供部署中的每個使用者（或所有核心）使用。部署包含授權的生產 Tableau Server 安裝和授權的非生產 Tableau Server 安裝，這些安裝皆支援生產安裝。

這些功能會每年授權，且在授權內容中，這些功能對使用者的可用性為「全部或無：」

- 資料管理
- Advanced Management
- 登入型授權管理

**附註：**可更新訂閱授權在一個授權中包含功能和角色。您不再需要為不同的功能及其相關角色激活多個授權和產品金鑰。

### 資料管理

資料管理 授權包含單一 Tableau Server 部署的 Tableau Catalog 和 Tableau Prep Conductor，這可能基於角色或核心。有關詳情，請參閱[關於 資料管理](https://help.tableau.com/current/server-linux/zh-tw/dm_overview.htm)。

資料管理 可能需要資源核心，其指定用於執行 Prep Conductor 流程的運算能力。採用基於核心的授權的伺服器至少需要購買四個資源核心（包含在 Enterprise 版本中）。請參閱[授權 資料管理](https://help.tableau.com/current/server-linux/zh-tw/dm_license.htm)。

在 [tsm licenses list](https://help.tableau.com/current/server-linux/zh-tw/cli_licenses_tsm.htm#TSMLicenseList) 傳回的輸出中，資料管理 的單一產品金鑰是由「資料管理」欄位來表示，顯示為 `true`。

### Advanced Management

Tableau Server Advanced Management 以每個部署為基礎取得授權，這可能基於角色或核心。有關 Advanced Management 及所含功能的詳情，請參閱[关于 Tableau Server 中的 Tableau Advanced Management](https://help.tableau.com/current/server-linux/zh-tw/itm_intro.htm) 。

在 [tsm licenses list](https://help.tableau.com/current/server-linux/zh-tw/cli_licenses_tsm.htm#TSMLicenseList) 傳回的輸出中，Advanced Management 的單一產品金鑰是由「伺服器管理附加元件」欄位來表示，顯示為 `true`。

### 登入型授權管理

登入型授權管理 (LBLM) 簡化了 Tableau Desktop 和 Tableau Prep Builder 的授權。當具有 Creator 授權的使用者透過 Tableau Server 進行驗證時，會啟用這些產品，而不是使用產品金鑰。如果客戶使用 Tableau Desktop 或 Tableau Prep Builder，而未使用 Tableau Server，則無法使用 LBLM。

**附註**：自 Tableau Server 版本 2023.1 起，離線部署支援 LBLM。要部署已啟用 LBLM 的 Tableau Server，必須將 Tableau Server 設定為使用執行授權 (ATR) 服務。有關詳情，請參閱[離線啟用 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/activate_off.htm)。

有關詳情，請參閱[登入型授權管理](https://help.tableau.com/current/server-linux/zh-tw/license_lblm.htm)。

在 [tsm licenses list](https://help.tableau.com/current/server-linux/zh-tw/cli_licenses_tsm.htm#TSMLicenseList) 傳回的輸出中，登入型授權管理的單一產品金鑰是由「LBLM」欄位來表示，顯示為 `true`。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4fa34aa40fab514c9a4f2056116b12df00bfcb6986a9e0b0827abf11ff53253
title: 暸解授權模式
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/license_product_keys.md
canonical_url: https://help.tableau.com/current/online/zh-tw/license_product_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cac49a58cf46c278ca1579ba5bf22bca48c57d9967bd24895a7fd3f4722920ae
description: Understand Tableau license models, editions, product keys, and subscriptions.
---
[跳至主要內容](#main-content)

# 暸解授權模式

本主題介紹不同的授權模式和產品金鑰，或者與其關聯的訂閱。如何在 Tableau Cloud 中體現產品密鑰和訂閱的有益視覺效果，請參看[Tableau 客戶入口網站](http://customer.tableausoftware.com/)。

使用 Tableau 客戶入口網站（Tableau Desktop 及 Tableau Prep Builder）檢視產品金輪時，請注意產品的具體首碼。

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>產品金鑰首碼</td><td>描述</td></tr><tr><td>TC</td><td>Tableau Creator 產品金鑰，可用於啟用或停用 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 和 <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>。</td></tr><tr><td>TD</td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 產品金鑰，僅可用於啟用或停用 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>。這是不再出售或提供的舊版產品金輪。</td></tr></tbody></table>

## 短期授權模式

Tableau 的短期授權模式由允許使用 Tableau Cloud 指標定義。期限授權也稱為訂閱授權。Tableau 目前透過訂閱授權出售到 Tableau Cloud 的存取。在訂閱授權模式中，客戶每年支付訂閱費。如果訂閱到期，軟體將停止工作。

Tableau Cloud 訂閱授權 ，以角色為基礎、以核心為基礎或以容量為基礎。可以購買具有所有角色和功能的單一授權金鑰，此授權稱為可更新訂閱授權 (USL)。僅需在 Tableau Cloud 這激活一個金輪即可代表整個購買。

- 您可以憑藉_以角色為基礎的授權_根據每個角色類型在可用授權中新增使用者。
- _以用量為基礎的授權_讓 Tableau Server 中的使用者帳戶數沒有任何限制。相反，授權是按使用計算，更具體地說是分析印象。一個 _基於嵌入式分析以用量為基礎的授權_是一種以用量為基礎授權。
- 一個 _以容量為基礎的授權_為 Tableau Cloud 提供無限制的 Viewer 使用者，取代按使用者每個月的 Viewer 授權。無需按檢視者付費，購買容量單位即可限制環境最大並行使用量。至少需要一個 Creator 授權部署。Creator 與 Explorer 繼續按每個使用者每月獲得授權。

### 以角色為基礎的授權模式

Tableau 提供以角色為基礎的短期授權，這些授權可以各種價位授予一系列功能。提供四種類型之以角色為基礎的短期授權：Display、Viewer、Explorer 和 Creator。

- _顯示授權_允許使用者與廣泛的內部使用者共用並顯示 Tableau 內容，這些使用者透過共用顯示使用儀表板而無需交互。顯示授權沒有單一站台角色；使用 Display 授權時，管理員會為每個授權的 Display 位置建立專用登入帳戶，該帳戶與單一使用者的登入帳戶不同，並分配 Viewer 的最大站台角色。
- _檢視器授權_可讓使用者在 Tableau Cloud Tableau Server 中檢視工作簿並與其互動。Viewer 授權還讓使用者能夠存取 Tableau Mobile、為工作簿新增註解、匯出各種格式的視覺效果、下載工作簿摘要資料、為自己建立訂閱，以及接收資料驅動型警示。
- _Explorer 授權_類似以前 Tableau Cloud Tableau Server 版本中以使用者為基礎的授權，並包括隨 Viewer 授權一起提供的功能，以及其他功能。Explorer 授權允許使用 Web 瀏覽器存取工作簿製作功能，以及一整套協作功能。
- _Creator 授權_在使用 Tableau Cloud 時，允許各種功能，並同時授予使用 Tableau Desktop 和 Tableau Prep Builder。Creator 授權允許在使用 Tableau Cloud 時，使用 Explorer 授權下可用的所有功能，以及下列功能：
    - 依據新資料來源建立和發佈新工作簿。
    - 在「資料」窗格中編輯嵌入的資料來源。
    - 建立和發佈新資料連線。
    - 在 Tableau Desktop和Tableau Prep Builder 中使用 以登入為基礎的授權管理 激活。

### 以用量為基礎的授權模式

在以用量為基礎的授權 (UBL) 模型中，Usage Viewer 按分析顯示次數中測量的使用情況授權，而 Creator 與 Explorer 則按使用者定義。

Usage Viewer（必須為組織之外的 viewer）存取一個或多個面向外部的應用程式內（或相關）的一或多個內嵌分析，或者一個 Pulse 指標時會產生分析顯示次數。例如，檢視器執行以下動作時：

- 載入儀表板。
- 載入工作表。
- 透過 API 或 UI 下載或匯出可視化（儀表板或工作表），例如圖像、PDF、PowerPoint 或 Tableau 工作簿。
- 接收訂閱。
- 成功請求詳細 Pulse 見解。成功的詳細請求可能來自使用者與 Tableau 內的 Pulse 介面交互，也可能來自外部應用程式向 Pulse Insights API 發出請求的嵌入式場景。
- 取得 VizQL 資料服務請求的回應。

**附註：**Tableau Pulse 將在發佈時提供以用量為基礎的站台，並將於 2024 年 6 月開始測量分析顯示次數。

站台管理員將收到[每月概述電子郵件](https://help.salesforce.com/s/articleView?id=000390885&type=1)，在分析曝光消耗中進行更新，以便他們可以追縱其用量並管理預算。還可以隨時向客戶經理索取使用指標以監控使用情況。

### 以容量為基礎的授權模式

從 2026 年 7 月開始，以容量為基礎的授權模式為需要更廣泛地擴充和擴展其分析存取權限的客戶提供購買以容量為基礎的單位的選項。

在以容量為基礎的授權模式中，Viewer 使用者不會按使用者帳戶取得授權。相反，您可以購買基於容量的 Viewer 區塊，這些區塊定義您的部署需要支援多少並發使用量。使用此模型，可以新增到 Tableau Cloud 的 Viewer 使用者帳戶數沒有限制。

Creator 和 Explorer 將繼續按每個使用者、每個月獲得授權。每個部署至少需要一個 Creator 授權才能購買基於容量的 Viewer 區塊。部署可以使用基於容量或基於角色的 Viewer 授權，但不能同時使用兩者。

每個基於容量的 Viewer 區塊定義以下動作類型的限制。隨著我們基礎結構的發展，這些類型可能會發生變化。

**視覺效果動作：**

- 開啟並重新整理儀表板與檢視
- VizQL 資料服務 （VDS） API 呼叫
- 探索 Pulse 指標
- Pulse 見解 API 呼叫

**背景動作：** 

- 並行擷取重新整理
- 擷取 API 呼叫
- 發佈API呼叫
- 同時訂閱
- 已排程 Pulse 摘要

標準版、企業版、Cloud+ 與 Tableau+ 套裝版本提供基於容量的授權。容量在租用戶層級佈建，並且可以由 Tableau Cloud 管理員在 Tableau Cloud Manager (TCM) 中分配給個別站台。有關特定容量類型和限制的詳情，請參閱 [Tableau Cloud 容量](https://help.tableau.com/current/online/zh-tw/to_site_capacity.htm)。

## 內嵌分析

Tableau 的 Embedded Analytics 產品是 Tableau Cloud 的有限用途授權，可供希望將 Tableau Cloud 分析功能內嵌到外部對應解決方案的客戶，向其組織外部的客戶提供 Tableau 內容和見解。

**附註：**內嵌分析授權不能在與完全使用授權相同的環境中使用。要變更為內嵌分析授權，請首先停用現有的完全使用授權，然後啟動內嵌分析授權。

例如，假設組織執行一項服務，在該服務中分析消費者資料，並產生有關不同消費者人口統計的行為模式報告。在這種情況下， Tableau Cloud 動作支援名為「Demographics Analyzer」的特定專屬應用程式，並與匯出的 TXT 檔案和 SQL 資料庫連線。該組織在安全的入口網站中為其客戶提供視覺效果，客戶可以從中登入，以管理其帳戶並檢視結果。 終端使用者根據其用於存取該入口網站的帳戶唯一識別。

若要驗證授權，請聯絡[客戶成功](https://www.tableau.com/zh-tw/support/customer-success)。

## 授權版本

授權版本包括使用者有權使用的一套特性與功能。授權版本不能在部署中混合，即部署中的所有使用者都必須使用相同的授權版本。選擇授權版本時，請考慮整個部署需求。

### Tableau Cloud 授權版本

- #### Tableau 標準版授權
    
    Tableau 標準版是 Tableau Cloud 基礎版本。它讓每個授權使用者可以存取 Tableau Cloud ，進行管理、協作、資料準備和視覺效果分析。
- #### Tableau Enterprise 版本授權
    
    企業版旨在用於 Tableau Cloud 中複雜的商業環境 。它非常適合需要進階管理、安全性與資料管理功能，以便在更複雜的資料環境中擴展到更多使用者並滿足企業標準的組織。
    
    有關詳細資訊與 Tableau Enterprise 包含的功能清單，請參見 [關於 Tableau Enterprise](https://help.tableau.com/current/online/zh-tw/to_tab_enterprise_features.htm)。
- #### Tableau Cloud+ 版本授權
    
    Tableau Cloud+ 版本僅適用於 Tableau Cloud。它專為全面採用 AI 驅動的自助服務分析而量身定制。它包含專為更大或更複雜的部署量身定制的高級功能，例如 Tableau Agent 的高級 AI 功能、50 個站台限制、版本預覽和 Tableau Cloud 的 Premier Success。
    
    有關詳情以 Tableau Cloud+ 版本中包含的功能清單，請參閱[關於 Tableau Cloud+ 版本](https://help.tableau.com/current/online/zh-tw/to_tab_cloud_plus_features.htm)。
- #### Tableau+ 搭售方案授權
    
    Tableau+ 搭售方案僅在 Tableau Cloud 上可用。它包括 Tableau Next 的代理程式分析以及 Tableau Cloud+ 版授權。
    
    有關詳情以及 Tableau+ Bundle 中包含的功能清單，請參閱[關於 Tableau+ Bundle](https://help.tableau.com/current/online/zh-tw/to_tab_plus_features.htm)。

### Tableau Server 授權版本

- #### Tableau 標準版授權
    
    Tableau 標準版是 Tableau Server 版本的基礎。它讓每個授權使用者可以存取 Tableau Server，進行管理、協作、資料準備和視覺效果分析。
- #### Tableau Enterprise 版本授權
    
    企業版旨在用於 Tableau Server 中複雜的商業環境 。它非常適合需要進階管理、安全性與資料管理功能，以便在更複雜的資料環境中擴展到更多使用者並滿足企業標準的組織。
    
    有關詳細資訊與 Tableau Enterprise 包含的功能清單，請參見 [關於 Tableau Enterprise](https://help.tableau.com/current/online/zh-tw/to_tab_enterprise_features.htm)。
- #### Tableau Server+ 版本授權
    
    Server+ 版本專為希望充分發揮 Tableau Server 的全部功能以及靈活性和智慧性以進一步擴展的組織而設計。它非常適合需要擴展部署環境（1 個生產環境和最多 6 個額外的非生產環境用於測試）、使用預建容器加速設定、 與優質的成功支援，以推動採用並在整個組織中實現價值最大化。
    
    有關詳情以 Tableau Server+ 版本中包含的功能清單，請參閱 Tableau Server 說明中的[關於 Tableau Server+](https://help.tableau.com/current/online/zh-tw/tab_server_plus_features.htm "涵蓋 Tableau Server+ 功能主題的連結")。

## 私人連線授權

如果擁有 Tableau Cloud（包含 Tableau Enterprise 或 Tableau Cloud+ 版本）或 Tableau+ 搭售方案，則可以購買私人連線作為附加元件授權。每個私人連線都需要一個附加元件授權。

還需要購買資料使用情況區塊才能透過私人連線傳送和接收資料。私人連線資料使用量按 TB 計費。

每月使用情況摘要會按照[每月帳戶摘要常見問題集](https://help.salesforce.com/s/articleView?id=000390885&type=1)中的說明傳送。雲端管理員如果想要更頻繁、更細緻的統計資料，可以使用[活動記錄檔](https://help.tableau.com/current/online/zh-tw/activity_log_overview.htm)來取得使用情況。Tableau Cloud Manager 中的私人連線清單中顯示的私人連線端點 ID 會對應到活動記錄檔事件中的 `endpointID`。

## 功能授權

**重要提示：**自 2024 年 9 月 16 日起，Advanced Management 和「資料管理」不再作為獨立的附加元件選項提供。Advanced Management 和「資料管理」功能僅在您先前已購買這些功能，或已購買以下特定授權版本後可用：Tableau Enterprise、Tableau Cloud+ 或 Tableau+ Bundle（適用於 Tableau Cloud），或 Tableau Enterprise 或 Tableau Server+（適用於 Tableau Server）。

功能授權的銷售方式與其他授權不同。具有獨立授權的功能必須獲得授權，以供部署中的每個使用者使用。

這些功能會每年授權，且在授權內容中，這些功能對使用者的可用性為「全部或無：」

- 資料管理
- Advanced Management
- 登入型授權管理

**附註：**可更新訂閱授權在一個授權中包含功能和角色。您不再需要為不同的功能及其相關角色激活多個授權和產品金鑰。

### 資料管理

資料管理 授權包括 Tableau Catalog 和 Tableau Conductor。有關詳情，請參閱[關於 資料管理](https://help.tableau.com/current/online/zh-tw/dm_overview.htm)。

### Advanced Management

Tableau Cloud Advanced Management 是依部署的授權。有關 Advanced Management 及所含功能的詳情，請參閱[关于 Tableau Cloud 中的 Tableau Advanced Management](https://help.tableau.com/current/online/zh-tw/itm_intro.htm)。

### 登入型授權管理

登入型授權管理 (LBLM) 簡化了 Tableau Desktop 和 Tableau Prep Builder 的授權。終端使用者無需激活產品金輪，Cloud Creator 可以透過登入雲端站台（LBLM）激活和使用Tableau Desktop和Tableau Prep Builder。

有關詳情，請參閱[使用登入型授權管理啟用 Tableau](https://help.tableau.com/current/online/zh-tw/license_lblm.htm)。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eac11eca98987eb18b7e37aead3ab0a3fa2b1ca37e5d1dbed6be19754cdd342b
title: 授權 資料管理
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/dm_license.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/dm_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96af943c4bfe3d770d8502b072020d93e9c57f1ea08ef1ba49b6372e835d9950
description: Understand Data Management licensing, including Catalog, Prep Conductor, and virtual connections.
products:
  - Tableau Data Management
---
[跳至主要內容](#main-content)

# 授權 資料管理

**重要提示：**從 2024 年 9 月 16 日開始，進階管理將不再作為獨立的附加元件選項出售。資料管理功能僅在您先前已購買資料管理功能，或已購買以下特定授權版本後可用：Tableau Enterprise、Tableau Cloud+ 或 Tableau+ Bundle（適用於 Tableau Cloud），或 Tableau Enterprise 或 Tableau Server+（適用於 Tableau Server）。

資料管理 包含 Tableau Catalog、Tableau Prep Conductor、虛擬連線和資料原則。它包含在以下版本中。

- **Tableau Server：**Enterprise、Server+
- **Tableau Cloud：**Enterprise、Cloud+、Tableau+ Bundle

有關詳情，請聯絡您的客戶經理（或前往 Tableau [定價](https://www.tableau.com/zh-tw/pricing/teams-orgs)頁面）。

資料管理 只能在授權的 Tableau Server 部署中啟用。部署包含授權的產品 Tableau Server 安裝和授權的非產品 Tableau Server 安裝，這些安裝支援產品安裝。如需部署的詳細資訊，請參閱 [EULA 文件](http://www.tableau.com/legal/Documentation)。

## Tableau Prep Conductor

購買 Enterprise 或 Server+ 授權時，必須在 Tableau Server 上啟用 Prep Conductor。有關詳情，請參閱 [在 Tableau Server 上啟用和設定 Tableau Prep Conductor](https://help.tableau.com/current/server-linux/zh-tw/prep_conductor_config_server_overview.htm)。

- 資料管理 處於使用狀態並啟用後，您可以在 Tableau Server 或 Tableau Cloud 排程並監視流程。
- 移除或停用 資料管理 後，或 資料管理 已過期時，即會停用排程流程的功能。
- 如果您的 Tableau Server 或 Tableau Coud 授權仍處於使用狀態且有效，則可以使用 Tableau Server REST API 來下載流程。如需詳細資訊，請參閱 [流程方法](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm)。

## Tableau Catalog

購買 Enterprise 或 Server+ 授權後，必須在 Tableau Server 上啟用 Catalog。有關詳情，請參閱[啟用 Tableau Catalog](https://help.tableau.com/current/server-linux/zh-tw/dm_catalog_enable.htm)。

當 資料管理 處於作用中狀態並啟用時，則可以使用 Tableau Catalog 來探索資料、管理資料資產、執行影響分析，並對用於 Tableau 內容的資料進行歷程追蹤。

資料管理 已移除、停用或授權過期後時，資訊仍會保留在伺服器中。其後，Tableau Catalog 的特定資訊只能使用 Tableau 中繼資料 API 來存取；這些資訊不會再顯示於產品中。所有新的 Tableau Catalog 資訊（例如資料表描述、資料品質警告、欄描述）的寫入 API 都會停用。您仍然可以使用中繼資料 API 讀取資訊，但是無法在產品中明確管理資料表和資料庫的權限。有關詳情，請參閱[中繼資料 API](https://help.tableau.com/current/api/metadata_api/zh-tw/index.html)。

## 虛擬連線和資料原則

購買 Enterprise 或 Server+ 授權時，虛擬連線和資料原則會在 Tableau Server 上自動啟用。

- 資料管理 處於活動狀態並已啟用時，可以使用虛擬連線來建立可共用資源，從而為資料提供集中存取點。還可以建立資料原則，讓您能夠使用集中的資料列層級安全性為使用者篩選資料。
- 資料管理 已移除、停用或授權過期後，資訊仍會保留在伺服器上，但不可存取。。
- 重新啟用 資料管理 後，資訊將在伺服器上還原並可存取。

## 如何使用資料管理授權

Tableau Server 部署可以基於使用者或基於核心，具體取決於購買的授權。

### 基於使用者

基於使用者的授權指標允許您在叢集中的一台電腦上或多台電腦上部署 Tableau Server。存取 Tableau Server 的每個使用者都必須獲得授權。管理員新增使用者並為其授予授權。您新增到 Tableau Server 的第一個 Creator 或 Explorer 產品金鑰將啟用 Tableau Server，並且將被伺服器管理員使用。

資料管理 產品金鑰在部署層級啟用包含的功能，且已為所有獲得 Tableau Server 授權的使用者授權。

### 基於核心

基於內核的授權指標不會限制 Tableau Server 中的使用者帳戶數。作為替代，授權會指定您可在其上執行 Tableau Server 的電腦內核的最大數量。

**附註：**購買和使用基於核心的授權後，必須在您的 Tableau 部署中套用 資料管理 產品金鑰和資源核心產品金鑰。第一個金鑰允許流程透過 Tableau Prep Conductor 在 Tableau Server 上執行，第二個金鑰為 Tableau Prep Conductor 節點新增其他核心。所有產品金鑰均可透過[客戶入口網站](http://customer.tableau.com/)取得。

一般而言，所有電腦的核心總數不應超過 Tableau Server 授權允許的總數。在 Tableau Server 部署上啟用 資料管理 產品金鑰時，它會包含特定數量的 Tableau Prep Conductor 核心。在此情況下，所有電腦的核心總數不應超過 Tableau Server 授權和 資料管理 允許的總數。

在本主題中，我們將以透過 Tableau Server 授權的核心作為 Tableau Server 核心，以透過 資料管理 授權的核心做為 Tableau Prep Conductor 核心。

這裡是一些適用於如何在基於核心的指標中套用授權的概念：

- 一個節點只能由 Tableau Server 核心或 Tableau Prep Conductor 核心其中的一種進行授權。
- Tableau Prep Conductor 核心適用於專門執行 Tableau Prep Conductor 的任何節點，且該節點上的背景程式設定為僅執行流程背景工作。在此情況下，此節點的核心總數不可超過 資料管理 授權允許的核心數目。如果此節點除了 Tableau Prep Conductor、背景程式和資料引擎以外還啟用了其他授權處理序，則此節點會要求並使用 Tableau Server 核心授權。
- 如上所述，背景程式節點角色也會影節點使用的授權。例如，如果背景程式節點角色設為執行所有類型的工作（這是預設值），則此節點會透過 Tableau Server 核心獲得授權。如需有關節點角色的詳細資訊，請參閱 [Tableau Server 中的節點角色](https://help.tableau.com/current/server/zh-tw/server_node_roles.htm)。
    
    請參閱下列表格與決策流程瞭解如何授權節點：
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td><b>如果節點有...</b></td><td><b>針對...計算節點上的核心</b></td><td><b>使用...授權節點</b></td></tr><tr><td><p>啟用以下處理序之一：</p><ul><li>應用程式伺服器</li><li>背景程式（節點角色設定為執行所有工作）</li><li>檔案存放區</li><li>資料伺服器</li><li>VizQL Server</li></ul></td><td>Tableau Server 核心的總數。</td><td>Tableau Server 核心。</td></tr><tr><td><p>只啟用下列處理序：</p><ul><li>Tableau Prep Conductor</li><li>背景程式（節點角色設定為僅執行流程）</li><li>資料引擎</li></ul></td><td><p>通過 <span class="mc-variable Variables.DM_sku variable">資料管理</span> 購買的 Tableau Prep Core 總數。</p><p class="note"><b>附註：</b>如果沒有可用的 Tableau Prep Conductor 核心，但 Tableau Server 核心可用，則會使用 Tableau Server 核心。</p></td><td><p>包含在 <span class="mc-variable Variables.DM_sku variable">資料管理</span> 中的 Tableau Prep Core 數。</p><p class="note"><b>附註：</b>如果沒有可用的 Tableau Prep Conductor 核心，但 Tableau Server 核心可用，則會使用 Tableau Server 核心。</p></td></tr></tbody></table>

![正在授權決策流程](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_conductor_licensing_flow_chart.png)

有關已授權處理序的詳情，請參閱 [Tableau Server 處理序](https://help.tableau.com/current/server/zh-tw/processes.htm)。

若要瞭解有關 Tableau Server 授權的詳情，請參閱 [Tableau Server 授權概觀](https://help.tableau.com/current/server/zh-tw/license_server_overview.htm)。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 400b0abaf2f1e49413f196d4e28b92b118555a3dfc736ea0275de232bd600d59
title: 關於 Advanced Management
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/itm_intro.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 32aefb304d0e26e42a208ca24c8fd002f389d0de0cbb69425e5573bdeff9231c
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 关于 Tableau Server 中的 Tableau Advanced Management

**重要提示：**從 2024 年 9 月 16 日開始，進階管理將不再作為獨立的附加元件選項出售。Advanced Management 功能僅在您先前已購買 Advanced Management 功能，或已購買以下特定授權版本後可用：Tableau Enterprise、Tableau Cloud+ 或 Tableau+ Bundle（適用於 Tableau Cloud），或 Tableau Enterprise 或 Tableau Server+（適用於 Tableau Server）。

Tableau Advanced Management 是適用於 Tableau Server 的功能集合，可提供加強的安全性、管理性及延展性功能。如果擁有 Tableau Enterprise，則可以使用 Advanced Management 功能。

附註：Tableau Advanced Management 包含多個 Tableau Server 功能和兩個另行安裝的工具：Tableau Content Migration Tool 與 Tableau Resource Monitoring Tool。有關詳情，請參閱本主題後面的[功能表](#feature_table)。

## Advanced Management 授權要求

Advanced Management 是在每個部署的基礎上進行授權的Tableau Server，可能基於使用者或基於核心。部署包含授權的產品 Tableau Server 安裝和兩個授權的非產品 Tableau Server 安裝，這些安裝支援產品安裝。如需部署的詳細資訊，請參閱 [EULA 文件](https://mkt.tableau.com/files/Documentation.pdf?_ga=2.77356117.133433043.1563398594-1734029830.1510592172)。

- Advanced Management 只能在授權的 Tableau Server 部署中啟用。即必須首先是要以使用者為基礎或以核心為基礎的有效金鑰進行啟用您的 Tableau Server，然後才能套用 Advanced Management 產品金鑰。有關如何獲得 Advanced Management 功能並取得產品金鑰的詳情，請連絡帳戶管理員。
- 產品金鑰已在使用中且已啟用後，您就可以使用 Advanced Management 中所包含的所有功能。
- 移除或停用 Advanced Management 產品金鑰後，將無法再使用需要有效 Advanced Management 授權的功能。不會刪除任何相關資料。每項功能可能會因授權過期而發生不同的情況。有關個別功能的詳細資訊，請參閱下表中的連結。

下表列出所包含的功能以及需要有效 Advanced Management 的授權的功能：

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>功能</th><th>描述</th><th>功能使用要求</th><th>版本</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/zh-tw/rmt-intro.htm" class="xref">關於 Tableau Resource Monitoring Tool</a></td><td>提供 <span class="mc-variable Variables.ProductName variable">Tableau Server</span> 健康狀況的全面檢視。您可以透過 <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> 識別造成載入緩慢、擷取失敗的問題以及其他重要問題，協助您主動處理影響使用者體驗的問題。</td><td>您監視的 <span class="mc-variable Variables.ProductName variable">Tableau Server</span> 安裝必須具有 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 授權。</td><td><p>在 2019.3 及更高版本中可用。</p><p>Linux 支援已在版本 2020.4 中引入。</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/zh-tw/cmt-intro.htm" class="xref">關於 Tableau Content Migration Tool</a></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> 可讓您輕鬆地 在Tableau Server 專案、網站和部署之間複製或移轉內容。您可以在不同 Tableau Server 安裝上的專案之間（例如，在 Tableau Server 的開發執行個體與 Tableau Server 的生產執行個體之間），或單一 Tableau Server 安裝上的專案之間執行此動作。</td><td><ul><li>來源 Tableau Server（要從其移動內容的伺服器）和目的地 Tableau Server（要將內容移動到的伺服器）必須具有有效的 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 授權。</li><li>必須在支援.NET 4.6.1（Windows 7　或更新版本、Windows Server 2008R2　或更新版本）的　Microsoft Windows　版本上安裝 Content Migration Tool。</li></ul></td><td>在 2019.3 及更高版本中可用。</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/zh-tw/activity_log_overview.htm" class="xref">活動記錄檔</a></td><td>活動記錄檔會將記錄檔事件寫入本機硬碟上的 vizportal 記錄檔資料夾，以供進一步分析和稽核。</td><td><p>Tableau Server 必須具有有效的 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 授權。</p></td><td>在版本 2022.3 及更高版本中可用。</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/zh-tw/server_external_repo.htm" class="xref">Tableau Server 外部存放庫</a></td><td>允許在 Tableau Server 外部部署 Tableau Server 存放庫。Tableau Server 存放庫是用於存儲有關所有使用者交互、擷取重新整理等資料的 PostgreSQL 資料庫。</td><td>使用外部存放庫的 Tableau Server 必須具有 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 授權。</td><td><p>在 2019.3 及更高版本中可用。</p><p>- Tableau Server 版本 2019.3 及更高版本支援 AWS。</p><p>- Tableau Server 版本 2020.4 及更高版本支援 Azure。</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/zh-tw/server_node_roles.htm" class="xref">透過節點角色進行工作負載管理</a></td><td>使用節點角色，您可以設定在 Tableau Server 安裝上處理某些類型的工作負載的位置。節點角色功能可讓您將資源專用於特定工作量（例如，擷取重新整理、訂閱）並擴充資源規模。</td><td>Tableau Server 必須具有有效的 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 授權。</td><td>在 2019.3 及更高版本中可用。</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/zh-tw/security_kms.htm" class="xref">Tableau Server 金鑰管理系統</a></td><td>為您提供設定 Tableau Server 的其他功能，以將 AWS 用作 KMS 進行擷取加密。</td><td>Tableau Server 必須具有有效的 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 授權。</td><td><p>在 2019.3 及更高版本中可用。</p><p>- Tableau Server 版本 2019.3 及更高版本支援 AWS。</p><p>- Tableau Server 版本 2021.1 及更高版本支援 Azure。</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/zh-tw/server_external_filestore_storage.htm" class="xref">Tableau Server 外部檔案存放區</a></td><td>允許將網路連接儲存體 (NAS) 用作檔案存放區。這樣就無需在 Tableau Server 上於本機執行檔案存放區</td><td>Tableau Server 必須具有有效的 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 授權。</td><td>在 2020.1 及更高版本中可用。</td></tr><tr><td>Tableau 背景程式資源限制</td><td>Tableau Server 資源限制管理器會追蹤與設定的資源限制相關的背景程式資源使用情況，以確保正確套用資源限制。</td><td>Tableau Server 必須具有有效的 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 授權。</td><td>在版本 2022.1 及更高版本中可用。</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/zh-tw/server_tsig_overview.htm" class="xref">Tableau Server 獨立閘道</a></td><td>Tableau Server 獨立閘道允許您在單獨的電腦上安裝 Tableau Server 管理的反向 Proxy。在 DMZ 中安裝獨立閘道，為伺服器安裝和所有資料提供安全性。獨立閘道可用於多種設定，並可進行擴充，以滿足您的用戶端連線需求。</td><td>Tableau Server 必須具有有效的 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 授權。</td><td>在版本 2022.1 及更高版本中可用。</td></tr></tbody></table>

## 啟用 Advanced Management 產品金鑰

Advanced Management 授權會套用至 Tableau Server 安裝，可同時用於基於使用者和基於核心的安裝。

以下是如何在 Tableau Server 安裝上啟用 Advanced Management 的快速概觀。

使用 TSM Web 介面

1. 在瀏覽器中開啟 TSM：
    
    https://<tsm-computer-name>:8850
2. 按一下**「設定」**索引標籤上的**「授權」**。按一下**「啟用授權」**。
3. 輸入或貼上 Advanced Management 產品金鑰並按一下**「啟用」**。
4. 在**「註冊」**頁面上輸入註冊資訊並按一下**「註冊」**。
5. 請遵循提示並在註冊完成後重新啟動 Tableau Server。
    
    **附註：**如果是全新 Tableau Server 安裝，且您在套用 Tableau Server 產品金鑰之前套用了 Advanced Management 金鑰，就會看到錯誤。但您可以使用上述的相同步驟繼續安裝並套用 Tableau Server 產品金鑰。

使用 TSM CLI

1. 在 Tableau Server 叢集中的節點上以管理員身分開啟命令提示字元。
2. 使用 Advanced Management 產品金鑰執行下列命令來啟用授權：
    
    `tsm licenses activate -k <server-management-add-on-product key>`
    
    **附註：**如果是全新 Tableau Server 安裝，請執行命令兩次，第一次使用 Tableau Server 產品金鑰，第二次使用 Advanced Management 產品金鑰。
3. 套用變更，然後重新啟動伺服器：
    
    `tsm pending-changes apply`

### 誰可以執行此動作

只有伺服器管理員可以啟用 Advanced Management 授權金鑰。

## 此區段的其他文章
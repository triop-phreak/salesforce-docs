---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad688ab1473b11a6f836b6287ad39fdf8e289e7c3cb1ed4110281a45c5c50aed
title: 導覽 Tableau Web 環境的管理區域
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/navigate_admin_settings.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/navigate_admin_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 188ae8ce01da33af1394328af891afd93baa217e4cf32e10423d1fd377c61d52
description: Navigate the admin areas of the Tableau web environment based on your role.
---
[跳至主要內容](#main-content)

# 導覽 Tableau Web 環境的管理區域

作為 Tableau Server 或 Tableau Cloud 的管理員，您可以存取其他使用者無法使用的管理設定以設定網站、使用者、專案以及執行其他內容相關工作。

本文中的設定適用於 Tableau Web 環境。具有適當認證的 Tableau Server 管理員也可以使用 TSM Web 環境來變更伺服器設定，例如處理器、快取、驗證、分散式部署以及相關設定。有關資訊，請參閱[登入到 Tableau 服務管理員 Web UI](https://help.tableau.com/current/server-linux/zh-tw/sign_in_tsm.htm)。

如果要尋找管理已發佈內容的設定，請參閱 Tableau 使用者說明中的[在 Web 上巡覽 Tableau](https://help.tableau.com/current/pro/desktop/zh-tw/navigating.htm) 和[管理 Web 內容](https://help.tableau.com/current/pro/desktop/zh-tw/qs_content_page.htm)。

## 根據網站角色和網站數量存取

當您登入 Tableau Server 或 Tableau Cloud 時，顯示的功能表取決於下列條件：

- 您是否是網站或伺服器管理員。
    
    網站管理員存取適用於 Tableau Cloud 和 Tableau Server。伺服器管理員存取僅適用於 Tableau Server 存取。
- 無論您只能存取一個網站或多個網站。

### 伺服器管理員

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>在<strong>單網站</strong>伺服器上，不會顯示網站選取器，並且所有其他功能表也相同。</p></td><td><p><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/gs_ms_serveradmin_default.png" alt=""></p></td></tr><tr><td><p>在<strong>多網站</strong>環境中，左側的功能表可讓您修改特定網站或所有網站，並進行使用者、群組、排程、工作和伺服器設定。</p><p>若要存取會影響所有網站的伺服器管理員設定，請按一下目前網站名稱旁邊的箭頭，然後選取 <span class="uicontrol">[管理所有網站]</span>，以開啟網站功能表。</p><p><span class="uicontrol">[內容]</span> 和 <span class="uicontrol">[群組]</span> 索引標籤將消失，且網站功能表文字將變更為 <span class="uicontrol">[所有網站]</span>，讓您知道自己正在管理伺服器範圍的設定，以及反映伺服器範圍檢視的 <span class="uicontrol">[伺服器狀態]</span> 等選項。</p><p>若要返回到網站管理功能表，請選取<span class="uicontrol"> [所有網站] </span>，並選取要管理的網站。</p></td><td><p><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/gs_ms_serveradmin_site.png" alt="無站台選取器的單一站台伺服器功能表。"> <img src="https://help.tableau.com/current/server-linux/zh-tw/Img/gs_ms_srvadmin_manage.png" alt="站台功能表，顯示管理所有站台的選定選項。"> <img alt="" src="https://help.tableau.com/current/server-linux/zh-tw/Img/gs_ms_serveradmin_allsites.png"></p></td></tr></tbody></table>

### 網站管理員

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>如果您是 Tableau Cloud 或 Tableau Server 的網站管理員並且您具有多個網站的存取權限，則將顯示可以選取要管理的網站以及管理該網站的內容、使用者、群組、排程和工作以及監視其狀態的功能表。</p><p>該網站選取器顯示當前網站的名稱。若要轉到另一個網站，請選取網站功能表，然後選取網站名稱。</p><p>如果您只具有一個網站的存取權限，則不會顯示網站選取器，但是所有其他功能表都相同。</p></td><td><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/gs_ms_siteadmin_contentpage.png" alt="多站台功能表，其中包含可存取站台的站台選取器。"></td></tr></tbody></table>

## 伺服器管理員任務

伺服器管理員（僅適用於 Tableau Server Enterprise）可以執行下列動作：

- 監視伺服器狀態和活動。
- 組建記錄檔案。
- 新增網站和編輯網站設定。只有伺服器管理員才能向伺服器中新增網站。
- 向伺服器中新增使用者，以及為網站指派使用者。
- 新增和管理網站群組。
- 新增使用者或從中移除使用者 [身份集區](https://help.tableau.com/current/server-linux/zh-tw/identity_pools.htm)。

若只要管理特定網站的設定，您必須先巡覽至該網站。在每個網站中，您可以執行以下操作：

- 管理內容：建立專案、從一個專案移動內容至另一個專案、指派權限、變更內容資源的擁有權等。
- 管理擷取重新整理和訂閱排程。
- 監視網站活動，以及記錄工作簿效能指標。
- 管理使用者發佈的內容的存儲空間限制。
- 允許 Web 製作。
- 啟用修訂歷程記錄。
- 允許網站管理員新增和移除使用者。
- 為每種授權類型（Creator、Explorer、Viewer）設定站點可使用的授權數目上限。
- 允許使用者訂閱工作簿和檢視，並允許內容所有人為其他人訂閱工作簿和檢視。
- 為我的最愛啟用離線快照（僅限 iOS）。

## 網站管理員任務

Tableau Cloud 或 Tableau Server 上的網站管理員可以執行下列工作：

- 管理內容：建立專案、從一個專案移動內容至另一個專案、指派權限、變更內容資源的擁有權等。
- 檢視、管理以及手動執行擷取重新整理和訂閱排程。
- 新增和管理網站使用者（如果伺服器管理員允許；請參閱[站點設定參考](https://help.tableau.com/current/server-linux/zh-tw/sites_add.htm)）。
- 新增和管理網站群組。
- 監視網站活動。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1507b1f76a4a5b838fbd81cbb07c92662555712b01ef6e1a6383a60df5129ae8
title: 設定使用者的網站角色
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/users_site_roles.md
canonical_url: https://help.tableau.com/current/online/zh-tw/users_site_roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac55181688d68b5fbb6a9e4bd8541b4cc44966a429205c4319c7a6446563ee23
description: Set users' site roles to determine their level of access on a site.
---
[跳至主要內容](#main-content)

# 設定使用者的網站角色

將使用者新增到 Tableau Cloud 上的網站時，無論其授權類型如何，都必須對其套用_網站角色_。站台角色表示使用者可以在站台上擁有的最大存取層級。除了內容權限網站角色還決定可以發佈、互動或檢視已發佈內容的人員或可以管理網站使用者以及管理網站本身的人員。

## 使用者授權、網站角色和內容權限如何協同工作

使用者授權類型、網站角色和內容權限的交集決定使用者在 Tableau 網站上的存取權限層級。

1. 授權類型與使用者關聯。要指派給使用者的站台角色決定其將需要的授權類型。
    
    若使用者為多個 Tableau Cloud 網站的成員，則他們必須具有針對其所屬每個網站的授權。
2. 網站角色也將在使用者層級設定。若使用者為多個 Tableau Cloud 網站的成員，則他們將具有獨立的網站角色。例如，同一使用者可在一個網站上具有網站管理員「Creator」網站角色，並在另一個網站上具有「Viewer（檢視者）」網站角色。
    
    網站角色會定義使用者可擁有的最大能力。
3. 網站角色的最大功能是否可供使用者使用取決於內容資源（專案、資料來源、工作簿）上設定的權限。

例如，假設使用者在網站上具有以下存取權限：

- \[Creator\] 授權
- \[Explorer\] 網站角色
- 專案的儲存權限能力

在這種情況下，該授權允許在 Web 編輯環境或 Tableau Desktop 中連線並建立新資料來源，且權限規則允許它們儲存在專案中。但是，他們的站台角色會阻止他們執行儲存，因此他們的有效權限不包括儲存功能。因此，使用者無法將內容發佈至站台。

即便使用者擁有建立者授權及建立者站台角色，如果在至少一個專案中沒有儲存能力，仍無法將任何內容發佈至站台。

有關詳情，請參閱[權限](https://help.tableau.com/current/online/zh-tw/permissions.htm)。

## 變更使用者網站角色

1. 以網站管理員身分登入到網站，然後前往「使用者」區域。
2. 選取使用者，然後選取「動作」\>「網站角色」。
    
    ![站台使用者資料表，其中開啟下拉式功能表，顯示移除使用者的選項。](/tableau/current/zh-tw/online/zh-tw/Img/users_siterole_change.png)
3. 選取新網站角色，然後按一下「變更網站角色」。
    
    ![選取新的站台角色。](/tableau/current/zh-tw/online/zh-tw/Img/users_siterole_change_select_new.png)
    
    您可以將指標暫留在資訊圖示上以顯示一個矩陣，該矩陣顯示每個網站角色允許的一般功能的最大層級。有關詳細資訊，請繼續閱讀[允許每個網站角色所具有的一般能力](#site-role-capabilities-summary)。

## 允許每個網站角色所具有的一般能力

附註**：**此資訊側重於_網站_角色，並且更加泛化。有關每個_授權_角色的可用常見具體工作的清單，請參閱 Tableau 定價頁面上[「團隊和組織定價」](https://www.tableau.com/zh-tw/pricing/teams-orgs "在新瀏覽器視窗中開啟適用於以訂閱為基礎的授權的 Tableau 定價頁面")索引標籤上的對照表。

### Tableau 站台角色

<table class="simple-table" style="width: 100%;"><colgroup><col style="width:35%"><col style="width:65%"></colgroup><thead><tr><th style="background-color:#ccc;">網站角色名稱</th><th style="background-color:#ccc;">此網站角色允許的最大能力</th></tr></thead><tbody><tr><td colspan="2" style="background-color: #eaeaea;"><p><strong>不使用授權的租戶角色</strong></p></td></tr><tr><td colspan="2">- 具有此角色的使用者可存取 Tableau Cloud 管理員。</td></tr><tr><td>雲端管理員</td><td><p>僅適用於 Tableau Cloud 管理員；不可在 Tableau Cloud 站台中指派。</p><p>此角色是 Tableau Cloud 中的最高管理級別，支援在租戶級別在整個組織中建立站台、管理使用者以及分配授權。</p><p>雲端管理員不消耗授權，只能存取 Tableau Cloud 管理員。要取得站台存取權限，雲端管理員可以透過 Tableau Cloud 管理員為自己指派站台角色，從而取得對租用戶內任何站台的存取權限。有關 TCM 的更多資訊，請參見<a href="https://help.tableau.com/current/online/zh-tw/cloud_manager_intro.htm" class="xref">使用 Tableau Cloud Manager</a>。</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p><strong>使用 <span class="mc-variable Variables.sku-creator variable">Creator</span> 授權的網站角色</strong></p></th></tr><tr><td colspan="2"><p>— 具有這些網站角色的使用者可以存 取Tableau 用戶端，例如，Tableau Prep、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>、Tableau Bridge 和 Tableau Mobile。</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-siteadmin-author variable">站台管理員 Creator</span></p></td><td><p>這是 Tableau Cloud 站台的最高層級存取權限。</p><p>不受限制地存取上述內容（但在站台層級）。在瀏覽器、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 或 Tableau Prep 中連線到 Tableau 或外部資料；建立新資料來源並構建、發佈內容。</p><p>在 Tableau Server 上，伺服器管理員可以決定是否允許網站管理員管理使用者以及指派網站角色和網站成員資格。在預設情況下，在 Tableau Server 上以及始終在 Tableau Cloud 上，允許站台管理員使用這些功能。</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></td><td><p>這類似於以前的「發佈者」網站角色，但允許新功能。此網站角色為非管理員提供最高層級的<em>內容</em>存取權限。</p><p>在瀏覽器中連線到 Tableau 或外部資料、組建和發布流程、資料來源及工作簿、存取 Dashboard Starter，並在發布的檢視上使用互動功能。還可以從 Tableau Prep 或 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 中連線到資料、發布（上載/儲存）和下載流程、工作簿及資料來源。</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>使用 <span class="mc-variable Variables.sku-explorer variable">Explorer</span> 授權的網站角色</p></th></tr><tr><td colspan="2"><p>— 具有這些網站角色的使用者可以從瀏覽器或 Tableau Mobile 存取伺服器。</p></td></tr><tr><td><p>站台管理員 Explorer</p></td><td><p>與站台管理員 Creator 具有相同的站台和使用者組態存取權，但無法從 Web 編輯環境中連線到外部資料或虛擬連線。</p><p>可連線到 Tableau 已發佈資料來源來建立新工作簿，以及編輯和儲存現有工作簿。無法編輯和儲存現有流程。無法發佈 Tableau Prep 流程。</p></td></tr><tr><td><p>Explorer（可發佈）</p></td><td><p>可以使用現有的資料來源從 Web 發佈工作簿、瀏覽已發佈的檢視並與其互動，以及使用所有互動功能。</p><p>在 Web 編輯環境中，可以編輯和儲存現有工作簿。若被授與<span class="uicontrol">執行流程</span>權限，則可以執行 Tableau Prep 流程。無法在工作簿內嵌的資料連線儲存新的獨立資料來源，而且無法連線到外部資料或虛擬連線，或者建立新資料來源。無法編輯和儲存現有流程。無法發佈 Tableau Prep 流程。</p></td></tr><tr><td><p>Explorer</p></td><td><p>可瀏覽發佈的檢視並與之交互。可訂閱內容、建立資料驅動警示、連線到 Tableau 已發布資料來源以及在 Web 製作環境中開啟工作簿以進行臨時查詢，但無法儲存其工作。無法連線到虛擬連線。無法編輯和儲存現有流程。無法發佈或執行 Tableau Prep 流程。</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p><a name="viewer"></a>使用「Viewer（檢視者）」授權的網站角色</p></th></tr><tr><td><p>Viewer</p></td><td><p>可查看其他人建立的已發佈檢視並使用大多數交互功能。可訂閱檢視，並以影像形式下載或下載摘要資料。無法連線到資料、建立、編輯或發布內容，或設定資料警示。</p><p>有關特定功能的清單，請參閲 <a alt="Link opens the Tableau license pricing page in a new browser tab" href="https://www.tableau.com/zh-tw/pricing/teams-orgs" target="_blank" title="連結將在新瀏覽器標籤頁中開啟 Tableau 授權定價頁面">Tableau 定價頁面</a>上的表格中的<strong>「Viewer」</strong>欄。</p><p><strong>附註：</strong>儘管以前的版本中存在「Viewer（檢視者）」網站角色，但新的「Viewer（檢視者）」網站角色具有額外的能力。</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>其他網站角色</p></th></tr><tr><td><p>未授權</p></td><td><p>未授權使用者無法登入 Tableau Server 或 Tableau Cloud。在以下情況下，會為使用者指派「未授權」角色：</p><ul><li><p>您從 CSV 檔案匯入使用者，並將其授權層級設定為未授權。</p></li><li><p>在新增或匯入使用者時達到了可用授權的數量。</p></li><li><p>您刪除了擁有網站內容的使用者。使用者將仍然擁有該內容，但無法對其進行任何操作。</p></li></ul><p></p></td></tr></tbody></table>

## 誰能夠發佈內容

以下網站角色允許指定層級的發佈存取權限。

- 網站管理員 Creator 以及 Creator 允許完全的連線和發佈存取權限。
    
    這包括從 Tableau Desktop 與 Web 編輯環境中連線到資料以及發布新流程、新工作簿和新資料來源。這些網站角色還允許編輯和儲存現有已發佈工作簿，或者將更新發佈到現有資料來源。
- 「Explorer（可發佈）」和「網站管理員 Explorer」具有受限的發佈能力，如[允許每個網站角色所具有的一般能力](#site-role-capabilities-summary)中所述。
- 不允許發佈「Explorer」、「Viewer」、「唯讀」和「未授權」。
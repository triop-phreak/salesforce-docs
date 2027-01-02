---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c2cd07cec6a38f5e7f1b7058c28fdc20b72b9ad328106960f3cfc990b1fa10d
title: 設定使用者的網站角色
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/users_site_roles.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/users_site_roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 55a4ce6744d2268786145d5f46f2b3f00c6f9602e147e42c4d4441b4abfddc4f
description: Set users' site roles to determine their level of access on a site.
---
[跳至主要內容](#main-content)

# 設定使用者的網站角色

將使用者新增到 Tableau Server 上的網站時，無論其授權類型如何，都必須對其套用_網站角色_。站台角色表示使用者可以在站台上擁有的最大存取層級。除了內容權限網站角色還決定可以發佈、互動或檢視已發佈內容的人員或可以管理網站使用者以及管理網站本身的人員。

要在 Windows 上尋找 Tableau Server？請參閱[設定使用者的網站角色](https://help.tableau.com/current/server/zh-tw/users_site_roles.htm "在新瀏覽器索引標籤中開啟主題")。

## 使用者授權、網站角色和內容權限如何協同工作

使用者授權類型、網站角色和內容權限的交集決定使用者在 Tableau 網站上的存取權限層級。

**附註：**伺服器使用者索引標籤上標題頂部的授權層級計數可能與最大使用者角色篩選器下的計數不同，因為某些使用者在站台之間具有不同的角色。

1. 授權類型與使用者關聯。要指派給使用者的站台角色決定其將需要的授權類型。
    
    在 Tableau Server 的多網站環境中，使用者授權適用於使用者所屬的所有網站。
2. 網站角色也將在使用者層級設定。在多網站環境中，您在每個網站上指派網站角色。例如，同一使用者可在一個網站上具有網站管理員「Creator」網站角色，並在另一個網站上具有「Viewer（檢視者）」網站角色。
    
    網站角色會定義使用者可擁有的最大能力。
3. 網站角色的最大功能是否可供使用者使用取決於內容資源（專案、資料來源、工作簿）上設定的權限。

例如，假設使用者在網站上具有以下存取權限：

- Creator 授權（由於其在其他網站上存取權限）
- Explorer 網站角色（在此網站上）
- 專案的儲存權限能力（在此網站上）

在這種情況下，該授權允許在 Web 編輯環境或 Tableau Desktop 中連線並建立新資料來源，且權限規則允許它們儲存在專案中。但是，他們的站台角色會阻止他們執行儲存，因此他們的有效權限不包括儲存功能。因此，使用者無法將內容發佈至站台。

即便使用者擁有建立者授權及建立者站台角色，如果在至少一個專案中沒有儲存能力，仍無法將任何內容發佈至站台。

有關詳情，請參閱[權限](https://help.tableau.com/current/server-linux/zh-tw/permissions.htm)。

## 變更使用者網站角色

1. 以伺服器或站台管理員身分登入站台，並移至「使用者」區域。
    
    如果您是網站管理員，並且未看到「使用者」區域，請諮詢伺服器管理員，瞭解他們是否為網站管理員拒絕了使用者管理能力。
2. 選取使用者，然後選取「動作」\>「網站角色」。
    
    ![站台使用者資料表，其中開啟下拉式功能表，顯示移除使用者的選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/users_siterole_change.png)
3. 選取新網站角色，然後按一下「變更網站角色」。
    
    ![選取新的站台角色。](/tableau/current/zh-tw/server-linux/zh-tw/Img/users_siterole_change_select_new.png)
    
    您可以將指標暫留在資訊圖示上以顯示一個矩陣，該矩陣顯示每個網站角色允許的一般功能的最大層級。有關詳細資訊，請繼續閱讀[允許每個網站角色所具有的一般能力](#site-role-capabilities-summary)。

## 允許每個網站角色所具有的一般能力

下表列出了授權類型、每個授權類型允許的最高層級站台角色，並總結了每個站台角色允許的最大功能。

### 本文涵蓋的內容以及在何處尋找本文未涵蓋的內容

- 此資訊側重於_網站_角色，並且更加泛化。有關每個_授權_角色的可用常見具體工作的清單，請參閱 Tableau 定價頁面上[「團隊和組織定價」](https://www.tableau.com/zh-tw/pricing/teams-orgs "在新瀏覽器視窗中開啟適用於以訂閱為基礎的授權的 Tableau 定價頁面")索引標籤上的對照表。
- 若要瞭解有關以核心為基礎授權與以使用者為基礎授權的關聯性、授權如何轉讓或其他特定授權轉讓情節，請從下列主題開始：
    
    [從以內核為基礎的授權移轉成以角色為基礎的授權](https://help.tableau.com/current/server-linux/zh-tw/licensing_migrate_from_core.htm)
    
    [授權疑難排解](https://help.tableau.com/current/server-linux/zh-tw/unlicensed.htm)
    
    [以核心為基礎的授權模式](https://help.tableau.com/current/server-linux/zh-tw/license_product_keys.htm#Core-bas)（瞭解授權模型和產品金鑰）

### Tableau 站台角色

<table class="simple-table" style="width: 100%;"><colgroup><col style="width:20%"><col style="width:60%"></colgroup><thead><tr><th style="background-color:#ccc;">網站角色名稱</th><th style="background-color:#ccc;">此網站角色允許的最大能力</th></tr></thead><tbody><tr><th colspan="2" style="background-color:#eaeaea;"><p><strong>使用 <span class="mc-variable Variables.sku-creator variable">Creator</span> 授權的網站角色</strong></p></th></tr><tr><td colspan="2"><p>— 具有這些網站角色的使用者可以存 取Tableau 用戶端，例如，Tableau Prep、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>、Tableau Bridge 和 Tableau Mobile。</p></td></tr><tr><td><p>伺服器管理員</p></td><td><p>僅在 Tableau Server 上可用；不適用於 Tableau Cloud。</p><p>此網站角色始終佔用伺服器上已啟用的「Creator」和「Explorer」之間的最高授權。它允許對 Tableau Server 瀏覽器環境的組態設定、伺服器上的所有網站、使用者和群組，以及諸如流程、專案、資料來源（包括連線資訊）和工作簿等所有內容資產進行不受限制的存取。</p><p>從瀏覽器、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 或 Tableau Prep 中連線到 Tableau 已發佈資料來源或外部資料；建立和發佈新資料來源；製作和發佈工作簿。</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-siteadmin-author variable">站台管理員 Creator</span></p></td><td><p>這是 Tableau Cloud 的最高層級存取權限。</p><p>不受限制地存取上述內容（但在站台層級）。在瀏覽器、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 或 Tableau Prep 中連線到 Tableau 或外部資料；建立新資料來源並構建、發佈內容。</p><p>在 Tableau Server 上，伺服器管理員可以決定是否允許網站管理員管理使用者以及指派網站角色和網站成員資格。在預設情況下，在 Tableau Server 上以及始終在 Tableau Cloud 上，允許站台管理員使用這些功能。</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></td><td><p>這類似於以前的「發佈者」網站角色，但允許新功能。此網站角色為非管理員提供最高層級的<em>內容</em>存取權限。</p><p>在瀏覽器中連線到 Tableau 或外部資料、組建和發布流程、資料來源及工作簿、存取 Dashboard Starter，並在發布的檢視上使用互動功能。還可以從 Tableau Prep 或 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 中連線到資料、發布（上載/儲存）和下載流程、工作簿及資料來源。</p><p>可以為此站台角色授予管理員設定檔，該設定檔可授予特定的管理功能，但無法存取所有內容。</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>使用 <span class="mc-variable Variables.sku-explorer variable">Explorer</span> 授權的網站角色</p></th></tr><tr><td colspan="2"><p>— 具有這些網站角色的使用者可以從瀏覽器或 Tableau Mobile 存取伺服器。</p></td></tr><tr><td><p>伺服器管理員</p></td><td><p>僅適用於 Tableau Server；不適用於 Tableau Cloud。</p><p>如果 Explorer 是在建立新伺服器管理員使用者時在該伺服器中啟用的最高授權類型，該使用者站台角色是 Server Administrator。但是，使用者將不具備僅由 Creator 授權提供的完整連線和發佈功能。</p><p>有了 Explorer 授權，伺服器管理員可對 Tableau Server 瀏覽器環境的組態設定、伺服器上的所有網站、使用者和群組，以及諸如專案、流程、資料來源（包括連線資訊）和估做簿等所有內容資產進行不受限制的存取。</p><p>不過，伺服器管理員無法透過 Explorer 授權從瀏覽器連線到外部資料，以建立新的資料來源。他們可以從 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 製作或發布工作簿與資料來源。如果是發佈，它們具有與 Explorer（可以發佈）站台角色相同的功能。他們無法發佈 Tableau Prep 流程。</p></td></tr><tr><td><p>站台管理員 Explorer</p></td><td><p>與站台管理員 Creator 具有相同的站台和使用者組態存取權，但無法從 Web 編輯環境中連線到外部資料或虛擬連線。</p><p>可連線到 Tableau 已發佈資料來源來建立新工作簿，以及編輯和儲存現有工作簿。無法編輯和儲存現有流程。無法發佈 Tableau Prep 流程。</p></td></tr><tr><td><p>Explorer（可發佈）</p></td><td><p>可以使用現有的資料來源從 Web 發佈工作簿、瀏覽已發佈的檢視並與其互動，以及使用所有互動功能。</p><p>在 Web 編輯環境中，可以編輯和儲存現有工作簿。無法在工作簿內嵌的資料連線儲存新的獨立資料來源，而且無法連線到外部資料或虛擬連線，或者建立新資料來源。若被授與<span class="uicontrol">執行流程</span>權限，則可以執行流程。無法編輯和儲存現有流程。</p><p>可以為此站台角色授予管理員設定檔，該設定檔可授予特定的管理功能，但無法存取所有內容。</p></td></tr><tr><td><p>Explorer</p></td><td><p>可瀏覽發佈的檢視並與之交互。可訂閱內容、建立資料驅動警示、連線到 Tableau 已發布資料來源以及在 Web 製作環境中開啟工作簿以進行臨時查詢，但無法儲存其工作。無法連線到虛擬連線。即使被授與<span class="uicontrol">執行流程</span>權限，也無法發佈或執行 Tableau Prep 流程。無法編輯和儲存現有流程。</p><p>可以為此站台角色授予管理員設定檔，該設定檔可授予特定的管理功能，但無法存取所有內容。</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>使用「Viewer（檢視者）」授權的網站角色</p></th></tr><tr><td><p>Viewer</p></td><td><p>可查看其他人建立的已發佈檢視並使用大多數交互功能。可訂閱檢視，並以影像形式下載或下載摘要資料。無法連線到資料；建立、編輯或發佈內容；設定資料通知；或被指派管理員設定檔。</p><p>有關特定功能的清單，請參閲 <a alt="Link opens the Tableau license pricing page in a new browser tab" href="https://www.tableau.com/zh-tw/pricing/teams-orgs" target="_blank" title="連結將在新瀏覽器標籤頁中開啟 Tableau 授權定價頁面">Tableau 定價頁面</a>上的表格中的<strong>「Viewer」</strong>欄。</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>其他網站角色</p></th></tr><tr><td><p>未授權</p></td><td><p>未授權使用者無法登入 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> 或 <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>。在以下情況下，會為使用者指派「未授權」角色：</p><ul><li><p>您從 CSV 檔案匯入使用者，並將其授權層級設定為未授權。</p></li><li><p>在新增或匯入使用者時達到了可用授權的數量。</p></li><li><p>您刪除了擁有網站內容的使用者。使用者將仍然擁有該內容，但無法對其進行任何操作。</p></li><li><p>產品金鑰已到期。請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/license_refresh.htm" class="xref">重新整理產品金鑰和屬性的到期日期</a>。</p></li></ul><p></p></td></tr></tbody></table>

## 誰能夠發佈內容

以下網站角色允許指定層級的發佈存取權限。

- 伺服器管理員（僅限 Tableau Server）、站台管理員 Creator 以及 Creator 允許完全的連線和發佈存取權限。
    
    這包括從 Tableau Desktop 與 Web 編輯環境中連線到資料以及發布新流程、新工作簿和新資料來源。這些網站角色還允許編輯和儲存現有已發佈工作簿，或者將更新發佈到現有資料來源。
- 「Explorer（可發佈）」和「網站管理員 Explorer」具有受限的發佈能力，如[允許每個網站角色所具有的一般能力](#site-role-capabilities-summary)中所述。
- 不允許發佈「Explorer」、「Viewer」、「唯讀」和「未授權」。

## 網站角色和 Active Directory 匯入及同步

從 Active Directory 等外部目錄匯入使用者時，可以指定網站角色。如果使用者尚不是伺服器上任何網站的成員，則會使用已指派的角色將該使用者新增到網站。從外部目錄同步群組時，將透過「群組 - 詳細資訊」頁面上的「最低網站角色」設定來套用網站角色。

**附註**：在使用者和群組同步的情況下，使用 LDAP 識別身分存放區設定的 Tableau Server 與 Active Directory 等效。Tableau Server 中的 Active Directory 同步功能可以無縫地與正確設定的 LDAP 目錄解決方案配合使用。

如果使用者在 Tableau Server 網站中已存在，則在為使用者在網站中提供更多存取權限時，將套用匯入或同步過程中指派的網站角色。匯入或同步 AD 使用者和群組可提升使用者的網站角色，但不會降級使用者的網站角色。

如果使用者已具有發佈能力，則該能力將保留。

下表顯示了匯入時應用於網站角色的規則。

附註**：****「匯入網站角色」**列縮寫標題表示為匯入指定的網站角色。**「當前網站角色」**列標題表示當前使用者網站角色。表值表示生成的縮寫網站角色。

- 網站管理員：SA
- 網站管理員 Creator：SC
- 網站管理員 Explorer：SE
- Creator：C
- Explorer：E
- Explorer（可發佈）：EP
- Viewer：V
- 未授權：U

<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 30%;"><col style="width: 10%;"><col style="width: 5%;"><col style="width: 5%;"><col style="width: 5%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"></colgroup><thead><tr><th style="background-color: #ffffff;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">&nbsp;</th><th colspan="7" style="text-align: center;background-color: #808080;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">當前網站角色</th></tr></thead><thead><tr><th style="background-color: #808080;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">匯入網站角色</th><th style="background-color: #dcdcdc;"><p>SC</p></th><th style="background-color: #dcdcdc;"><p>C</p></th><th style="background-color: #dcdcdc;"><p>SE</p></th><th style="background-color: #dcdcdc;"><p>EP</p></th><th style="background-color: #dcdcdc;"><p>E</p></th><th style="background-color: #dcdcdc;"><p>V</p></th><th style="background-color: #dcdcdc;"><p>U</p></th></tr></thead><tbody><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>站台管理員 Creator</p><p>(SC)</p></td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>網站管理員 Explorer</p><p>(SE)</p></td><td>SC</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Creator</p><p>(C)</p></td><td>SC</td><td>C</td><td>SE</td><td>C</td><td>C</td><td>C</td><td>C</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Explorer（可發佈）</p><p>(EP)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>EP</td><td>EP</td><td>EP</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Explorer</p><p>(E)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>E</td><td>E</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Viewer</p><p>(V)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>V</td><td>V</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>未授權</p><p>(U)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>V</td><td>U</td></tr></tbody></table>
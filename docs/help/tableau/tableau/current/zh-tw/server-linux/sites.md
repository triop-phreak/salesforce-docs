---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c167e70ca0c814737f628687b8d58ef76628bb66f96b7b4f28113de82f67e369
title: 什麼是網站
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/sites.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/sites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f2e563256edd94486347c10dc44dc663d0ec35802a3ddf1f35cb4e1d5dcdb7bc
description: Understand what a site is and multi-tenancy in Tableau Server.
---
[跳至主要內容](#main-content)

# 什麼是網站

您可能習慣於使用「_site（網站_）」一詞來表示「連線的電腦集合」，或者用作 「website」的簡寫形式。用 Tableau 的話說，我們使用網站來表示使用者、群組以及與任何其他群組隔離的內容（工作簿、資料來源）及相同 Tableau Server 實例上的內容的集合。另一種說法就是，Tableau Server 允許伺服器管理員為多個使用者和內容集在伺服器上建立網站，從而支援多組使用者。

將逐個網站發佈、存取和管理所有伺服器內容。每個網站都有自己的 URL 和自己的使用者集（儘管每個伺服器使用者都可以新增到多個網站中）。每個網站的內容（專案、工作簿和資料來源） 與其他網站上的內容完全隔離。

如果您是 Tableau Server 部署上的伺服器管理員，您可以在[網站概觀](https://help.tableau.com/current/server/zh-tw/sites_intro.htm "在新瀏覽器索引標籤中開啟主題")的 \[**管理伺服器**\] 部分中詳細瞭解網站、何時使用網站（與專案）以及更多資訊。

**附註：**本文與在 Tableau Server 部署上設定網站相關。對於 Tableau Cloud，請參閱[網站管理員角色和任務](https://help.tableau.com/current/online/zh-tw/to_site_startup.htm "在新瀏覽器索引標籤中開啟 Tableau Cloud 說明。")。

## 網站管理員任務

\[伺服器管理員\] 網站角色為使用者提供對整個 Tableau Server 部署的無限制存取權限，而 \[網站管理員\] 網站角色則為使用者提供在網站層級的無限制或極小限制存取權限。 \[網站管理員 Creator\] 和 \[網站管理員 Explorer\] 的差異在於資料連線的層級和發佈存取權限。這兩個網站角色都允許管理網站本身以及管理網站使用者。有關詳情，請參閱[設定使用者的網站角色](https://help.tableau.com/current/server-linux/zh-tw/users_site_roles.htm)。

儘管伺服器管理員可同時在伺服器和網站層級工作，但我們對這兩個層級的任務進行了區分。網站管理員通常負責建立和維護框架，利用該框架，組織中的 Tableau 使用者可以發佈、共用、管理和連線到資料來源及工作簿。在此脈絡中，網站管理員任務包括以下任何一項（並且兩個網站角色都允許此存取權限層級）：

- 建立專案層次結構以組織網站的資料來源和工作簿。
    
    此任務可能包括將項目級管理委派給項目主管。
- 建立組，並指派允許使用者僅存取其所需內容的使用權限。
- 新增和移除使用者，指派其網站角色。
    
    這在網站上是預設允許的；但是，伺服器管理員可能會將此存取權限僅限制在伺服器層級。
- 管理網站的擷取和訂閱排程。
- 監視網站活動。

有關伺服器管理員和網站管理員的區別詳情，請參閱[管理員層級網站存取權限](https://help.tableau.com/current/server-linux/zh-tw/sites_intro.htm#admin-access-sites)中的 \[**管理伺服器**\] 部分。

## 您的網站設定步驟

下表顯示了用於設定網站的非嚴格步驟順序，以及您可從中獲取詳細資料的相關主題的連結。您可以按照對您有意義的任何順序完成步驟。

但是，在執行這些步驟來設定網站之前，建議花一些時間來閱讀此部分中的文章，瞭解網站驗證、網站角色、項目和使用權限。理想情況下，請記錄您的專案、組和總體使用權限策略的排程。然後設定一些項目並設定一組初步使用者，在新增其餘使用者之前測試排程並解決問題。在您的使用者使用該網站之後，您可以變更許多網站設定，但是請嘗試以儘量減少後期製作變更為意圖。

<table class="simple-table" style="width: 90%; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 33%;"><col style="width: 67%;"></colgroup><tbody><tr><td><p><strong>規劃</strong></p></td><td><p>對此表上面的建議進行補充，在<a href="https://help.tableau.com/current/server-linux/zh-tw/site_admin_planning.htm" class="xref">規劃網站</a>中大致瞭解網站元件是如何協同工作的。</p></td></tr><tr><td><strong>設定網站使用權限</strong></td><td><p>與伺服器管理員合作確定使用者如何登入到網站，並相應地設定網站。</p><p>舉例來說，如果伺服器設定為使用 SAML 進行單一登入，您可能還需要在網站層級設定 SAML 驗證。</p></td></tr><tr><td><strong>建立專案和使用權限結構</strong></td><td><p>專案可幫助您高效地組織內容、委派專案層級內容管理並管理使用權限。若要開始操作，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/projects.htm" class="xref">使用專案管理內容存取權限</a>。</p></td></tr><tr><td><strong>新增使用者</strong><p>&nbsp;</p></td><td><p>確定可登入到網站的使用者。請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/sites_addusers.htm" class="xref">向網站新增使用者</a>。</p></td></tr><tr><td><strong>使資料進入<span class="mc-variable Variables.ProductName variable">Tableau Server</span></strong></td><td><p>建立專案和使用權限結構之後，請將用於發佈和管理已審核資料來源的已批准使用者指派給網站上的相應項目。</p><p>在某些組織中，人們擔任多個 Tableau 角色。網站管理員通常也是資料專員。也就是說，他們建立、發佈和管理 Tableau 資料連線。如果您是這種情況，請確保您指派有 [網站管理員 Creator] 網站角色。</p><p>內容發佈到網站後，您可以維護連線資訊（認證、存取權杖）和重新整理排程。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/schedule_add.htm" class="xref">按計劃重新整理資料</a>。</p></td></tr><tr><td><strong>分析網站使用情況和效能</strong><p>&nbsp;</p></td><td><p>監視使用情況、性能和其他指標。請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/adminview.htm" class="xref">管理檢視 </a>。</p></td></tr></tbody></table>
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95fed608e13b5f9f5e236996a821755af4bc428aa04be9862897fff4285062b0
title: 網站概觀
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/sites_intro.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/sites_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12581065090d2be6c090e388b4f196b82dbb77ae0e63fa76b08d066479613653
description: Overview of sites, authentication, and licensing in Tableau Server.
---
[跳至主要內容](#main-content)

# 網站概觀

此部分中的主題介紹 Tableau Server 的網站概念以及有關使用多網站的各方面資訊。主題包括每個網站使用的驗證類型，以及有關使用授權和管理員層級網站存取權限的須知資訊。

## 什麼是網站

您可能習慣於使用「_site（網站_）」一詞來表示「連線的電腦集合」，或者用作 「website」的簡寫形式。用 Tableau 的話說，我們使用網站來表示使用者、群組以及與任何其他群組隔離的內容（工作簿、資料來源）及相同 Tableau Server 實例上的內容的集合。另一種說法就是，Tableau Server 允許伺服器管理員為多個使用者和內容集在伺服器上建立網站，從而支援多組使用者。

將逐個網站發佈、存取和管理所有伺服器內容。每個網站都有自己的 URL 和自己的使用者集（儘管每個伺服器使用者都可以新增到多個網站中）。每個網站的內容（專案、工作簿和資料來源） 與其他網站上的內容完全隔離。

有關如何在網站上設定使用者、如何為發佈者和其他內容使用者組建網站、如何為使用者授予共用和管理其內容的權限等操作的管理員建議，請參閱[管理個別網站](https://help.tableau.com/current/server-linux/zh-tw/manage_site.htm)部分。

有關使用者如何將其內容發佈到 Tableau Server 的資訊，請參閱 Tableau 使用者說明中的[發佈資料來源和工作簿](https://help.tableau.com/current/pro/online/windows/zh-tw/publish_overview.htm)。

## 驗證和登入認證

預設情況下，伺服器上的所有網站使用相同的識別身分存放區類型。在安裝 Tableau Server 時，需要設定這些設定。有關資訊，請參閱[設定初始節點設定](https://help.tableau.com/current/server-linux/zh-tw/config_general.htm)。

在同一 Tableau Server 上具有多個網站存取權限的使用者對每個網站使用相同的認證。舉例來說，如果 Jane Smith 在網站 A 的使用者名為 _jsmith_，密碼為 _MyPassword_，她在網站 B 上使用這些相同的認證。當她登入 Tableau Server 時，將能夠選取要存取的網站。

## Default 網站

Tableau Server 安裝時會附帶一個名為 Default 的網站。如果您在 Tableau Server 上維護單網站環境，此網站將成為您使用的網站，以及使用者共用其 Tableau 分析的網站。如果新增網站，則 Default 會成為您登入 Tableau Server 時可以選取的網站之一。Default 網站與新增到系統中的網站有以下不同：

- 永遠無法刪除該網站，但與新增的網站一樣，可以對其重新命名。
- 該網站存儲隨 Tableau Server 提供的範例和資料連線。
- 用於 Default 的 URL 未指定網站。例如，名為 \[Sales\] 的網站上名為 \[Profits\] 的檢視的 URL 為 `http://localhost/#/site/sales/views/profits`。 \[預設\] 網站上同一檢視的 URL 為 `http://localhost/#/views/profits`。

## 為何新增或者為何不新增網站

在 Tableau Server 上，使用者、專案、群組、資料來源和工作簿是按網站進行管理的。您可以將使用者新增到多個網站。

每個環境及其需求都是獨一無二的。不過，作為基準，Tableau Visionary 和產品經理傾向於建議使用站台來滿足真正的多重租用需求。換句話說，只有當您需要完全獨立於所有其他 Tableau 使用者和內容管理一組唯一的使用者及其內容時，才建立新網站。

有關如何在網站上設定使用者、如何為發佈者和其他內容使用者組建網站、如何為使用者授予共用和管理其內容的權限等操作的管理員建議，請參閱[管理個別網站](https://help.tableau.com/current/server-linux/zh-tw/manage_site.htm)部分。

**使用網站時有意義的範例**

- 您是負責為多個客戶管理 Tableau 分析的顧問，並且想要為每個客戶建立一個網站，確保一個客戶的資料不會向另一個客戶公開。
- 您希望允許來賓使用者存取伺服器的一個小的隔離區域。

**專案比網站效果更好的範例**

- 資料來源和報表從沙箱演變到生產階段的內容開發過程。
    
    將使用者和內容從一個網站移轉到另一個網站是一個非常艱苦的過程。儘管您可能有充分的理由為此過程或類似過程使用網站，但作為網站管理員，建立網站會加重您持續的維護負擔。對於您對一個網站所做的每個設定更新（例如，建立新專案並設定權限），您通常都需要在每個額外的網站上重複相同的工作。
- 您想要透過架域來分隔伺服器的區域。
    
    在一組 Tableau 使用者中，某些使用者需要存取多個區域中的內容是很常見的。使用網站會促使將相同的資料來源和報表發佈到多個網站。這會導致資料來源擴散，並可能對伺服器效能造成負面影響。要處理此方案，使用專案是一種更簡單的方式。

有關其他概念，請參閱以下資源：

- \[使用專案來管理內容存取\] 主題中的[為何使用專案](https://help.tableau.com/current/server-linux/zh-tw/projects.htm#why-projects)。
- Tableau 社群論壇上有關網站的討論。可透過[此連結](https://community.tableau.com/thread/139824 "在新瀏覽器索引標籤中開啟 Tableau 論壇討論")著手瞭解相關資訊。

## 管理員層級網站存取權限

Tableau Server 包括三個管理員層級網站角色：伺服器管理員、網站管理員 Creator 和網站管理員 Explorer。

\[伺服器管理員\] 網站角色始終可獲得最高的可用授權，並且允許對 Tableau Server 進行完全存取，包括所有內容存取權限。您可以在[伺服器管理員概觀](https://help.tableau.com/current/server-linux/zh-tw/admin.htm)中找到有關此角色的詳情。伺服器管理員也可以根據需要建立網站。（網站管理員沒有執行此操作的權限。）

伺服器管理員可以將 \[網站管理員\] 網站角色之一指派給使用者，以委派特定使用者網站和內容框架的建立和維護。內容框架使 Tableau 使用者能夠共用、管理和連線到資料來源及工作簿。

- 為同時連線到資料以及建立和發佈資料來源或工作簿的管理員指派 \[網站管理員 Creator\] 。此網站角色獲得 \[Creator\] 授權。
- 如果使用者管理內容框架，但不需要編輯內容本身，則指派 \[網站管理員 Explorer\] 。此網站角色獲得 \[Explorer\] 授權，並且它允許檢視和交互存取權限。

預設情況下， \[網站管理員\] 網站角色允許建立和管理網站的使用者和群組、建立專案來組織網站上的內容、指派權限以允許使用者（群組）存取他們需要的內容、排程擷取重新整理以及一些其他工作。

伺服器管理員可以拒絕網站管理員的使用者管理工作。舉例來說，如果為資料專家使用 \[網站管理員 Creator\] 角色，則可能會這樣做。換句話說，您希望允許這些使用者管理與基礎資料的連線、建立和發佈 \[單一真實來源\] 資料來源、建立頂層專案，以及不受限制地跨專案組織內容；但不一定新增和移除網站使用者。

對於每個網站，伺服器管理員還可以限制網站管理員存取權限，使網站管理員可以管理群組和內容，但不能新增或移除使用者或者設定使用者的網站角色。

在一些組織中，同一個人可能既是伺服器管理員又是一個或多個網站的網站管理員。即便如此，網站管理員和伺服器管理員執行的工作也是不同的。

## 授權和使用者限制

可以將伺服器使用者新增到多個網站，並在每個網站上設定其網站角色和權限。屬於多個網站的使用者也不是對於每個網站都需要授權。每個伺服器使用者只需要一個授權。使用者將使用的憑證會對應至他們在伺服器上擁有的最高層級站台角色。若要深入瞭解授權和站台角色的交集，請參閱[設定使用者的網站角色](https://help.tableau.com/current/server-linux/zh-tw/users_site_roles.htm)。

伺服器管理員可以使用「限制使用者數」設定（選取「網站 <_名稱_\>」>「設定」）來指定網站的使用者數限制，或是設定站台角色數限制，藉此限制在網站層級分配的 Creator、Explorer、Viewer 的數量。若要瞭解詳情，請參閱[管理站台角色數限制](https://help.tableau.com/current/server-linux/zh-tw/site_role_limit.htm)。

只會計入授權使用者。舉例來說，如果網站有 90 個授權使用者（包括管理員）、20 個未授權使用者，則使用者計數為 90。有關如何檢視整個伺服器的授權和站台角色數的資訊，請參閱[檢視伺服器授權](https://help.tableau.com/current/server-linux/zh-tw/view_licenses.htm)。
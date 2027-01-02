---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6cb8aef88d0fd9d6b30f170749acbdc0a7030db9271a1be54103b61b169c3adb
title: 權限功能和範本
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/permissions_capabilities.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/permissions_capabilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f89030c87bf68c62c7759a88e65c1e939c203384ec7f592489229437dda92d5
description: Understand permission capabilities and templates for assigning content access.
---
[跳至主要內容](#main-content)

# 權限功能和範本

權限是由功能所組成，或是能夠在內容上執行指定的動作，例如檢視、篩選、下載或刪除。對話方塊之「權限規則」區域中的每一列是_權限規則_。權限規則是針對該列的群組或使用者之每項功能（允許、拒絕或未指定）的設定。權限規則具備可用的_範本_，使其更容易快速指派功能。也可以複製和貼上權限規則。

**附註**：在專案的權限對話方塊中，為每個內容類型提供索引標籤： 專案, 工作簿, 資料來源等。新增權限規則後，所有內容類型中所有功能的預設值為「未指定」。要允許或拒絕每項內容類型的功能，就必須依次移至每個索引標籤。這將為專案中該類型的所有內容（例如所有工作簿）設定模式。在特定內容的權限對話方塊中，沒有索引標籤，而且權限規則僅適用於該內容。

## 範本

範本會根據常見的使用者情況，將經常指派的功能集合分組在一起：「檢視」、「探索」、「發布」，以及「管理」。指派範本會將其包含的功能設為「允許」，其餘設為「未指定」。範本是累計的，因此「探索」範本包括「檢視」範本中的所有內容以及其他功能。所有內容也具有**「無」**的範本（其將所有功能設為「未指定」）和**「拒絕」**（其將所有功能設為「拒絕」）。

範本是一個起點，可以在套用之後進行調整。您也可以完全不使用範本來授予或拒絕功能。在這兩種情況下，範本欄將顯示「自訂」。

## 複製和貼上權限

如果有一項權限規則需要指派給多個群組或使用者，則可以將一項規則複製並貼到另一項規則。您無法複製涉及「專案主管」狀態的規則，或貼到該規則。

1. 針對您要從中複製的現有規則開啟「動作」功能表 (...)，並選取「複製權限」。只有在規則未處於編輯模式時，才提供此選項。
2. 選取要貼上的現有規則。您也可以按一下「+新增群組/使用者規則」，並選取群組或使用者，以建立新規則。
3. 開啟「動作」功能表 (...)，然後選取「貼上權限」。

## 有效權限

請記住，僅僅因為使用者被授予給定規則中的功能並不意味著他們將能夠執行該動作。使用者可執行的操作有站台角色上限（請參閱 [權限、站台角色和授權](https://help.tableau.com/current/server-linux/zh-tw/permission_license_siterole.htm))，並且可能需要比較多個權限規則，以評估給定使用者的最終功能（請參閱 [有效權限](https://help.tableau.com/current/server-linux/zh-tw/permission_effective.htm)).

## 功能

每個內容類型都有特定的功能：

### 專案

專案只有兩個功能和兩個範本。有關專案主管和如何進行指派的詳情，請參閱[專案管理](https://help.tableau.com/current/server-linux/zh-tw/permissions_projects.htm#projectpermissions)。

#### 檢視範本

![檢視圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_view_icon.png)使用者可透過**「檢視」**查看專案。如果尚未授予使用者檢視功能，則使用者看不到專案。授予專案的檢視功能並非表示使用者可以看到專案中的任何內容，而意味著專案本身的存在。

#### 發佈範本

![儲存圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_save_icon.png)**使用者可透過「發佈」**將內容從 Tableau Desktop 或 Tableau Prep Builder 發佈至專案。也需要發布功能才能將內容移動至專案，或將內容儲存至 Web 製作的專案。

### 工作簿

#### 檢視範本

![檢視圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_view_icon.png)使用者可透過**「檢視」**查看工作簿或檢視。如果尚未授予使用者檢視功能，則使用者看不到工作簿。

![篩選圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_filter_icon.png)使用者可透過**「篩選」**與檢視中的篩選條件互動，包括「僅保留」和「排除」篩選條件。缺少此功能的使用者不會看到檢視中的篩選條件控制項。

![檢視註解圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_viewcomments_icon.png)使用者可透過**「檢視註解」**與工作簿中的檢視相關的註解。

![新增註解圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_addcomments_icon.png)使用者可透過**「新增註解」**為工作簿中的檢視新增註解。

![下載完整資料圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_downloadimage_icon.png)使用者可透過**「下載影像/PDF」**將各個檢視下載為 PNG、PDF 或 PowerPoint。

![下載總和資料圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_downloadsumdata_icon.png)使用者可透過**「下載摘要資料」**在檢視或所選取的標記中檢視彙總資料，以及下載資料（.CSV 格式）。

#### 探索範本

![共用自訂圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_sharecustomized_icon.png)使用者可透過「**共用自訂**」將其自訂檢視新增到工作簿上可見的「其他檢視清單」中。

- 此功能被拒絕時，使用者在建立自訂檢視時將不會看到「對其他人可見」選項。有關詳情，請參閱[使用自訂檢視](https://help.tableau.com/current/pro/desktop/zh-tw/customview.htm)。此功能不會影響透過共用對話方塊或透過複製連結共用自訂檢視。

![下載完整資料圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_downloadfulldata_icon.png)使用者可透過**「下載完整資料」**在檢視或其選取的標記中檢視基礎資料，以及下載資料（.CSV 格式）。

- 「下載完整資料」與「完整資料查詢」不同，後者由 API 代表使用者使用。

![Web 編輯圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_webedit_icon.png)使用者可透過**「Web 編輯」**在瀏覽器式製作環境中編輯檢視。

- 在瀏覽器中建立新內容或從 Web 編輯介面儲存檢視需要特定的功能組合。有關詳情，請參閱 [Web 編輯和 Web 製作](https://help.tableau.com/current/server-linux/zh-tw/permissions.htm#webauthor)。
- 您也必須針對整個站點啟用「Web 編輯」功能，否則連允許使用此功能的使用者都無法執行 Web 編輯。有關詳情，請參閱[設定網站的 Web 製作存取權限](https://help.tableau.com/current/server/zh-tw/web_author_enable.htm)。

![](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_explain_data_icon.png)使用者可透過**「執行資料詮釋」**在編輯和視圖模式下對標記執行「資料詮釋」。

- 若要讓「資料詮釋」在使用者選取工作簿中的標記時顯示為選項，還必須啟用該功能作為站台設定。要在視圖模式下使用「資料詮釋」，作者還必須在「資料詮釋」設定中的工作簿中允許該功能。有關更多資訊，請參閱[控制「資料詮釋」的存取](https://help.tableau.com/current/pro/desktop/zh-tw/explain_data_control_access.htm)。

![完整資料查詢](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_full_data_query.png) **完整資料查詢**可讓 API 或代理程式存取工作簿資料來源中的完整資料。

- 完整資料查詢 (FDQ) 與「下載完整資料」不同。FDQ 是一種傳遞權限功能，可與 API Access 或 AI Access 合用，以允許 API 或智能體代表該使用者查詢工作簿的資料。
- FDQ 保證僅當使用者篩選器為資料來源篩選器時才強制執行，而不是在工作簿或工作表層級進行篩選器。使用者篩選器的列層級安全性必須設定為資料來源篩選器。
- VizQL 資料服務與工作簿資料的互動需要 FDQ 和 API 存取權限功能。
- 如果不允許 FDQ，則儀表板中的 Tableau Agent 只能存取摘要資料，因此發現更深入的見解和分析的能力有限。FDQ 為 Tableau Agent 完整功能運作的必要條件。

#### 發佈範本

![下載工作簿並儲存為圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_downloadwkbksaveas_icon.png)使用者可透過**「下載工作簿/儲存副本」**下載已封裝工作簿（TWBX 格式）。可讓使用者從 Web 編輯介面將複本儲存（發佈）為新的工作簿。

![儲存圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_save_icon.png)使用者可透過**「覆寫」**覆寫（儲存）伺服器上的內容或資產。

- 允許時，使用者可重新發佈工作簿、資料來源或流程，或在 Web 製作過程中儲存工作簿或流程，進而成為擁有者並獲得所有權限。擁有權發生此變更後，原始擁有者對工作簿的存取權限由他們的權限決定，就像任何其他使用者一樣。

![API Access 圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_api_access_icon.png)**API Access**可讓使用者使用 VizQL 資料服務查詢工作簿的資料來源。有關詳情，請參閱[VizQL資料服務](https://help.tableau.com/current/api/vizql-data-service/zh-tw/index.html)。

![](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_ai_access.png)**AI Access** 可讓使用者在儀表板中使用 Tableau Agent，包括儀表板概觀、儀表板見解和儀表板問答。

- 同時授予完整資料查詢，以便 AI 工具可以存取視覺效果中的摘要資料以外的更多資料。

![](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_metrics_icon.png)**建立/重新整理指標**可讓使用者在工作簿中的檢視上建立指標，並可讓使用者重新整理從這些檢視建立的任何指標。Tableau Cloud 的舊指標功能於 2024 年 2 月在 Tableau Cloud 和 Tableau Server 版本 2024.2 中已淘汰。有關詳情，請參閱[建立指標並進行疑難排解（已淘汰）](https://help.tableau.com/current/online/zh-tw/metrics_create.htm)。

#### 管理範本

![移動圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_move_icon.png)使用者可透過**「移動」**在專案之間移動工作簿。有關詳情，請參閱[移動內容](https://help.tableau.com/current/server-linux/zh-tw/permissions.htm#MoveContent)。

![刪除圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_delete_icon.png)使用者可透過**「刪除」**刪除工作簿。

![設定權限圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_setperms_icon.png)使用者可透過**「設定權限」**建立工作簿的權限規則。

![擷取重新整理權限功能的圖示](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_extract_refresh.jpg)使用者可透過**「重新整理擷取」**觸發工作簿的擷取重新整理。

### 檢視

在不位於鎖定專案，不為巡覽顯示工作表為索引標籤的工作簿中，檢視（工作表、儀表板窗格、本文）會繼承發行時的工作簿權限，但對權限規則所做的任何變更都必須在個別檢視上執行。檢視功能與工作簿的檢視功能相同，除了**「覆寫」**、**「下載工作簿/儲存副本」**和**「移動」**，這些功能只能在工作簿層級使用。

建議您盡可能顯示巡覽工作表索引標籤讓檢視能夠繼續從工作簿繼承權限。

### 資料來源

#### 檢視範本

![檢視圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_view_icon.png)使用者可透過**「檢視」**查看伺服器上的資料來源。

![連線圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_connect_icon.png)使用者可透過**「連線」**連線至 Tableau Desktop、Tableau Prep Builder、資料問答 (Ask Data) 或 Web 編輯的資料來源。

- 如果工作簿作者在發布的工作簿中，將他們的認證內嵌到發行資料來源中，則實際上是內嵌了**「連線」**功能。因此，不論他們自己與資料來源的**「連線」**功能為何，使用者都可以看到工作簿中的資料。如果工作簿作者沒有將他們的認證內嵌到發行資料來源中，則使用者自己需有資料來源的**「連線」**功能，才能使用工作簿。有關詳情，請參閱[發行的 Tableau 資料來源的資料存取](https://help.tableau.com/current/server-linux/zh-tw/permissions.htm#PublishedData)。
- 使用者必須具有資料來源的**「連線」**功能，才能使用資料問答 (Ask Data) 和建立「資料問答」(Ask Data) 濾鏡。有關詳情，請參閱[啟用網站和資料來源的「資料問答」(Ask Data)](https://help.tableau.com/current/pro/desktop/zh-tw/ask_data_enable.htm#ensure-that-users-can-access-a-data-source)。

#### 探索範本

![下載資料來源圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_downloaddatasource_icon.png)使用者可透過**「下載資料來源」**從伺服器下載資料來源（TDSX 格式）

- 用於 Microsoft Analysis Services 或 Oracle Essbase 連線等的 Cube 資料來源必須在本機使用。若要將發行資料來源下載到 Tableau Desktop，使用者必須具有「下載」功能。有關詳情，請參閱 [多維資料集資料來源](https://help.tableau.com/current/server-linux/zh-tw/datasource_cube.htm)。

#### 發佈範本

![儲存圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_save_icon.png)使用者可透過**「覆寫」**將資料來源發佈到伺服器並覆寫伺服器上的資料來源。

![](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_api_access_icon.png)**API 存取**允許使用者使用 VizQL 資料服務查詢資料來源。有關詳情，請參閱[VizQL資料服務](https://help.tableau.com/current/api/vizql-data-service/zh-tw/index.html)。

![建立指標定義圖示](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_pulse_metric_icon.png) **建立指標定義**可讓使用者連線到資料來源，以建立 Tableau Pulse 指標定義。有關詳細資訊，請參閱[使用 Tableau Pulse 建立指標](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm)。

#### 管理範本

![刪除圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_delete_icon.png)使用者可透過**「刪除」**刪除資料來源

![設定權限圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_setperms_icon.png)使用者可透過**「設定權限」**建立和編輯資料來源的權限規則。

![擷取重新整理權限功能的圖示](/tableau/current/zh-tw/server-linux/zh-tw/Img/perms_extract_refresh.jpg)使用者可透過**「重新整理擷取」**觸發資料來源的擷取重新整理。

### 其他類型的資產

<table class="table--plain" style="width: 100%;"><colgroup><col><col style="width: 22%;"><col style="width: 22%;"><col style="width: 22%;"><col style="width: 22%;"></colgroup><tbody><tr><td>&nbsp;</td><td>檢視範本</td><td>探索範本</td><td>發佈範本</td><td>管理範本</td></tr><tr><td>流程</td><td><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/perms_view_icon.png" alt="檢視圖示。">使用者可透過<b>「檢視」</b>檢視流程。</td><td><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/perms_downloaddatasource_icon.png" alt="下載資料來源圖示。">使用者可透過<b>「下載流程」</b>下載流程（TFLX 格式）。</td><td><p><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/perms_connect_icon.png" alt="連線圖示。">使用者可透過<b>「執行」</b>執行流程。</p><p><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/perms_save_icon.png" alt="儲存圖示。">使用者可透過<b>「覆寫」</b>發佈流程和覆寫已發佈的流程。</p></td><td rowspan="7"><p><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/perms_move_icon.png" alt="移動圖示。">使用者可透過<b>「移動」</b>在專案之間移動資產。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/permissions.htm#MoveContent" class="xref">移動內容</a>。</p><p><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/perms_delete_icon.png" alt="刪除圖示。">使用者可透過<b>「刪除」</b>刪除資產。</p><p><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/perms_setperms_icon.png" alt="設定權限圖示。">使用者可透過<b>「設定權限」</b>建立資產的權限規則。</p><p>&nbsp;</p></td></tr><tr><td>資料角色</td><td><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/perms_view_icon.png" alt="檢視圖示。">使用者可透過<b>「檢視」</b>檢視資料角色。</td><td>不適用</td><td><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/perms_save_icon.png" alt="儲存圖示。">使用者可透過<b>「覆寫」</b>發佈資料角色、覆寫已發佈的資料角色並編輯已發佈資料角色的同義詞。</td></tr><tr><td>指標（已淘汰）</td><td><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/perms_view_icon.png" alt="檢視圖示。">使用者可透過<b>「檢視」</b>檢視指標。</td><td>不適用</td><td><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/perms_save_icon.png" alt="儲存圖示。">使用者可透過<b>「覆寫」</b><span>覆寫指標和編輯指標的詳細資訊</span>。<span> </span></td></tr><tr><td>「資料問答」(Ask Data) 濾鏡</td><td><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/perms_view_icon.png" alt="檢視圖示。">使用者可透過<b>「檢視」</b>查看濾鏡。</td><td>不適用</td><td><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/perms_save_icon.png" alt="儲存圖示。">使用者可透過<b>「覆寫」</b>編輯濾鏡。</td></tr><tr><td>虛擬連線</td><td><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/perms_view_icon.png" alt="檢視圖示。">使用者可透過<b>「檢視」</b>查看虛擬連線。 <p><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/perms_connect_icon.png" alt="連線圖示。">使用者可透過<b>「連線」</b>* 使用虛擬連線連線至資料。</p></td><td>不適用</td><td><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/perms_save_icon.png" alt="儲存圖示。">使用者可透過<b>「覆寫」</b>允許使用者編輯虛擬連線。</td></tr><tr><td>資料庫</td><td><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/perms_view_icon.png" alt="檢視圖示。">使用者可透過<b>「檢視」</b>查看資料庫。</td><td>不適用</td><td><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/perms_save_icon.png" alt="儲存圖示。">使用者可透過<b>「覆寫」</b>編輯資料庫的中繼資料。</td></tr><tr><td>表</td><td><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/perms_view_icon.png" alt="檢視圖示。">使用者可透過<b>「檢視」</b>查看表。</td><td>不適用</td><td><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/perms_save_icon.png" alt="儲存圖示。">使用者可透過<b>「覆寫」</b>編輯表的中繼資料。</td></tr><tr><td>集合</td><td><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/perms_view_icon.png" alt="檢視圖示。">使用者可透過<b>「檢視」</b>檢視集合。</td><td>不適用</td><td>不適用</td><td>不適用</td></tr></tbody></table>

\*預設情況下，虛擬連線有一個自訂範本，可將「檢視」功能設定為「允許」，但不設定連線功能。請務必將「連線」功能設置為允許，以便使用者可以使用虛擬連線進行連線。
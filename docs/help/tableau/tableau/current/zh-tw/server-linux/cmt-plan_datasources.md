---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 78aab65ea23d16b2cf64034c3fe759b7b80aed6b552882267b4390e0dc4992e1
title: 移轉排程：發行資料來源
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/cmt-plan_datasources.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/cmt-plan_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c482cc2d49f3ebb9ea0216d0c5a67abb93a8095e17234dc338899442de65d28
description: Select, map, and transform published data sources when building a Content Migration Tool plan.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 移轉排程：發行資料來源

在 Tableau Content Migration Tool 中建立移轉排程的下一個步驟是選取、對應及新增任何發行資料來源的轉換。其程序與規劃階段的工作簿步驟非常類似，尤其是資料來源對應步驟。

**附註：**如果您的工作簿或資料來源包含擷取，請確定您已詳讀並瞭解[移轉使用擷取的工作簿和資料來源](https://help.tableau.com/current/server-linux/zh-tw/cmt-migration_extracts.htm)中的資訊。

## 步驟 1：選取

開始移轉排程的發行資料來源階段，您可以選取要包含在移轉排程中的任何資料來源：

![用於資料映射的資料來源選取。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-plan-datasource-selection.png)

資料來源僅在移轉過程中選取。您有兩種選擇方法。使用Specific Data Sources選擇一個或多個已發佈資料來源。按一下 Refresh 按鈕重新載入可用已發佈資料來源清單。

第二個選項是All Data Sources，可用來選取來源站台中的每個資料來源。

## 步驟 2：對應

下一步是將來源資料來源對應至新的目的地。此類似於功能對應工作簿。

![資料來源映射頁面，含用於新增映射的下拉式清單。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-plan-datasource-mapping.png)

如果您在這裡沒有任何變更，則選取的資料來源將僅使用與來源相同的名稱和專案進行部署。若要新增資料來源對應，請按一下 Add Mapping。下列選項會出現在對應區域中。

![含名稱、專案、目標名稱和目標專案欄位的表單。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-plan-datasource-mapping-options.png)

此項目有下列選項：

### 刪除

按一下 Delete 連結將會刪除這個對應項目。

### 名稱

使用 Name 功能表，選取您要對應的資料來源。您可以選取 (All Selected Data Sources) 以選擇所有資料來源。

### 專案

Project 是相關資料來源名稱的專案。

### 目的地名稱

根據預設，Content Migration Tool 會使用相同的 Destination Name(Same As Source)，保留在來源檔案中的原始名稱，但是您可以在此鍵入目的地資料夾的新名稱。

### 目的地專案

如果已在您的站台中建立目標站台，則可以選擇放置遷移的工作簿的專案，或按一下Add New建立新專案。您可以為個別資料來源建立不同的專案目的地。

![用於新增或修改資料來源的表單，其中包含名稱、專案、目標名稱和目標流程欄位。](/tableau/current/zh-tw/server-linux/zh-tw/Img/ptd-plan-datasource-mapping-dest-proj.png)

在大多數情況下，如果單一資料來源有多個對應項目存在，就會顯示驗證錯誤，而且必須修正才能繼續。此時會有一個重要的例外狀況：資料來源可能同時符合特定選取項目和某一專案內的對應項目。在此情況下，將會使用更具體的項目。

完成所有必要的資料來源對應之後，請按一下 Next 以繼續。

![「下一個」圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-icon-next.png)

## 步驟 3：資料來源轉換

您可以使用轉換選項修改資料來源。按一下 Add Transformation，以查看可用的轉換清單。

![用於新增轉換的下拉式功能表。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-datasource-transform-add-list.png)

選取任何資料來源轉換都會開啟 Edit Transformation 視窗。使用此選項可自訂選取的資料來源。轉換會依照所列的順序從上到下執行。

對於大部分資料來源轉換，有兩個基本步驟。第一步是在所需資料來源的 Match Criteria 輸入相關準則。視您選取的連線類型而定，其他欄位會出現在 Match Criteria 索引標籤上。

![用於編輯轉換的對話方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-datasource-transform-edit-match.png)

第二步視您要新增的轉換類型而定。每個資料來源轉換都需要在第二個索引標籤上輸入的不同值。

您可以在 Edit Transformation 視窗左側的 Comments 區段中為每個新增的轉換新增註釋。

### 取代表格/結構描述名稱

在 Options 索引標籤上，可以取代全部或部分表格或結構描述名稱。

### 設定計算公式

在 New Calculation Formula 索引標籤上，可以取代欄的計算。

![用於在列轉換設定中定義公式的介面。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-plan-datasource-transform-set-calc.png)

### 設定連線資訊

在新連線值索引標籤上，輸入新資料來源的驗證方法和連線詳細資訊。根據選取的連線類型，會顯示更多欄位。

![標有「檔案路徑」的文字欄位。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-plan-datasource-transform-set-cx.png)

### 設定自訂 SQL

在新建自訂 SQL 索引標籤上，輸入要為相符查詢名稱修改的自訂 SQL 查詢的名稱。查詢名稱必須與資料來源實體層的自訂 SQL 查詢名稱相符。如果這些名稱不相符，則轉換會失敗。有關資料模型處理和實體表的詳情，請參閱 [Tableau 資料模型](https://help.tableau.com/current/server-linux/zh-tw/datasource_datamodel.htm)。

輸入查詢名稱後，在文字欄位輸入所需自訂 SQL。請注意，若不當使用，自訂 SQL 就會對工作簿效能造成負面影響。

![標有「對應查詢名稱」的文字方塊和標有「自訂 SQL」的較大文字方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/ptd-plan-transform-set-custom-sql.png)

### 移除擷取

此轉換沒有 Options 索引標籤。輸入 Match Criteria 資訊即可在移轉期間移除擷取。

### 使用 Tableau Bridge

此轉換沒有 Options 索引標籤。輸入 Match Criteria 資訊後，私人網路內（公共網際網路內不可存取）的資料來源將被允許使用 Tableau Bridge 進行重新整理。

在移轉資料來源之前，目標 Tableau Cloud 網站必須對 Tableau Bridge 進行設定。有關 Tableau Bridge 的資訊，請參閱 Tableau Cloud 說明中的[「使用 Tableau Bridge」](https://help.tableau.com/current/online/zh-tw/data_fresh_sync_section.htm)。遷移後，需要透過 Tableau Cloud 為資料來源指派重新整理排程。

### 套用已儲存的認證

在版本 2022.3 中已棄用。請改用設定連線資訊資料來源轉換。

在選項索引標籤上，為資料連線輸入 Tableau 使用者名稱和相應的已儲存認證使用者名稱。只能在 Tableau 站台的「帳戶設定」頁面為現有資料連線套用已儲存的認證。有關詳情，請參閱[為資料連線管理儲存的認證](https://help.tableau.com/current/server-linux/zh-tw/manage_stored_credentials.htm)。

![兩個文字方塊請求 Tableau 使用者名稱和已儲存的憑證使用者名稱。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-plan-datasource-transform-saved-credentials.png)

## 步驟 4：發佈選項

發行資料來源階段的最後一個步驟是建立權限和標記的轉換，並完成資料來源特有的發佈選項。

![「資料來源發佈選項」對話方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-datasource-pub-options.png)

#### 覆寫較新資料來源

如果選取，則會發佈資料來源，即使它將覆蓋最近已更新的資料來源。

#### 複製資料來源權限

選取後，該遷移工具會嘗試盡可能將來源於已發佈資料來源權限。

#### 複製擷取重新整理排程

選取後，該遷移工具將嘗試設定目的地工作簿擷取重新整理，以排程相符的來源名稱。

**附註：**無法在 Tableau Cloud 中建立擷取重新整理排程。如果該目的地為 Tableau Cloud 站台，則無法使用此選項。有關詳情，請參閱[移轉限制](https://help.tableau.com/current/server-linux/zh-tw/cmt-migration_limitations.htm)。

#### 複製資料來源的內嵌認證

複製已發佈資料來源的內嵌認證。僅在從 Tableau Server 移轉到 Tableau Cloud 站台時可用。有關詳情，請參閱[移轉具有內嵌認證的工作簿和資料來源](https://help.tableau.com/current/server-linux/zh-tw/cmt-migration_embedded_credentials.htm)。

**附註：**CMT 不支援針對 OAuth 連線的內嵌認證移轉。要將 OAuth 認證移轉到目的地站台，請使用[設定連線資訊](#plan_datasrc_trans)資料來源轉換。

#### 複製資料來源擁有者

從來源位置複製資料來源擁有者設定，以指派資料來源擁有者。若未選中，則 Content Migration Tool 使用者將取得目標位置中資料來源的擁有權。

#### 套用使用者對應

套用使用者對應來指派內容擁有權。若目標位置的使用者名稱語法存在差異，請選取此選項。有關詳情，請參閱[移轉計劃：權限和擁有權](https://help.tableau.com/current/server-linux/zh-tw/cmt-plan_users.htm)。

### 新增選項

按一下您可以新增之不同類型的 Add Option 下拉式功能表：

![用於新增或刪除標籤、套用擷取重新整理排程或設定權限的下拉式功能表。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-datasource-pub-options-add.png)

對於所有不同類型的轉換，有兩個基本步驟。第一步是為轉換進行選取。在此情況下，選取要轉換的資料來源。在清單頂端，您可以選取 Apply to all published data sources，該選項自動選取用於未來轉換的所有資料來源。您也可以 Refresh 資料來源顯示視窗，以反映來源網站的任何變更或更新。

![用於設定已發佈資料來源等級權限的對話方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-datasource-pub-perms.png)

第二個步驟是輸入您所選轉換的特定選項。

### 移除標記

一旦選取您要從中移除標記的資料來源，請在底部的欄位中輸入您要移除的任何標記，然後按一下 Add。您也可以從此畫面選取從來源或目的地資料來源中移除。如果要移除先前輸入的標記，請按一下它，然後按下刪除鍵。

![從已發佈資料來源移除標記的功能。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-datasource-pub-tags-remove.png)

### 新增標記

選取需要的資料來源之後，在底部的欄位中輸入您要指派的任何標記，然後按一下 Add。如果要移除標記，請按一下它，然後按下刪除鍵。

![用於向已發佈資料來源新增標籤的對話方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-datasource-pub-tags-add.png)

此外，在每個轉換上，您可以在「編輯轉換」視窗左側的 Comments 區段中輸入附註。

### 套用擷取重新整理排程

此轉換將目的地資料來源擷取重新整理計劃應用至已遷移資料源。產生的排程清單來自目的地。

**附註：**無法在 Tableau Cloud 中建立擷取重新整理排程。如果該目的地為 Tableau Cloud 站台，則無法使用此選項。有關詳情，請參閱[移轉限制](https://help.tableau.com/current/server-linux/zh-tw/cmt-migration_limitations.htm)。

![用於套用資料提取重新整理排程的對話方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-datasource-pub-extract-sched.png)

### 設定權限

轉換的最後一種類型是編輯所選資料來源的權限。在「群組」或「使用者」中輸入或按一下 Add。視需要調整權限。這四種不同的選項是 Allow 權限、 Deny 權限、Inherit 或保留 Source Value。

![用於設定已發佈資料來源等級權限的對話方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-datasource-pub-perms-new.png)

## 步驟 5：繼續執行下一步

準備就緒後，請按一下 Next 以繼續進行規劃階段的[移轉計劃：權限和擁有權](https://help.tableau.com/current/server-linux/zh-tw/cmt-plan_users.htm)部分。

## 誰可以執行此動作

具有 Explorer 角色或更高等級角色的 Tableau 站台使用者。若要移轉內容，您必須在來源站台上擁有工作簿的**檢視**和**下載/儲存複本**功能，並在目標站台上擁有目標專案的**檢視**和**發佈**功能。有關詳情，請參閱[權限](https://help.tableau.com/current/server-linux/zh-tw/permissions.htm)。
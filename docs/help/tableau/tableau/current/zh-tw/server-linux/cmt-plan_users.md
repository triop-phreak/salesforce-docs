---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7cc68f0241f9462afc7ce20f7b69d21b64f24d0877f311f0cb67e646ab8f24bf
title: 移轉計劃：權限和擁有權
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/cmt-plan_users.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/cmt-plan_users.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8f2c5a23be0cae92887f06faab6dc76adb424b328bc15976bca25ee5477b6a25
description: Map user, group, and domain permissions and ownership when migrating content.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 移轉計劃：權限和擁有權

Content Migration Tool 可讓您將工作簿和資料來源權限複製到位於不同網路網域或使用者名稱或群組語法有所差異的 Tableau 環境。內容發佈到終點位置後，可以建立使用者權限對應來自訂和保護內容。如果Copy Project Permissions、Copy Workbook Permissions，或者Copy Data Source Permissions已在先前規劃階段與「套用使用者對應」一同選取，則對應功能將套用。

有關詳情，請參閱[移轉計劃：來源專案](https://help.tableau.com/current/server-linux/zh-tw/cmt-plan_source_projects.htm)、[移轉排程：工作簿](https://help.tableau.com/current/server-linux/zh-tw/cmt-plan_workbooks.htm)和[移轉排程：發行資料來源](https://help.tableau.com/current/server-linux/zh-tw/cmt-plan_datasources.htm)。

## 對應限制

- 如果 Content Migration Tool 在終點位置中找不到使用者或群組，就會停止移轉程序。第一次失敗後就不會檢查後續的使用者或群組權限對應，且必須再次執行計劃。
- 如果來源內容具有多位具有相同名稱之使用者和群組的權限，Content Migration Tool 就無法複製權限。只有在重複的使用者或群組名稱源自不同網域時，才會發生這種情況。

## 步驟 1：新增對應

要新增使用者權限對應，請按一下 Add Mapping，並選取是變更網域、使用者、群組的名稱，還是從以逗號分隔值的 (CSV) 檔案匯入對應。如果 Content Migration Tool 無法比對終點位置中的權限，就不會移轉來源內容。

![使用者對應新增介面，其中包含網域、使用者和群組對應選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-plan-user-add.png)

### 網域對應

網域權限對應會套用至終點位置中的所有使用者和群組。如果您不確定來源或目的地網域為何，可以查看 Tableau 站點上的使用者和群組頁面。如果已選取本機使用者設定，就必須將網域指定為 `local`。

![網域對應介面，顯示來源網域和目的地網域欄位。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-plan-user-domain-mapping.png)

### 使用者對應

使用者權限對應使用語法`domain\user`自動填入來自來源和終點位置的使用者清單。不能輸入和儲存不存在的使用者名稱。

**附註：**在同一站點上的專案之間移轉時，目的地位置和使用者清單將相同。可以使用對應將站點上的內容擁有權從 `User_A` 更新為 `User_B`。

![使用者對應新增介面，其中包含網域、使用者和群組對應選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-plan-user-mapping.png)

### 群組對應

群組權限對應使用語法`domain\group`自動填入來自來源和終點位置的使用者清單。不能輸入和儲存不存在的群組名稱。

![編輯對應介面，顯示來源和目的地群組對應選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-plan-group-mapping.png)

## 從 CSV 檔案匯入對應

從版本 2021.4 開始，可以匯入包含網域、使用者和群組對應的 CSV 檔案，以快速準備資料進行移轉。匯入對應可讓您在 Content Migration Tool 外部大量建立並編輯對應，從而減少執行遷移計劃所需的手動步驟。要匯入對應，請從「新增對應」功能表中選取從檔案匯入。

### CSV 檔案格式要求

建立 CSV 檔案以匯入對應時，請確保該檔案滿足以下要求：

- 檔案不包括欄標題。Tableau 假設每一行都代表一個對應。
- 該檔案每列包含三個以逗號分隔的值：對應類型、來源網域/使用者/群組和目標網域/使用者/群組。
- 若伺服器使用 Active Directory 驗證或「本機」驗證（若使用本機身分存放區），則包括使用者名稱和群組的網域。

必須為對應類型指定「網域」、「使用者」或「群組」，如下表所示。來源和目標欄提供 Active Directory 和本機身分存放區的範例語法。CSV 檔案中的實際值會因您的組織而異。

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">對應類型</td><td style="font-weight: bold;">來源</td><td style="font-weight: bold;">目的地</td></tr><tr><td>網域</td><td><code>&lt;domain&gt;</code></td><td><code>&lt;domain&gt;</code></td></tr><tr><td>使用者</td><td><code>&lt;domain&gt;</code>\<code>&lt;user name&gt;</code><br>local\<code>&lt;user name&gt;</code></td><td><code>&lt;domain&gt;</code>\<code>&lt;user name&gt;</code><br>local\<code>&lt;user name</code>&gt;</td></tr><tr><td>群組</td><td><code>&lt;domain&gt;</code>\<code>&lt;group name&gt;</code><br>local\<code>&lt;group name&gt;</code></td><td><code>&lt;domain&gt;</code>\<code>&lt;group name&gt;</code><br>local\<code>&lt;group name&gt;</code></td></tr></tbody></table>

### 匯入使用者權限對應

要在 Content Migration Tool 中匯入使用者權限對應：

1. 按一下新增對應，並選取從檔案匯入。
2. 在對話視窗中，按一下匯出 CSV，以匯出包含來源站台中所有使用者和群組的 .csv 檔案。在文字編輯器中編輯產生的檔案，以為目標站台新增對應。
    
    若已有對應檔案，請跳至步驟 3。
    
    **附註：**匯出的 CSV 檔案不包括來自來源站台的網域。必須手動將網域新增到 CSV 以建立網域對應。
3. 按一下匯入對應，並選取要匯入的對應檔案。

Content Migration Tool 將在匯入檔案時驗證對應是否存在錯誤。若偵測到錯誤，必須修復 CSV 檔案中的每個錯誤，然後再次匯入。

### CSV 匯入範例

以下範例顯示了一個包含多種對應類型的 CSV 檔案。

user,local\\hwilson,companyx.lan\\henry.wilson
user,local\\jjohnson,companyx.lan\\janna.johnson
user,local\\mkim,companyx.lan\\michele.kim
user,local\\fsuzuki,companyx.lan\\fred.suzuki
user,local\\awang,companyx.lan\\alan.wang
user,local\\snguyen,companyx.lan\\susan.nguyen
user,local\\lrodriguez,companyx.lan\\laura.rodriguez
user,local\\agarcia,companyx.lan\\ashley.garcia
group,local\\All Users,companyx.lan\\All Users
group,local\\Finance Team,companyx.lan\\Finance Group
domain,dev.mycompany,prod.mycompany

匯入 CSV 時會顯示預覽視窗，其中會顯示已移除、新增或更新、未變更和忽略的對應。檢查對應變更是否正確並按一下接受。

![使用者對應新增介面，其中包含網域、使用者和群組對應選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-plan-user-import-preview.png)

成功匯入對應後，您可以編輯、刪除或變更對應順序，如步驟 2 中所述。

## 步驟 2：變更對應順序

建立權限對應後，您可以使用 Up 或 Down 選項變更順序，以決定要在移轉期間的何時加以處理。在權限對應中處理網域、使用者或群組時，系統將略過來源網域、使用者或群組的任何後續的權限對應。

在下方的範例中，`User_A` 的權限對應到 `User_B`。Content Migration Tool 將略過第二個權限對應，因為 `User_A` 已經處理。

![使用者對應介面，其中包含編輯、刪除和重新排序對應選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-plan-user-order_example.png)

在下面的範例中，第一個權限對應將所有使用者網域關聯到`prod`。Content Migration Tool 將略過第二個權限對應，因為 `User_A` 的網域已經處理。

![使用者和網域對應介面，其中包含編輯和重新排序選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-plan-user-override_example.png)

## 步驟 3：繼續執行下一步

您準備好時，請按一下 Next 以繼續進行規劃階段的[移轉計劃：移轉指令碼](https://help.tableau.com/current/server-linux/zh-tw/cmt-plan_scripts.htm)部分。

## 誰可以執行此動作

具有 Explorer 角色或更高等級角色的 Tableau 站台使用者。若要移轉內容，您必須在來源站台上擁有工作簿的**檢視**和**下載/儲存複本**功能，並在目標站台上擁有目標專案的**檢視**和**發佈**功能。有關詳情，請參閱[權限](https://help.tableau.com/current/server-linux/zh-tw/permissions.htm)。
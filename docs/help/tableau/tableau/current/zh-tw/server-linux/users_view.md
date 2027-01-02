---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f960fca291abd0082a286f289c9d728fed9e0f71e0f71efaf2c3f85d0ef2b5b9
title: 檢視、管理或移除使用者
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/users_view.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/users_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c7a175157db3bb202e21cdfbe2116b23058f609d7fda674e8e20753f12fb4a58
description: View, manage, or remove users on a Tableau Cloud site.
---
[跳至主要內容](#main-content)

# 檢視、管理或移除使用者

伺服器管理員可以管理站台使用者，例如新增和移除使用者、設定使用者所屬的群組、設定站台角色等等。伺服器管理員可在「所有站台」頁面上一次管理多個站台上的使用者。

> [!TIP]
> 
> **提示**：[管理員設定檔](https://help.tableau.com/current/server-linux/zh-tw/admin_profiles.htm)可授予非管理員使用者有關使用者和群組管理的特定功能，而無需增加其內容存取權限。

檢視和管理網站上的使用者

以伺服器管理員或具有具有足夠能力的管理員設定檔的使用者身分登入到站台，然後選取「使用者」。在此頁面上，您可以執行以下任何操作來管理使用者：

- 設定組成員身分、設定網站角色或從網站中移除使用者。如果已將網站設定為使用 SAML 單一登入，您可以設定所選使用者的驗證類型。若已為伺服器設定密碼原則和帳戶存取鎖定，則可以解除鎖定對使用者已鎖定帳戶的存取權。如果為一個或多個 [身分識別集區](https://help.tableau.com/current/server-linux/zh-tw/identity_pools.htm)設定您的伺服器，則可以新增或移除使用者。
    
    ![具有動作功能表的站台使用者清單。](/tableau/current/zh-tw/server-linux/zh-tw/Img/user_site_remove_server.png)
- 選取使用者名稱以檢視其相關詳細資料，例如使用者擁有的內容、使用者訂閱的檢視，以及使用者的帳戶設定。
    
    如果滿足以下條件 ，則使用者的 \[設定\] 頁面可用：
    
    - 使用者僅屬於網站管理員控制的網站
    - 預設設定站台管理員可以管理使用者。Tableau Server管理員可以變更站台管理員的這個存取。
    
    ![使用者個人資料，其中醒目提示動作。](/tableau/current/zh-tw/server-linux/zh-tw/Img/user_site_view_settings2.png)
    
    如果將伺服器設定為使用內部使用者管理系統（本地驗證），則可以在新增使用者之後編輯使用者的 **\[顯示名稱\]** 、 \[電子郵件\] 和 **\[密碼\]** 。如果要進行許多變更，您可能會發現從 CSV 檔匯入變更更為方便。有關詳情，請參閱[匯入使用者](https://help.tableau.com/current/server-linux/zh-tw/users_import.htm)和 [CSV 匯入檔案指導方針](https://help.tableau.com/current/server-linux/zh-tw/csvguidelines.htm)。

檢視和編輯伺服器使用者

以伺服器管理員身分登入到 Tableau Server。在網站功能表上，選取 \[管理所有網站\] ，然後選取 \[使用者\] 。

管理使用者的網站成員身分

預設情況下，伺服器與站台管理員或具有足夠功能的管理員設定檔的使用者可以在單個網站層級管理使用者。伺服器管理員還能在多個網站上管理使用者及其網站角色。您將在 \[所有網站\] 層級（伺服器層級）執行此操作。

1. 在網站功能表中，選取 **\[管理所有網站\]**，然後選取 \[使用者\]。
2. 在 \[伺服器使用者\] 頁面上，選中使用者旁邊的核取方塊，然後選取 \[動作\] \> \[網站成員身分\] 。
3. 選取一個或多個網站，並為每個網站選取一個網站角色，然後按一下 \[儲存\]。

搜尋使用者（群組或站台）

要搜尋具體使用者（或群組 或站台），請使用右上方的篩選器開關顯示搜尋框與站台角色篩選器。然後使用搜尋方塊或篩選器尋找所需使用者（或群組 或站台 ）。搜尋操作會檢查顯示名稱和使用者名屬性。

搜尋方塊支援通萬用字元（\*）。例如，搜尋 `John*` 將會返回所有以 _John_ 開頭的使用者名稱。

此外：

- 從 Tableau Server 2021.4.1 開始，可以使用含特殊字元的萬用字元（\*）搜尋包含特殊字元的名稱。例如，`sync-*` 或 `*sync-*`。
- 從 Tableau Server 2022.1.13 開始，搜尋含讀音符號的名稱時，輸入的名稱必須含準確的讀音符號才能返回相關結果。例如，要搜尋 _José_，請輸入 `José`。搜尋 `Jose` 不會返回結果。
- 從 Tableau Server 2022.3.5 開始，可以在篩選使用者名稱時將萬用字元 (\*) 與 AND 或 OR 條件結合使用。例如，搜尋 `*aw* AND John*` 會傳回使用者名稱包含 _aw_ 且名稱以 _John_ 開頭的所有使用者。
    - 請注意，萬用字元與 AND 或 OR 僅在篩選使用者名稱時可用，在篩選顯示名稱時不可用。

![按站台角色進行篩選的搜尋欄和下拉式功能表。](/tableau/current/zh-tw/server-linux/zh-tw/Img/user_view_search.png)

從網站中移除使用者

只有當使用者不擁有任何內容（例如，專案、工作簿、檢視、資料來源、集合或資料通知）時，才能移除該使用者。若試圖移除擁有內容的使用者，使用者站台角色將被設定為**未授權**，但該使用者不會被移除。

若預設的\[所有使用者\]群組在登入時啟用了\[授予網站角色\]，則必須將該使用者的內容重新指派給其他使用者或將其移除，然後才能將該使用者設定為未授權或將該使用者移除。有關登入時授予角色的詳情，請參閱[移除因為登入授與角色而受影響的使用者](https://help.tableau.com/current/server-linux/zh-tw/grant_role.htm#remove)。有關變更內容擁有權的詳細資訊，請參閱[管理內容所有權](https://help.tableau.com/current/server-linux/zh-tw/owner.htm)。[管理內容所有權](https://help.tableau.com/current/server-linux/zh-tw/owner.htm)

**附註：**在 Tableau Server 上，當管理員從網站中移除使用者（並且使用者只屬於該網站）時，還會從伺服器中刪除該使用者。

1. 以管理員或具有具有足夠功能的管理員設定檔的使用者身分登入站台，然後前往 使用者 頁面。選取要移除的一個或多個使用者，然後選取「動作」 > 「從站台移除」。
    
    ![具有動作功能表的站台使用者清單。](/tableau/current/zh-tw/server-linux/zh-tw/Img/user_site_remove_server.png)
2. 在確認對話方塊中按一下**「移除使用者」**按鈕。

從伺服器中移除使用者

只有在使用者未擁有任何內容（專案、工作簿、檢視或資料來源）的情況下，您才能移除該使用者。如果嘗試移除擁有內容的使用者，則會將使用者網站角色設定為 \[未授權\]，但不會移除使用者。

如果使用者是多個網站的成員，並擁有其中任何網站的內容，則會從使用者未擁有內容的網站中將使用者移除。使用者將仍然是他們擁有內容的網站上的成員，但被降級為 \[未授權\] 網站角色。

1. 在網站功能表中，按一下 \[管理所有網站\] ，然後按一下 \[使用者\] 。在單網站環境中，按一下 \[使用者\] 。
    
    選取要刪除的一個或多個使用者，然後按一下 \[動作\] \> \[刪除\]。
    
    ![在 Tableau Server 上移除使用者的表單。](/tableau/current/zh-tw/server-linux/zh-tw/Img/user_srvr_delete.png)
2. 在確認對話方塊中按一下 **\[刪除\]**。

變更單個網站的使用者的密碼

要變更僅隸屬單一站台之使用者密碼，請以站台管理員、伺服器管理員，或是具備足夠權限的管理設定檔使用者身分登入 Tableau Server。

1. 確保在功能表中選取了正確的網站。
2. 按一下 \[使用者\]。
3. 按一下使用者的顯示名稱。
4. 按一下 \[設定\]。
5. 按一下 \[變更密碼\] 連結，編輯密碼，然後按一下 \[儲存密碼\] 。
    
    ![按一下「使用者設定」中的「變更密碼」連結。](/tableau/current/zh-tw/server-linux/zh-tw/Img/users_change_password.png)

變更多個網站的使用者的密碼

若要變更具有多個網站成員資格的使用者的密碼，請以伺服器管理員身分登入到 Tableau Server。

1. 在網站功能表中，按一下 \[管理所有網站\]。
2. 按一下 \[使用者\]。
3. 按一下使用者的顯示名稱。
4. 按一下 \[變更密碼\] 連結，編輯密碼，然後按一下 \[儲存密碼\]。
    
    ![變更密碼的表單。](/tableau/current/zh-tw/server-linux/zh-tw/Img/users_change_password2.png)
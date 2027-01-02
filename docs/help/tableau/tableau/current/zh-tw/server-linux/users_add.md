---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 610466b690431326bb277ef8eded6f4c87678df95afe4d5d6c8d23dbda2d4d1e
title: 新增使用者到 Tableau Server
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/users_add.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/users_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 590583510a776cb008fa4a2462cad6df3defed717e08eb9359af45c5deff2d0a
description: Add users to Tableau Server one at a time or in batches.
---
[跳至主要內容](#main-content)

# 新增使用者到 Tableau Server

您可以一次向 Tableau Server 新增一個使用者，也可以成批新增。您可以將他們以未許可使用者的形式新增到伺服器，然後將他們新增到網站，並在向 Tableau Server 登記使用者時指派網站角色。或者，您可以將使用者新增到網站並同時指定其網站角色，此時使用者已經登入。

## 開始之前

- 如果您是使用 Active Directory 外部識別身分存放區來設定 Tableau Server，請參閱 [使用外部識別身分存放區進行部署中的使用者管理](https://help.tableau.com/current/server-linux/zh-tw/users_manage_ad.htm)，瞭解多個網域、網域命名、NetBIOS 和 Active Directory 使用者名稱格式會對 Tableau 使用者管理產生什麼影響。
    
    **附註**：在使用者和群組同步的情況下，使用 LDAP 識別身分存放區設定的 Tableau Server 與 Active Directory 等效。Tableau Server 中的 Active Directory 同步功能可以無縫地與正確設定的 LDAP 目錄解決方案配合使用。
- 確認您的使用者授權數和角色授權數是否足夠供使用者使用。如果您嘗試為沒有授權的站台角色新增使用者，您將會收到錯誤訊息。
- 若要將使用者授權新增至 Tableau Server 部署，請前往 [Tableau 客戶入口網站](http://customer.tableausoftware.com/)購買授權和對應的產品金鑰。購買授權後，請參閱[將容量新增到 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/capacity_add.htm)，使用新金鑰來更新伺服器。
- 以下主題將說明如何新增單獨的使用者並指派其站台角色。若要新增大量使用者，請參閱[匯入使用者](https://help.tableau.com/current/server-linux/zh-tw/users_import.htm)。

## 在伺服器層級新增使用者與在網站層級新增使用者

在單網站環境中，伺服器管理員可在 \[使用者\] 頁面上新增使用者。

![在 Tableau Cloud 上新增使用者的選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/sites_add_user_ss_list.png)

將網站新增到 Tableau Server 後，它將成為包含 \[伺服器使用者\] 頁面（每個網站中的所有伺服器使用者出現在此處）和 \[網站使用者\] 頁面的多網站伺服器。只有伺服器管理員才能存取 \[伺服器使用者\] 頁，網站管理員和伺服器管理員都可以存取 \[網站使用者\] 頁。

![Tableau Cloud 上的站台使用者。](/tableau/current/zh-tw/server-linux/zh-tw/Img/sites_add_user_siteusers.png)

只有在 \[伺服器使用者\] 頁面上，才可以將使用者分派給多個網站，從伺服器中刪除使用者，並且（如果伺服器使用的是本機身分驗證）重設使用者密碼。

![Tableau Server 使用者清單，其中包含新增使用者的選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/sites_addusers1.png)

## 將使用者新增到伺服器

新增使用者時，工作流程會根據是否為 Tableau Server 至少設定一個[身分集區](https://help.tableau.com/current/server-linux/zh-tw/identity_pools.htm)而不同。

### 沒有設定身分集區

如果沒有設定身分集區，即 Tableau Server 僅使用在安裝 Tableau Server 期間設定的使用者佈建與和驗證（也稱為初始集區（已設定 TSM）），請按照下面描述步驟新增使用者。

1. 在網站功能表中，選取 \[管理所有網站\] \> \[使用者\] ，然後按一下 \[新增使用者\] 。
    
    若要在站台中新增使用者，請選取該站台並移至 \[使用者\] 頁面。
    
    ![在 Tableau Server 上新增使用者的選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/sites_adduser_srv.png)
2. 執行以下操作之一：
    
    - 如果伺服器設定為使用**本機驗證**，請按一下 \[新使用者\] ，並輸入使用者名。對於本機驗證，避免使用者名衝突的最佳方式是為使用者名提供電子郵件地址。例如，提供 _jsmith@example.com_，而不是 _jsmith_。
        
        使用者名不區分大小寫。使用者名中不允許使用的字元包括分號 (;) 和逗號 (,)。
    - 如果伺服器設定為使用 **Active Directory 驗證**，請按一下 \[Active Directory 使用者\] 。如果要新增的使用者所屬的 Active Directory 網域與執行 Tableau Server 的網域相同，則會假定伺服器網域，並且您可以鍵入不帶網域的 AD 使用者名。
        
        附註**：**不要輸入使用者的全名；這可能會導致在匯入過程中出現錯誤。
3. 如果伺服器使用本機驗證，請提供以下資訊：
    
    - 顯示名稱 — 鍵入使用者的顯示名稱（例如，_John Smith_）。
    - 密碼 — 為使用者鍵入密碼。
    - 確認密碼 — 重新鍵入密碼。
    - 電子郵件 — 此欄位為可選，可稍後在使用者組態檔設定中新增。
    - 選定使用者為伺服器管理員：指定使用者是否應為伺服器管理員。
    - 名稱（網站成員身分）/網站角色：如果使用者不是伺服器管理員，您可以連同每個網站的網站角色一起將使用者指派給零個或多個網站。此時不必選擇站台成員身分和站台角色。如果不為新伺服器使用者指定網站成員身分和網站角色，則只會以伺服器使用者方式新增使用者，網站角色為 \[未授權\] 。有關詳情，請參閱[設定使用者的網站角色](https://help.tableau.com/current/server-linux/zh-tw/users_site_roles.htm)。
4. 按一下「建立」。
    
    ![在 Tableau Server 表單上新增使用者。](/tableau/current/zh-tw/server-linux/zh-tw/Img/sites_adduser_srv2.png)

### 已設定一個或多個身分集區

新增使用者時，如果已設定一個或多個身分集區，則必須先選擇一個身分集區或 初始集區（已設定 TSM），這是安裝 Tableau Server 期間在 TSM 中設定的使用者佈建與驗證。

1. 在站台功能表中，選取「管理所有站台」\>「使用者」，然後按一下「新增使用者」\>「建立新使用者」。
    
    若要在站台中新增使用者，請選取該站台並移至「使用者」頁面。
    
    ![在 Tableau Server 上新增使用者的選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/sites_adduser_srv_create_new_user.png)
2. 在「新增使用者」對話方塊中選取要新增使用者的身分集區。
    
    ![從初始集區中新增使用者。](/tableau/current/zh-tw/server-linux/zh-tw/Img/sites_adduser_idpool_select.png)
3. 執行以下操作之一：
    
    - 如果將在步驟 2 中選取的身分集區設定為「LOCAL」識別身分存放區與「LOCAL」 驗證：
        
        1. 在「新建使用者」對話方塊的「使用者名稱」文字方塊中輸入一個使用者名稱。如果是本機驗證，避免使用者名衝突的最佳方式是為使用者名提供電子郵件地址。例如，提供 _jsmith@example.com_，而不是 _jsmith_。
            
            使用者名不區分大小寫。使用者名中不允許使用的字元包括分號 (;) 和逗號 (,)。
            
            ![新增使用者對話方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/sites_adduser_idpool_local_newuser.png)
        2. 輸入以下資訊：
            
            - 顯示名稱 — 鍵入使用者的顯示名稱（例如，_John Smith_）。
            - 密碼 — 為使用者鍵入密碼。
            - 確認密碼 — 重新鍵入密碼。
            - 電子郵件（選用）— 此欄位為選用欄位，可稍後在使用者設定檔設定中新增。
            - 選定的使用者為伺服器管理員：指定使用者是否應為伺服器管理員。
            - 站台角色：如果使用者不是伺服器管理員，則可以分配站台角色。此時不一定要選擇站台角色。如果不為新伺服器使用者指定站台角色，則只會以伺服器使用者方式新增使用者，站台角色為「未授權」。有關詳情，請參閱[設定使用者的網站角色](https://help.tableau.com/current/server-linux/zh-tw/users_site_roles.htm)。
        3. 完成後，按一下「建立使用者」.。
    - 如果將在步驟 2 中選擇的身分集區設定為「LOCAL」識別身分存放區與 「OIDC」 驗證：
        
        1. 在「新建使用者」對話方塊的「使用者名稱」文字方塊中輸入一個使用者名稱。如果是本機驗證，避免使用者名衝突的最佳方式是為使用者名提供電子郵件地址。例如，提供 _jsmith@example.com_，而不是 _jsmith_。
            
            使用者名不區分大小寫。使用者名中不允許使用的字元包括分號 (;) 和逗號 (,)。
            
            ![新增使用者對話方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/sites_adduser_idpool_local_newuser_ad.png)
        2. 輸入以下資訊：
            
            - 顯示名稱 — 鍵入使用者的顯示名稱（例如，_John Smith_）。
            - 密碼 — 為使用者鍵入密碼。
            - 識別碼（選用）— 鍵入要與使用者關聯的識別碼。識別碼用於身分比對之目的。有關詳情，請參閱[Tableau 中的使用者名稱和識別碼](https://help.tableau.com/current/server-linux/zh-tw/identity_pools.htm#usernames_identifiers)。
            - 電子郵件（選用）— 此欄位為選用欄位，可稍後在使用者設定檔設定中新增。
            - 站台與站台角色 — 如果使用者不是伺服器管理員，則可以為零至多個站台指派使用者，並為每個站台指派站台角色。此時不必選擇站台成員身分和站台角色。如果不為新伺服器使用者指定網站成員身分和網站角色，則只會以伺服器使用者方式新增使用者，網站角色為 \[未授權\] 。有關詳情，請參閱[設定使用者的網站角色](https://help.tableau.com/current/server-linux/zh-tw/users_site_roles.htm)。
            - 讓選定的使用者成為伺服器管理員：指定使用者是否應為伺服器管理員。
        3. 完成後，按一下「建立使用者」.。
    - 如果將在步驟 2 中選取的身分集區設定為「ACTIVE\_DIRECTORY」或者「LDAP」身分存放區：
        
        1. 輸入不帶網域的 AD 或 LDAP 使用者名稱。在此工作流程中，要從與在安裝 Tableau Server 的過程中在 TSM 中設定的 Tableau Server 相同的 Active Directory 網域中新增使用者。因此，假設使用伺服器網域，您可以鍵入不含網域的 AD 或 LDAP 使用者名稱。
            
            附註**：**不要輸入使用者的全名；這可能會導致在匯入過程中出現錯誤。
            
            ![從 Active Directory 匯入使用者。](/tableau/current/zh-tw/server-linux/zh-tw/Img/sites_adduser_idpool_ad.png)
        2. 完成後，按一下「匯入使用者」。
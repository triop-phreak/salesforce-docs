---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 47772ce3fb53fd4ad10932fea4a014ce6d4f6d55eb157f6cf1947dab18fb93d8
title: 向網站新增使用者
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/sites_addusers.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/sites_addusers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b6d9bfaacd99db23760d8f4028feac9ea9509375ec72c15a2348999025afc1d2
description: Add users to a Tableau Cloud site individually or via CSV import.
---
[跳至主要內容](#main-content)

# 向網站新增使用者

需要存取 Tableau Server 的任何人（無論是瀏覽、發佈、編輯內容還是管理網站）都必須作為使用者新增。管理員可以透過以下選項新增使用者：

- 新增本機使用者帳戶或 Active Directory 中的使用者帳戶，如本文後面所述。
    
    也可透過匯入 Active Directory 群組來新增使用者。請參閱[透過 Active Directory 建立群組](https://help.tableau.com/current/server-linux/zh-tw/groups_create_ad.htm)。
    
    對於 Linux 版 Tableau Server，所有外部目錄通訊都使用 LDAP 識別身分存放區進行設定和管理。在使用者和群組同步的情況下，設定有 LDAP  身分存放區的 Tableau Server 等同於 Active Directory。Tableau Server 中的 Active Directory 同步功能可以無縫地與正確設定的 LDAP 目錄解決方案配合使用。
- 透過您使用[CSV 匯入檔案指導方針](https://help.tableau.com/current/server-linux/zh-tw/csvguidelines.htm)建立的 CSV 檔案[匯入使用者](https://help.tableau.com/current/server-linux/zh-tw/users_import.htm)。

## 網站管理員的使用者管理存取權限

預設情況下，網站管理員能夠在網站上新增和移除使用者。在網站的 \[設定\] 頁面上，伺服器管理員可以撤銷該能力，以便只有伺服器管理員才能管理網站的使用者。

> [!TIP]
> 
> **提示**：管理員設定檔可授予非管理員使用者有關使用者和群組管理的特定功能，而無需增加其內容存取權限。

網站管理員僅在對使用者所屬的所有網站具有存取權限的情況下才能編輯現有本機使用者帳戶。舉例來說，如果使用者 1 是網站 A 和 B 的成員，則僅網站 B 的管理員無法編輯使用者 1 的全名或重設密碼。

**附註：**使用本機驗證時，如果站台管理員能夠新增和移除使用者，他們將能夠判斷使用者名稱是否設定為 Tableau Server 任何站台上的使用者

## 將本機使用者新增到網站

1. 以管理員身分登入到 Tableau Server，並在適用的情況下選取網站。
2. 選取 \[使用者\]。在「使用者」頁面上，按一下「新增使用者」，然後按一下「建立新使用者」。
    
    ![對話方塊，其中包含新增使用者或從 CSV 檔案匯入使用者的選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/users1_local.png)
3. 輸入使用者名。對於本機驗證，為使用者名使用電子郵件地址是避免使用者名衝突的最佳方法（例如，使用 _lrodriguez@example.com_ 而不是 _lrodriguez_）。
    
    ![新的使用者帳戶建立表單。](/tableau/current/zh-tw/server-linux/zh-tw/Img/users2_local.png)
    
    使用者名不區分大小寫。使用者名中不允許使用的字元包括分號 (;) 和冒號 (:)。
    
    同時在以下欄位中輸入資訊：
    
    - 顯示名稱 — 鍵入使用者的顯示名稱（例如，_Laura Rodriguez_）。
    - 密碼 — 為使用者鍵入密碼。
    - 確認密碼 — 重新鍵入密碼。
    - 電子郵件 — 此欄位為可選，可稍後在使用者組態檔設定中新增。
4. 選取一個網站角色。
    
    有關站台角色定義，請參閱[設定使用者的網站角色](https://help.tableau.com/current/server-linux/zh-tw/users_site_roles.htm)。
5. 按一下「建立使用者」。

## 將 Active Directory 使用者新增到網站

在向網站中新增使用者之後，一定要查看 [使用外部識別身分存放區進行部署中的使用者管理](https://help.tableau.com/current/server-linux/zh-tw/users_manage_ad.htm)，瞭解多個域、域命名、NetBIOS 和 Active Directory 使用者名格式會對 Tableau 使用者管理產生怎樣的影響。

1. 在站台中，按一下「使用者」，然後按一下「新增使用者」，然後按一下「Active Directory 使用者」。
    
    ![選擇如何將使用者新增至站台的對話方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/users_site_add_AD.png)
2. 輸入一個或多個使用者名（由分號分隔）。
    
    例如，_tdavis; jjohnson; hwilson_
    
    如果要新增的使用者所屬的 Active Directory 域與執行伺服器的域相同，則可以鍵入不帶域的 AD 使用者名。此時將使用伺服器所在的域。
    
    **附註：**請勿在此欄位中輸入使用者的全名；這可能會導致在匯入過程中出現錯誤。
3. 選取一個網站角色。
    
    有關站台角色定義，請參閱[設定使用者的網站角色](https://help.tableau.com/current/server-linux/zh-tw/users_site_roles.htm)。
4. 按一下 \[匯入使用者\] 。

## 移除本機使用者

1. 以管理員身分登入到 Tableau Server，選取網站，並開啟 \[使用者\] 頁面。
2. 選中使用者名旁邊的核取方塊，然後在 \[動作\] 功能表上選取 \[移除\] 。
    
    如果使用者只是當前網站的成員，並且他們不擁有任何內容，則會從伺服器中移除該使用者。
    
    如果從當前網站中移除的使用者是伺服器上其他網站的成員，則其狀態在那些網站上將保持不變。

## 相關資訊

- 您也可以在沒有網站從屬關係的情況下[新增使用者到 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/users_add.htm)。
- 在不啟動基於使用者的授權的情況下，如果將 Tableau Server 從 2018.1 之前的版本升級為版本 2018.1 或更高版本，則會對在 2018.1 之前的伺服器版本中指派有 \[Viewer（檢視者）\] 網站角色的使用者產生影響。
    
    若要瞭解詳細資料，請參閱[授權概觀](https://help.tableau.com/current/server-linux/zh-tw/license_server_overview.htm#User-based)中的 \[基於使用者的授權\] 部分，並參閱[設定使用者的網站角色](https://help.tableau.com/current/server-linux/zh-tw/users_site_roles.htm)。
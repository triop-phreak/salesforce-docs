---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dc76015dd6ece9ac147965ff8abcd2df94427e542cdbfd9121836b41338c110e
title: 透過 Active Directory 建立群組
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/groups_create_ad.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/groups_create_ad.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 028e0f2d7bf92fb4d1af9adf556ea7b4a76bdffce44b562aaddad6cc07d9dfc8
description: Import Active Directory groups to create matching groups on Tableau Server.
---
[跳至主要內容](#main-content)

# 透過 Active Directory 建立群組

您可以匯入 Active Directory (AD) 群組，以便在 Tableau Server 中建立相符群組，並為尚未在伺服器上的 Active Directory 群組的每個成員建立一個使用者。

**附註**：在使用者和群組同步的情況下，使用 LDAP 識別身分存放區設定的 Tableau Server 與 Active Directory 等效。Tableau Server 中的 Active Directory 同步功能可以無縫地與正確設定的 LDAP 目錄解決方案配合使用。

在匯入過程中將為每個使用者指派一個網站角色。如果任何要匯入的使用者在 Tableau Server 中已存在，則只有當在匯入過程中指派的網站角色為使用者提供更多伺服器存取權限時，才會應用該網站角色。匯入使用者不會降級網站角色。

## 開始前

在匯入群組之前，請檢閱[使用外部識別身分存放區進行部署中的使用者管理](https://help.tableau.com/current/server-linux/zh-tw/users_manage_ad.htm)，瞭解多個網域、網域命名、NetBIOS 和 Active Directory 使用者名格式會對 Tableau 使用者管理產生怎樣的影響。

## 從 AD 匯入以新增群組

作為將在 Tableau Server 中新增使用者群組的一部分，從 Active Directory (AD) 匯入群組。匯入群組時，首先輸入群組名稱以搜尋該群組。

預設情況下，輸入群組名稱即可讓 Tableau Server 對 AD（或 LDAP）執行萬用字元查詢（例如，\*marketing\*），以最大化搜尋結果。如果使用大型 AD（或 LDAP）身份存放區，則可能會在成功選取要匯入的群組前超時。

為幫助您節省時間並避免在匯入程序中出現可能的超時問題，請考慮使用以下方法之一搜尋群組名稱：

- **完全相符：**搜尋群組名稱最有效的方法，方法是在您輸入的字串前後加上引號 (") 輸入準確的群組名稱。例如， **“營銷”** 。
- **部分相符：**輸入群組名稱的一部分，並在輸入的字串前後加上星號 (\*)。例如，**\*ket\***。
- **開頭為：**輸入群組名稱的開頭部分，後面是一個星號 (\*)。例如，**市場\*** 。
- **結尾為：**輸入星號 (\*)，後面是群組名稱的結尾部分。例如， **\*ing** 。

**附註：** 這些方法也適用於 Tableau Server 搜尋使用者的方式。

1. 在站台中，按一下「群組」，然後按一下「新增群組」。
2. 鍵入要匯入的 Active Directory 群組的名稱，然後在產生的清單中選取該群組名稱。使用上述篩選方法之一來提高效能。
    
    若從執行伺服器的同一個 AD 網域匯入群組，可以輸入不帶網域的 AD 群組名稱。此時將使用伺服器所在的域。
    
    ![從 Active Directory 匯入群組的對話方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/import_AD_group1.png)
3. 為使用者選取最低站台角色。
    
    ![從 Active Directory 匯入群組的對話方塊，其中站台角色下拉式功能表展開，並選取站台管理員 Explorer。](/tableau/current/zh-tw/server-linux/zh-tw/Img/import_AD_group2.png)
4. (可選）選取\[登入時授予角色\]以在群組使用者登入時佈建新的站台角色和授權。有關詳情，請參閱[登入時授權](https://help.tableau.com/current/server-linux/zh-tw/grant_role.htm)。
5. 按一下「匯入」按鈕。

**附註：** 無法變更從 Active Directory 匯入的群組的名稱。只能在 Active Directory 中變更該群組名稱。
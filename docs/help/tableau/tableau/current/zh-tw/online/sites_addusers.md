---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a753f4cae2cc02038c113b7bb724560758d9a337ed134f031a3de55759827211
title: 向網站新增使用者
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/sites_addusers.md
canonical_url: https://help.tableau.com/current/online/zh-tw/sites_addusers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73d236374a0fd7f3d7a82541b6b430af1a80f8dba25e1fc2f9596c911fd37c1e
description: Add users to a Tableau Cloud site individually or via CSV import.
---
[跳至主要內容](#main-content)

# 向網站新增使用者

需要存取 Tableau Cloud 的任何人（無論是瀏覽、發佈、編輯內容還是管理網站）都必須作為使用者新增。管理員可以透過以下選項新增使用者：

- 單獨輸入使用者的使用者名稱（電子郵件地址）。
- 透過您使用[CSV 匯入檔案指導方針](https://help.tableau.com/current/online/zh-tw/csvguidelines.htm)建立的 CSV 檔案[匯入使用者](https://help.tableau.com/current/online/zh-tw/users_import.htm)。

本主題針對站台管理員，討論如何在站台層級新增使用者。對於將使用者新增至 Tableau Cloud Manager 的雲端管理員，請參閱[使用 Tableau Cloud Manager 管理使用者](https://help.tableau.com/current/online/zh-tw/cloud_manager_users.htm)。

### 新增使用者

1. 在登入 Tableau Cloud 站台時，選取 **\[使用者\]**。
2. 在使用者頁面上，按一下新增使用者，然後按一下使用使用者名稱新增使用者。
    
    ![](/tableau/current/zh-tw/online/zh-tw/Img/users_add_online.png)
3. 選取希望匯入的使用者登入 Tableau Cloud 時所使用的驗證方法。如果站台上未設定驗證，將為匯入的使用者指派具有 MFA 驗證方法的 Tableau。
    
    **附註：**在新增使用者後，隨時可以前往使用者頁面以變更使用者的驗證類型。
4. 在**輸入使用者名稱**文字方塊中，（以電子郵件地址形式）輸入使用者名稱。如果新增多個使用者，請用分號分隔每個使用者名稱。
    
    例如，_tdavis@example.com; jjohnson@example.com; hwilson@example.com_
5. 從下拉清單中選取一個站台角色，以便將該站台角色指派給您新增的所有使用者。
    
    有關站台角色定義，請參閱[設定使用者的站台角色](https://help.tableau.com/current/online/zh-tw/users_site_roles.htm)。
6. 按一下 \[新增使用者\] 。

如果新使用者的使用者名稱已經與 tableau.com 上的帳戶關聯，則此使用者需要使用此帳戶的現有電子郵件地址和密碼登入。

如果新使用者的使用者名稱尚未與 tableau.com 上的帳戶關聯，則此使用者需要提供姓名和密碼。

在使用者提供這些值之前，其在 Tableau Cloud 使用者清單中的條目將顯示電子郵件地址，前面有一個句點。例如：

`.snguyen@example.com`

使用者登入後，條目將更新為顯示全名。例如：

`Susan Nguyen`
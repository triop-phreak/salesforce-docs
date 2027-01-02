---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b64966148d046319f0b0ceee887158b8adfbd3e24a439eb66bd42cc0c79e56d
title: 將剩餘使用者新增到 Tableau Cloud
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/guides/migration/cloud_migration_part6.md
canonical_url: https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part6.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1804aea8e3229e44870b32612360f6cb8284f6340d3eeeb6936e04c9518c2583
description: 您所在的位置是 Tableau Cloud 手動移轉指南。本指南會介紹如何將少於 100 位使用者的 Tableau Server 部署手動移轉到 Tableau Cloud。
---
[跳至主要內容](#main-content)

# 將剩餘使用者新增到 Tableau Cloud

您所在的位置是 [Tableau Cloud 手動移轉指南。](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)本指南會介紹如何將少於 100 位使用者的 Tableau Server 部署手動移轉到 Tableau Cloud。

移轉所有內容並設定專案、群組和權限後，可以新增其餘（或所有）使用者。

本主題描述如何在網台內新增使用者。雲端管理員可以使用 Tableau Cloud 管理器在多個網台新增或移除使用者，以及修改其網台角色。有關詳情，請參閱[使用 Tableau Cloud Manager 管理使用者](https://help.tableau.com/current/online/zh-tw/cloud_manager_users.htm)。

## 新增使用者

新增使用者後，他們可存取內容。在新增使用者之前，請確保遵循[為移轉的使用者設定權限和內容存取權](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part5.htm)中的程序。

我們還建議在移轉到 Tableau Cloud 之前瞭解使用者站台角色。請參閱[設定使用者的站台角色](https://help.tableau.com/current/online/zh-tw/users_site_roles.htm)。

可以手動新增使用者，如下所示。若您有很多使用者，並希望使用 CSV 檔案批次匯入他們，請參閱[匯入使用者](https://help.tableau.com/current/online/zh-tw/users_import.htm)。

### 手動新增使用者

1. 在登入 Tableau Server 站台時，選取 **\[使用者\]**。
2. 在使用者頁面上，按一下新增使用者，然後按一下使用使用者名稱新增使用者。
    
    ![](/tableau/current/zh-tw/guides/migration/zh-tw/Img/users_add_online.png)
3. 選取希望匯入的使用者登入 Tableau Cloud 時所使用的驗證方法。如果站台上未設定驗證，將為匯入的使用者指派具有 MFA 驗證方法的 Tableau。
    
    **附註：**在新增使用者後，隨時可以前往使用者頁面以變更使用者的驗證類型。
4. 在**輸入使用者名稱**文字方塊中，（以電子郵件地址形式）輸入使用者名稱。如果新增多個使用者，請用分號分隔每個使用者名稱。
    
    例如，_tdavis@example.com; jjohnson@example.com; hwilson@example.com_
5. 從下拉清單中選取一個站台角色，以便將該站台角色指派給您新增的所有使用者。
    
    有關站台角色定義，請參閱[設定使用者的站台角色](https://help.tableau.com/current/online/zh-tw/users_site_roles.htm)。
6. 按一下 \[新增使用者\] 。

如果新使用者的使用者名稱已經與 tableau.com 上的帳戶關聯，則此使用者需要使用此帳戶的現有電子郵件地址和密碼登入。

如果新使用者的使用者名稱尚未與 tableau.com 上的帳戶關聯，則此使用者需要提供姓名和密碼。

在使用者提供這些值之前，其在 Tableau Server 使用者清單中的條目將顯示電子郵件地址，前面有一個句點。例如：

`.snguyen@example.com`

使用者登入後，條目將更新為顯示全名。例如：

`Susan Nguyen`

## 移轉工作流程

本指南根據移轉到 Tableau Cloud 的分步流程進行編排：

1. [規劃移轉](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part1.htm)
2. [建立和設定 Tableau Cloud 站台](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part2.htm)
3. [移轉虛擬連線](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part2-5.htm)
4. [將資料來源、工作簿和 Prep 流程移轉到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part3.htm)
5. [為 Tableau Cloud 重新建立重新整理排程](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part4.htm)
6. [為移轉的使用者設定權限和內容存取權](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part5.htm)
7. **您在這裡**：在 Tableau Cloud 中新增使用者
8. [終端使用者移轉檢查清單](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part7.htm)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f70c8b81bb9d9597d05b8176698d55309f8e16feb9da7d07601a1848d6be13f
title: 設定使用者驗證類型
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/users_set_auth_type.md
canonical_url: https://help.tableau.com/current/online/zh-tw/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9180e66b452eaa59c16ceaa9de1d70aded39634e9da4c1fabe3b4bae93355c6d
description: Set the authentication method for users on a Tableau Cloud site.
---
[跳至主要內容](#main-content)

# 設定使用者驗證類型

在 Google、OIDC、Salesforce 或啟用 SAML 的站台或 Tableau Cloud Manager (TCM) 租用戶， 站台或雲端 管理員可以指定使用者的身分驗證方法。例如，哪些使用者可以TCM使用其單一登入 (SSO) 認證存取 Tableau Cloud 或者 TCM。

可以在向 Tableau Cloud 新增使用者時指派驗證方法，也可以在之後的任何時間這樣做。

**對於 Tableau Cloud**

1. 在登入 Tableau Cloud 站台時，選取 **\[使用者\]**。
2. 在 使用者頁面中選中要向其指派變更的使用者旁邊的核取方塊。
3. 在 \[動作\] 功能表上，選取 \[驗證\] 。
    
    ![含身分驗證選項的動作功能表。](/tableau/current/zh-tw/online/zh-tw/Img/users_set_authentication.png)
4. 在「驗證」對話方塊中，選取「驗證方法」 或「具有 MFA 的 Tableau」。

**對於 TCM**

1. 登入 TCM 後，選取**「使用者」**。
2. 在「使用者」頁面，選取頁面左側的篩選圖示，然後選取「僅顯示雲端管理員」核取方塊。
3. 選取想要指派或變更其驗證類型的使用者旁的核取方塊。
4. 在「動作」 功能表上，選取「站台成員」。
5. 在「網站成員資格」對話方塊中，在「Tableau Cloud 管理器身分驗證」 下拉式選單中，選取驗證方法或「帶有 MFA 的 Tableau」。

## 說明

- 在 Tableau Cloud 中，如果站台的驗證發生變更，當使用者被指派該驗證方法時，將在「使用者」頁面的「驗證」欄位中看到一個警告符號。從 2025 年 1 月 (Tableau 2024.3) 開始，若為使用者指派設定已刪除的驗證方法，將在該使用者的「驗證」欄中看到「未定義」。
    
    **附註：**若在使用 Tableau REST API 為使用者指派驗證方法時使用了 `authSetting` 屬性而不是 `idpConfigurationId` 屬性，也可能會看到「未定義」。有關更多資訊，請參閱 Tableau REST API 說明中的[「將使用者新增至站台」](https://help.tableau.com/current/api/rest_api/zh-tw/REST/rest_api_ref_users_and_groups.htm#add_user_to_site)和[「更新使用者」](https://help.tableau.com/current/api/rest_api/zh-tw/REST/rest_api_ref_users_and_groups.htm#update_user)方法。
- 如果將使用者的驗證從 \[具有 MFA 的 Tableau\] （預設）變更為 \[Google\] ，則下次使用者登入時，使用者將被帶到您的身分識別提供者的網站以提供其認證。
- 如果使用者使用其外部身分識別提供者認證進行登入，而且您將其驗證類型變更為 \[Tableau\] ，那麼，如果使用者當前沒有 Tableau 認證，則使用者會收到 Tableau 傳送的電子郵件，其中說明了如何建立新的 Tableau 認證。
- Tableau 建議專門指定一個始終為具有 MFA 的 Tableau 驗證設定的站台管理員或雲端管理員帳戶。如果身分識別提供者出現問題，則專用的 Tableau 帳戶可確保您始終能夠存取您的站台或租用戶。
- 有關具有 MFA 的 Tableau驗證選項的詳情，請參閱[多重要素驗證和 Tableau Cloud](https://help.tableau.com/current/online/zh-tw/to_security_mfa.htm) 。
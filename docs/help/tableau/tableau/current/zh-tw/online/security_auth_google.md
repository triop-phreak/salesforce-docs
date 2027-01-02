---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23173cb615951f70d41267700dcbc2abaed3f67c12a4a4633729c78b9698e387
title: Google 驗證
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/security_auth_google.md
canonical_url: https://help.tableau.com/current/online/zh-tw/security_auth_google.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab889f8a3ebd12807f30915ce381b83e72c36a58b6e24db5ffc3392b56f4d9e8
description: Enable Google accounts for single sign-on to Tableau Cloud using OpenID Connect.
---
[跳至主要內容](#main-content)

# Google 驗證

如果組織使用 Google，則可以啟用 Tableau Cloud 或者 TCM 以使用 OpenID 連線對 Google 帳戶透過多重要素驗證 (MFA) 進行單一登入 (SSO)。Tableau 支援 Google 驗證作為驗證類型。當您啟用 Google 驗證時，系統會將使用者定向到 Google 登入頁面，以便輸入由 Google 存放並管理的認證。

## 設定驗證類型

如果組織已經使用 Google，則在 Tableau Cloud 或者 TCM 中將驗證類型設定為 Google。

**對於 Tableau Cloud**

1. 以站台管理員身分登入 Tableau Cloud。
2. 選取設定 > 驗證，按一下新增設定按鈕，然後從驗證下拉式清單中選取 Google。
    
    **附註：** 如果 Google 不在可用選項清單中，則表示站台已啟用 Google 驗證。
3. 輸入設定名稱，然後按一下「儲存變更」。
    
    ![](/tableau/current/zh-tw/online/zh-tw/Img/to_site_auth_google.png)
    
    **附註：**無法重新命名 2025 年 1 月 (Tableau 2024.3) 之前建立的設定。
4. 新增新使用者（或更新任何以前的使用者）以使用 Google 作為其設定的驗證類型。
    
    - 有關詳情，請參閱[向網站新增使用者](https://help.tableau.com/current/online/zh-tw/sites_addusers.htm)。
    - 要更新使用者的驗證方法，請參閱[設定使用者驗證類型](https://help.tableau.com/current/online/zh-tw/users_set_auth_type.htm)。

**對於 TCM**

1. 以雲端管理員身分登入 TCM。
2. 選取「設定」 > 「身分驗證」 並選取 「啟用其他身分驗證方法」核取方塊。
3. 從驗證下拉式功能表中選取「Google」。
4. 新增新使用者（或更新任何以前的使用者）以使用 Google 作為其設定的驗證類型。
    
    - 要在 TCM 中新增使用者，請參閱[使用 Tableau Cloud Manager 管理使用者](https://help.tableau.com/current/online/zh-tw/cloud_manager_users.htm)。
    - 要更新使用者的驗證方法，請參閱[設定使用者驗證類型](https://help.tableau.com/current/online/zh-tw/users_set_auth_type.htm)。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cf5b1bf8ca1d096ff74b9f76e82f81713587d2561fb1377877cdf3bacf222c6d
title: 允許已儲存的存取權杖
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/allow_saved_tokens.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/allow_saved_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ef319d9b8b9fa6f9d54d0b479bb07313c4d24d87017951b0b4591e629a756744
description: Enable users to save OAuth credentials for data sources, or manage stored credentials centrally.
---
[跳至主要內容](#main-content)

# 允許已儲存的存取權杖

針對 OAuth 設定 Tableau Server 之後，您可以決定是允許使用者管理其自己的 OAuth 認證，還是要集中管理這些認證。如果想要使用者自行管理，您需要從伺服器中啟用使用者設定檔設定。

**附註：**若您尚未設定伺服器以啟用 OAuth 資料連線，請參閱以下相關主題。

**附註**：目前與 Tableau 的 OAuth 連線不支援一次性重新整理權杖。在大多數情況下，可以將身分提供程式（例如 Okta 或 Redshift IDC）設定為使用滾動式重新整理權杖。有關詳情，請參閱提供程式的 OAuth 文件。

1. 以伺服器管理員身分登入到 Tableau Server。
2. **單網站**：按一下 \[設定\] \> \[常規\] 。
    
    **多站台**：在站台功能表中，按一下**「管理」**。選取**「所有站台」**，然後按一下「設定」 > 「一般」。
3. 在資料來源的已儲存認證區段，選取以下選項：
    
    - 讓使用者儲存資料來源的密碼（允許使用者隨資料來源一起儲存其個人認證）。
    - 讓使用者儲存資料來源的 OAuth 存取權杖
    
    ![](/tableau/current/zh-tw/server-linux/zh-tw/Img/allow_saved_tokens.png)
4. 按一下 \[Save\] （儲存）。

選中這些核取方塊之後，使用者將在其設定檔設定中看到 \[管理認證\] 部分，使用者可在該部分中為 OAuth 資料連線新增存取權杖。

![](/tableau/current/zh-tw/server-linux/zh-tw/Img/allow_saved_tokens3.png)

## 集中管理認證

或者，伺服器管理員也可以集中管理 OAuth 認證。舉例來說，如果多個使用者依據同一資料工作，或者您有資料提供商的專用使用者帳戶，則這樣做的效果很好。

若要集中管理認證，請執行以下操作：

- 清除前面過程中描述的核取方塊。
- 在發佈資料來源時編輯連線資訊。
    
    在編輯連線時，請內嵌使用 OAuth 存取權杖（而不是個人使用者名和密碼）的認證。

若未啟用儲存密碼和存取權杖的設定，則會從使用者個人資料設定中排除「管理認證」區段。

## 另請參閱

[為 Google 設定 OAuth](https://help.tableau.com/current/server-linux/zh-tw/config_oauth_google.htm)

[將 Salesforce.com OAuth 變更為已儲存的認證](https://help.tableau.com/current/server-linux/zh-tw/config_oauth_sfdc.htm)

[在 Tableau Server 上為 Snowflake 連線設定 OAuth](https://help.tableau.com/current/server-linux/zh-tw/config_oauth_snowflake.htm)

[為 Intuit QuickBooks Online 設定 OAuth](https://help.tableau.com/current/server-linux/zh-tw/config_oauth_qbo.htm)
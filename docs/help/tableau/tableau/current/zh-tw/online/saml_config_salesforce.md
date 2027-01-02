---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c1a8c59012000d91b06d468e4c31353709961cb9cab5eb0373d6a47175043132
title: 使用 Salesforce 設定 SAML
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/saml_config_salesforce.md
canonical_url: https://help.tableau.com/current/online/zh-tw/saml_config_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ae7b1fa5d45e09052abb56ecd661402b2c330bba0f6510bf5607e3990d7ae484
description: Configure Salesforce as a SAML identity provider for Tableau Cloud or TCM.
---
[跳至主要內容](#main-content)

# 使用 Salesforce 設定 SAML

如果已將 Salesforce 設定為您的 SAML 身分識別提供者 (IdP)，請使用本主題中的資訊以及 Salesforce 文件，將 Tableau Cloud 或者 Tableau Cloud 管理器 (TCM) 新增到您的單一登入應用程式。

**附註：** 

- 這些步驟可反映 theSalesforce 應用程式，並且可能會在我們不知情的情況下進行變更。若此處描述的步驟與您在 Salesforce 中看到的畫面不符，可以使用一般 [SAML 設定步驟](https://help.tableau.com/current/online/zh-tw/saml_config_site.htm#SAML)、以及 Salesforce 文件。
- 從 2022 年 2 月開始，Tableau Cloud 和 Salesforce 要求對 Salesforce 使用多重要素驗證 (MFA)。
- IdP 中的設定步驟的順序可能與您在 Tableau Cloud 或者 TCM 中看到的順序不同。

## 步驟 2：在 Tableau Cloud 或 TCM 中設定 SAML

要設定 Salesforce 應用程式，需要使用 Tableau Cloud 或 TCM SAML 設定中的資訊。

1. 以網站管理員身分登入到 Tableau Cloud 網站，並選取「設定」 >「驗證」。
2. 在驗證索引標籤上，按一下新增設定按鈕，從「驗證」下拉式清單中選取 SAML，然後輸入設定名稱。
    
    ![Tableau Cloud 站台驗證設定頁面的螢幕擷取畫面](/tableau/current/zh-tw/online/zh-tw/Img/saml_config_site3.png)
    
    **附註：**無法重新命名 2025 年 1 月 (Tableau 2024.3) 之前建立的設定。

或者，在 TCM 中執行以下操作：

1. 以雲端管理員身分登入 TCM，並選取「設定」 >「驗證」。
2. 選取「啟用其他身分驗證方法」核取方塊，然後從「驗證」下拉選單中選取 「SAML」。
3. 按一下「設定」（必需）下拉箭頭。

## 步驟 2：設定 IdP 中的「Tableau Cloud 應用程式」

若要將服務提供者與 Salesforce 組織整合，請使用實作 SAML 2.0 的外部用戶端應用程式。有關詳情，請參閱 Salesforce 說明中的[設定外部用戶端應用程式的 SAML 2.0 設定和原則](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_saml.htm&type=5)。

或者，若 Salesforce 已連線應用程式對您仍然可用，可以遵循[設定從 Salesforce 到 Tableau Cloud 的 SSO](https://help.salesforce.com/articleView?id=identity_provider_examples_tableau_online.htm&type=5)（已棄用）中描述的步驟。

## 步驟 ３：將使用者新增至啟用 SAML 的 Tableau Cloud 站台 或者 TCM

1. 完成 Salesforce 設定步驟後，請返回 Tableau Cloud 站台 或者 TCM。
2. 將在 Salesforce 應用程式設定檔指派頁面中指派的使用者新增至 Tableau Cloud 或者 TCM，方法是選取現有 Tableau Cloud 或者 TCM 使用者，或者新增要為 SAML 驗證的新使用者，以完成 SAML 設定。
    
    在新增或匯入使用者時，還要指定使用者的驗證類型。在「使用者」頁面上，可以在新增使用者後隨時變更使用者的驗證類型。有關詳情，請參閱以下內容之一：
    
    - 適用於 Tableau Cloud 的[向網站新增使用者](https://help.tableau.com/current/online/zh-tw/sites_addusers.htm)或者[匯入使用者](https://help.tableau.com/current/online/zh-tw/users_import.htm)主題
    - 適用於 TCM 的 [使用 Tableau Cloud Manager 管理使用者](https://help.tableau.com/current/online/zh-tw/cloud_manager_users.htm)主題。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 474e6977248aa599f2b6cc8176b1d5d9f009eceda42096afaf8fc099bf87723f
title: 登入 Tableau Cloud Manager
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/cloud_manager_signin.md
canonical_url: https://help.tableau.com/current/online/zh-tw/cloud_manager_signin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa248109f953fc9255db75485faefdef775851c2a2dfca4bdf32e14e878d033d
description: Sign in to Tableau Cloud Manager and navigate between sites and tenants after authenticating.
---
[跳至主要內容](#main-content)

# 登入 Tableau Cloud Manager

雲端管理員可以從 Tableau Cloud 登入頁面登入 Tableau Cloud Manager (TCM)。若您有權存取多種資源（例如站台或租用戶），則可以在進行驗證後透過站台選擇器功能表在它們之間瀏覽。您被新增為雲端管理員後，會收到一封電子郵件，其中包含存取 TCM 的連結。有關新增使用者的詳細資訊，請參閱[使用 Tableau Cloud Manager 管理使用者](https://help.tableau.com/current/online/zh-tw/cloud_manager_users.htm)。

## 登入選項和步驟

根據 Tableau Cloud Manager (TCM) 的設定方式，您將使用下列方法之一以雲端管理員身分登入（也稱為_驗證_類型）：

- **單一登入**
    
    單一登入 (SSO) 意味著 TCM 設定為使用與公司中其他應用程式相同的使用者名稱和密碼（認證）。
    
    透過 SSO，認證由協力廠商身分提供程式 (IdP) 在 Tableau 外部進行管理。登入 TCM 時，IdP 會讓 Tableau 知道您是已核准的使用者。TCM 支援透過 Google、OIDC、Salesforce 和 SAML 進行驗證。

- **具有 MFA 的 Tableau**
    
    透過 Tableau 驗證（也稱為 TableauID）啟用多重要素驗證 (MFA) 後，可以將具有 MFA 認證的 Tableau 與驗證方法結合使用，以存取 TCM。
    
    TableauID 認證由用於存取 TCM 的電子郵件地址和密碼組成。這些認證還可讓您存取 Tableau 網站上的其他內容，例如白皮書。您可以在註冊 MFA 後選擇一種驗證方式。更多資訊請參閱[註冊多重要素驗證](#mfa-register-user)。

### 如何知道 TCM 使用何種類型的認證

若 Tableau Cloud Manager (TCM) 設定為使用單一登入 (SSO) 認證，雲端管理員會通知您，並且您會使用與登入組織中其他應用程式相同的使用者名稱和密碼。

若 TCM 未設定 SSO，您可以使用具有 MFA 的 Tableau 登入。這種情況下，您會收到一封存取 TCM 的電子郵件邀請。按一下電子郵件中的連結時，可以建立密碼。該電子郵件地址和密碼將成為您的 TableauID。然後，系統會提示您註冊至少一種驗證方法，以在您每次登入時確認您的身分。

### 登入 Tableau Cloud Manager

根據驗證類型執行下列操作之一：

#### 對於 SSO

1. 在 [Tableau Cloud Manager 登入](https://cloudmanager.tableau.com/)頁面上，輸入電子郵件地址並按一下登入。
2. 輸入要存取的 Tableau Cloud Manager (TCM) 的統一資源識別碼 (URI)，然後按一下「繼續」。您會被導向到身分提供程式的登入表單，以完成驗證。
    
    URI 是 TCM 的唯一識別碼，會在驗證後出現在 URL 中。例如，https://**cloudmanageruri**.cloudmanager.tableau.com。若要快速重新導向到 TCM 並進行驗證，請將 URL 加入書籤。
    
    **附註：**若您不記得 Cloud Manager URI，請按一下「忘記 URI」，然後按照說明驗證您的電子郵件地址。五分鐘內只能發出一個驗證碼。若您沒有看到電子郵件，請檢查垃圾郵件資料夾中是否有來自 Tableau 的訊息。正確輸入驗證碼至關重要，因為多次錯誤的嘗試會導致驗證碼過期。驗證後，您會被重新導向到一個清單，其中會顯示與您的使用者名稱關聯的 TCM 和站台。30 天內您無需在此用戶端再次驗證您的電子郵件地址。

#### 對於具有 MFA 的 Tableau

1. 在 [Tableau Cloud Manager 登入](https://cloudmanager.tableau.com/)頁面上，輸入電子郵件地址和密碼，然後按一下登入。
2. 輸入要存取的 Tableau Cloud Manager (TCM) 的統一資源識別碼 (URI)，然後按一下「繼續」。
3. 輸入密碼然後再次按一下「登入」。
4. 若要完成登入過程，請依照 Tableau Cloud 提示使用您在 MFA 註冊期間選擇的方法驗證您的身分。
    
    - 若您是首次登入 TCM 或註冊 MFA，請參閱[註冊多重要素驗證](#mfa-register-user)。
    - 若您在登入 TCM 時僅註冊了一種驗證方法（內建驗證器、安全性金鑰或復原代碼），系統會提示您註冊其他備份驗證方法。

### 登出

若要登出，請在任意頁面的右上角中選取您的顯示名稱，然後選取「登出」。

![](/tableau/current/zh-tw/online/zh-tw/Img/to_signout.png)

若 Tableau Cloud Manager (TCM) 使用單一登入且您沒有看到登出選項，請關閉瀏覽器索引標籤或視窗。若 TCM 和管理公司使用者資訊的身分提供程式未設定為支援單一登出，則不會顯示登出連結。

## 記住您的登入認證

若想讓 Tableau Cloud 記住您的使用者名稱，請在登入頁面上選取「記住我」。這會在您下次登入時填入您的使用者名稱，但您仍然需要輸入密碼。

對於 SSO 驗證，Tableau 會記住您的使用者名稱，並設定預設 Tableau Cloud Manager (TCM)。您再次登入時，會填入您的使用者名稱，並且您會被重新導向到 IdP 進行驗證，而不會提示您輸入 Cloud Manager URI。

在這兩種情境下，若出現以下情況，預設 TCM 會被取代：

- 您登入不同的 TCM，並再次選取「記住我」。
- 您使用深層連結（指向特定頁面的 URL）來存取 Tableau Cloud，並在登入該 TCM 時選取「記住我」。

要讓 Tableau Cloud 忘記您的使用者資訊，請清除 Web 瀏覽器的 Cookie。

## 註冊多重要素驗證

為協助確保帳戶安全性，多重要素驗證 (MFA) 是所有 Tableau Cloud 帳戶必需的安全性措施。啟用 MFA 後，必須註冊至少一種驗證方法，以便在每次登入 Tableau Cloud Manager 時確認身分。

MFA 是一種安全的帳戶驗證方法，要求您在登入 Tableau Cloud 時提供兩種或多種驗證資訊（也稱為「要素」）來證明您的身分。第一個要素是您用於登入 Tableau Cloud 的使用者名稱和密碼（即您的 TableauID 認證）。其他要素是由驗證器應用程式產生的程式碼，例如 Salesforce Authenticator 或協力廠商以時間為基礎的一次性密碼 (TOTP) 應用程式。

若要比較支援的驗證方法並檢閱使用要求，請參閱 Salesforce 說明中的[多重要素驗證的驗證方法](https://help.salesforce.com/articleView?id=sf.mfa_supported_verification_methods.htm)。

重要資訊：

- 大多數情況下，Tableau Cloud 的驗證方法是您必須在行動電話上安裝的行動驗證器應用程式。
- 僅在註冊初始驗證方法集後，才可以使用復原程式碼選項。

註冊 MFA：

1. 使用您的使用者名稱和密碼登入 Tableau Cloud Manager。系統會提示您註冊 MFA。
2. 選取驗證方法。
    
    例如，按一下 Salesforce Authenticator。
    
    ![](/tableau/current/zh-tw/online/zh-tw/Img/mfa_methods_prompt.png)
3. 依照對話方塊中的步驟將選取的驗證方法與您的 Tableau Cloud 帳戶關聯。
    
    例如，若您在步驟 2 中選取了 Salesforce Authenticator 應用程式，系統會提示您執行下列操作：
    
    1. 在 iOS 或 Android 行動裝置上，從 App Store 或 Google Play 下載並安裝免費的 Salesforce Authenticator 應用程式。
    2. 在行動裝置上，應用程式安裝完成後，開啟該應用程式，並點選新增帳戶。
    3. 在 Tableau Cloud 中，在對話方塊中輸入應用程式中的雙字片語，然後按一下「連線」。
        
        ![](/tableau/current/zh-tw/online/zh-tw/Img/mfa_methods_sfauth_prompt.png)
4. 要完成登入過程，Tableau Cloud 會提示您透過行動裝置上的驗證器應用程式核准登入請求。接受請求後會驗證您的身分。然後，您會被重新導向到 Tableau Cloud Manager。
    
    例如，若使用 Salesforce Authenticator 驗證方法，請執行以下操作：
    
    1. Tableau Cloud 顯示以下提示時，請回應行動裝置上的推播通知。
        
        ![](/tableau/current/zh-tw/online/zh-tw/Img/mfa_desktop_prompt.png)
    2. 在 Salesforce Authenticator 應用程式中，驗證請求的詳細資料是否正確。
    3. 點選核准。您會被重新導向到 Tableau Cloud Manager。
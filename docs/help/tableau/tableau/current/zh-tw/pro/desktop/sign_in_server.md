---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6443ce2853f6de25fb303a788372bd56f300365e7ad691e18f7a8bf2e1b1b76f
title: 登入 Tableau Server 或 Tableau Online
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/sign_in_server.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/sign_in_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0f977061d4ad5ddad3150ce2841f00a8cfa25af2400970104ca9dcc52843f6f
description: Sign in to Tableau Server or Tableau Cloud from Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 從 Tableau Desktop 登入至 Tableau Server 或 Tableau Cloud

若要存取 Tableau Server 或 Tableau Cloud 上的內容，必須登入。

**附註：** 無法使用 Tableau Desktop 免費版登入 Tableau Server 或 Tableau Cloud。有關 Free Edition 的詳情，請參閱 [Tableau Desktop Public Edition、Free Edition 和 Professional Edition 功能比較](https://help.tableau.com/current/pro/desktop/zh-tw/desktop_comparison.htm "有關 Desktop 版本的說明主題連結")。

## 從 Tableau Desktop 登入

> [!TIP]
> 
> **提示**：**「伺服器」**功能表適用於 Tableau Cloud 和 Tableau Server。

### 從 Tableau Desktop 登入 Tableau Cloud

1. 在 Tableau Desktop 中，選取 **\[伺服器\]** \> **\[登入\]** 。按一下左下角的 **\[Tableau Cloud\]**。
    
    ![Tableau Server 登入視窗，其中包含伺服器位址、使用者名稱和密碼欄位。開啟「快速連線」下拉式功能表，並突出顯示伺服器位址。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/online_quickconnect.png)
2. 若站台設定為使用 Tableau 驗證，請輸入用於 Tableau Cloud 的使用者名稱（電子郵件地址）和密碼，然後按一下登入。
    
    如果使用 Tableau 身分驗證啟用多重要素驗證 (MFA)，系統會提示您使用在 MFA 註冊過程中選擇的驗證方式來驗證身份。驗證身分後，系統會將您重新導向到您的網站。
    
    **附註：** 
    
    - 若您是第一次登入 Tableau Cloud 或登錄 MFA，請參閱[登錄多因素驗證](https://help.tableau.com/current/online/zh-tw/to_signin.htm#mfa_register_user)。
    - 必須執行 Tableau Desktop 2021.1 及更高版本才能將 MFA 用於 Tableau 驗證。
    - 無法從 Tableau Desktop 登入 Tableau Cloud Manager (TCM)。
3. 如果您能夠存取多個網站，請選取要使用的網站。
    
    ![Tableau Cloud 登入頁面，包含使用者名稱、用於站台選取的下拉式功能表和登入按鈕。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/online_signin.png)

### 從 Tableau Desktop 登入到 Tableau Server

1. 在 Tableau Desktop 中，選取 \[伺服器\] \> \[登入\] 。輸入 Tableau server 的名稱或地址，然後按一下 \[連線\]。
    
    ![包含伺服器位址欄位、連線按鈕和取消按鈕的 Tableau Server 登入視窗](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/desktopserversignin.png)
2. 執行以下動作之一，具體取決於 Tableau Server 是否設定為[身份集區](https://help.tableau.com/current/server-linux/zh-tw/identity_pools.htm)：
    
    - 輸入您的使用者名和密碼，然後按一下 \[登入\] 如果您能夠存取多個網站，請選取要使用的網站。您也可以輸入網站的名稱，然後進行搜尋。
        
        ![Tableau 登入螢幕，包含使用者名稱和密碼欄位。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/idpools_no_landing_page.png)
    - 在 Tableau Server 登陸頁面上，選取適用的登入選項，輸入使用者名稱和密碼，然後點一下「登入」。
        
        ![Tableau 登入著陸頁面，為總承包商和顧問提供單獨的登入選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/idpools_landing_page.png)

## 使 Tableau Desktop 自動保持連線到 Tableau Cloud 或 Tableau Server

如果您未登出，則連線到 Tableau Cloud 或 Tableau Server 時，Tableau Desktop 會在會話之間使您保持登入狀態。下一次啟動 Tableau Desktop 時，您會自動登入到最新的連線。您可以輕鬆切換到其他可用伺服器和網站連線。

您可以在兩個地方檢視您所登入到的伺服器以及您的登入身分：

- **\[伺服器\]** 功能表顯示您所登入到的伺服器和網站。登出（使用者名稱）會顯示您登入的身分。
    
    ![顯示用於開啟工作簿、發佈資料、登出等選項的 Tableau Server 功能表。該功能表還顯示使用者目前的登入狀態。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/qs_connecteddesktop_2.png)
- 狀態列也提供了此資訊。將游標暫留在使用者名上可檢視當前伺服器和網站。

### 切換伺服器，切換網站

若要切換伺服器，請在 \[伺服器\] 功能表上按一下 \[登入到其他伺服器\] ，然後輸入伺服器名稱和您的登入認證。

如果您能夠存取多個網站，請在 \[伺服器\] 功能表中按一下 \[登入到其他網站\] 。此選項僅適用於 Tableau Server 站台。

![顯示登入 Tableau 伺服器使用者的視窗，提供登入另一台伺服器或登出的選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/qs_connecteddesktop_3.png)

### 登出或清除所有儲存的連線

當您登入到伺服器和網站時，Tableau Desktop 會在安全權杖中存儲您的認證，此權杖會記住您的連線。採用此權杖後，您可以直接存取伺服器，而不必登入。

按一下 \[伺服器\] > \[登出\] 以清除當前連線的登入認證。若要移除所有現有伺服器連線，請按一下 \[說明\] > \[設定和效能\] > \[清除已儲存的伺服器登入\] 。

![顯示清除已儲存的伺服器登入和停用自動產品更新選項的功能表。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/qs_connecteddesktop_4.png)

如果從來沒有想要儲存伺服器登入，則 Tableau Server 管理員可以變更伺服器設定以便不允許連線的用戶端。請附註：，此設定還會影響其他 Tableau 用戶端，如 Tableau Mobile。有關詳情，請參閱 Tableau Server 說明中的[已連線裝置的驗證](https://help.tableau.com/current/server/zh-tw/help.htm#devices_connected_credentials.htm)。

### 疑難排解

#### 伺服器的憑證不受信任錯誤

使用 Tableau 認證 (TableauID) 從 Tableau Desktop 登入 Tableau Cloud 時，可能會出現下列錯誤：

「_伺服器的憑證不受信任。」_

本機網路未設定為允許存取所需的 Tableau Cloud 網域時，可能會出現此問題。若要解決此問題，請聯絡您的站台管理員，將網路設定為允許存取 Tableau Cloud 瀏覽器所需的網域。有關必要網域的完整清單，請參閱 Tableau Desktop 和 Tableau Prep 部署指南中的 [所需的位址、Proxy 和連接埠](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_proxy.htm)。

## 從 Tableau Desktop 中切換使用者帳戶（僅限 Kerberos 驗證）

如果您的組織將 Tableau Desktop 與 Kerberos 驗證結合使用，並且驗證未成功，則會提示您提供使用者名和密碼。若要為測試目的以其他使用者身分登入，請完成這些步驟：

1. 在 \[伺服器\] 功能表上，選取 \[切換使用者\] 。
    
    ![Tableau Server 功能表，突出顯示「切換使用者」選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/examples_tableauserver5.png)
2. 在 Tableau Server 的 \[登入\] 對話方塊中，提供新的使用者名和密碼。

若要稍後使用您的正常認證登入，請選取 \[伺服器\] \> \[**切換到自己**\] 。

![Tableau Server 功能表，突出顯示「切換到自己」選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/examples_tableauserver4.png)

## 直接登入 Tableau Cloud 或 Tableau Server

從瀏覽器中存取 Tableau Cloud 或 Tableau Server 站台的方式可能因組織的設定而異。可能需要轉到站台或伺服器的 URL（例如 online.tableau.com 或 https://mytableauserver），或者可能擁有單一登入服務。

### 在瀏覽器中使用另一個使用者帳戶登入

如果已登入到錯誤的帳戶，您可以切換到另一個帳戶。

1. 按一下頁面右上角使用者功能表上的 \[登出\] 。
    
    ![登出選項](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/useracct_menus.png)
    
    **附註：**如果在 Tableau Server 使用者功能表上未看到 \[登出\] 命令，您必須使用組織的外部身分識別提供者 (IdP) 提供的登出介面。有關詳情，請與管理員聯絡。
2. 鍵入您的使用者名和密碼，然後按一下 \[登入\]
    
    ![Tableau Public 登入螢幕。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/sign_in.png)

### 在瀏覽器中登入到特定網站（僅限 Tableau Server）

如果您是多個網站的成員，則在您登入到伺服器時，會提示您選取網站。按一下可見的網站名稱或搜尋名稱以從相符的網站清單中進行選取。

![Tableau 站台搜尋。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/site_login_1.png)

目前網站的名稱會顯示在網站選擇器上。

![網站功能表中顯示的網站名稱](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/site_menu_user_ex.png)
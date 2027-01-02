---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77303a2b5f321a09fd334385785571146d9c39cdf433f6d7d44a9cd50fed5a76
title: 使用 Web 介面安裝 RMT 伺服器
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/rmt-admin-master-install.md
canonical_url: https://help.tableau.com/current/server/zh-tw/rmt-admin-master-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b550e04345aabf3653e95562da250fd68c22df97bf5d1c54469a72818961784
description: Install the RMT Server using the web interface on Windows.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 使用 Web 介面安裝 RMT 伺服器

Resource Monitoring Tool 伺服器（RMT 伺服器）會主控使用者與其互動的 Web 應用程式。也會執行大部分的背景處理工作，以彙整和監視代理程式傳來的資料。RMT 伺服器必須安裝在專用硬體上。

目前僅 Windows 安裝支援透過 Web 介面安裝。如果您要在 Linux 安裝，請參閱[使用命令列安裝 RMT 伺服器](https://help.tableau.com/current/server/zh-tw/rmt-admin-master-install-cli.htm)

**附註**：從版本 2025.3.4 開始，Windows 安裝程式的更新略為變更了安裝工作流程。

**要安裝 RMT 伺服器：**

安裝 RMT 伺服器有三個主要步驟：

- 安裝伺服器軟體
- 設定 RMT 伺服器
- 建立新環境。

詳細的逐步過程描述如下：

1. **安裝伺服器軟體：**
    1. 執行 RMT 伺服器安裝程式。
    2. 詳閱 EULA 之後，選取 I agree to the license terms and conditions，再按一下 Install。
        
        **附註：**如果您打算安裝到非預設位置，請使用[安裝至非預設位置](#Installi)中提供的準則。預設位置為 **C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\**。
    3. 如果開啟「使用者帳戶控制」對話方塊，請按一下 Yes 以允許安裝程式進行變更。
    4. RMT 伺服器安裝程式第一步會先安裝特定的必要條件。必要條件包括 RabbitMQ、Erlang 及 PostgreSQL 資料庫。PostgreSQL 資料庫用於儲存從 Tableau Server 收集的使用情況資料。然後將繼續安裝 RMT 伺服器。
    5. 在安裝結束時，會開啟「**Server Configuration**」網頁。
2. **設定 RMT 伺服器:**
    1. 頁面應已完成填寫。如有必要，請對數值做出更新。
        
        **附註**請記下**主機名稱**。用於存取 RMT 伺服器的 Web 介面會使用此格式：_https://<主機名稱>_。
    2. 預設情況下，Resource Monitoring Tool 會將自我簽署憑證用於與 RMT 伺服器的 HTTPS 通訊。若要使用您自己的憑證，請將指紋值替換為您要使用之憑證的指紋值。如果您想要求安全的 HTTPS 通訊，請勾選 Require HTTPS 選項。
        
        勾選 Require HTTPS 選項還需要選擇憑證模式，並提供必要的其他詳情。主要有三種選擇：
        
        1. **預設值：**此模式使用安裝程式提供的預設自我簽署憑證。
        2. **本機**：此模式允許您在 Resource Monitoring Tool **/config** 資料夾中指定檔案型憑證。選擇 「**本機**」模式 後，「 **憑證名稱**」欄位會變為可用。列出的選項將對應於位於 /**config** 資料夾中的憑證檔群組。
        3. **儲存**：此模式允許您在 Windows 憑證儲存區中輸入憑證的指紋。
            
            只有在選擇的憑證需要密碼時，才使用「**密碼**」欄位。
    3. 按一下 **Test Server Configuration** 測試伺服器設定。
        
        **附註：**如果您看到下列錯誤，請使用 [SSL 憑證錯誤疑難排解](https://help.tableau.com/current/server/zh-tw/rmt-troubleshoot-ssl-certificate.htm)主題中提供的指示：  
        _憑證不包括可存取的私密金鑰_
    4. **「密碼」**區段可讓您設定要套用到使用者帳戶的密碼要求，此要求會套用在您稍後建立的管理使用者帳戶。
    5. 在**身份驗證**區段，您以設定工作階段的逾時期間。如果使用者在設定的逾時期間內未存取工作階段，則工作階段將到期，需要再次登入。預設情況下，其設定為 240 分鐘。還可以啟用**「滑動期限」**選項以在逾時期間內存取工作階段時重設逾時期間。
    6. 按一下 Save and Restart Server。
        
        **附註：**如果您看到下列錯誤，請使用 [SSL 憑證錯誤疑難排解](https://help.tableau.com/current/server/zh-tw/rmt-troubleshoot-ssl-certificate.htm)主題中提供的指示：  
        _憑證不包括可存取的私密金鑰_
    7. 當伺服器重新啟動時，系統會提示您建立管理使用者和密碼。
    8. 使用上個步驟中建立的管理憑證登入後，Resource Monitoring Tool您會看到一則訊息指出尚未建立任何環境。按一下 **Add an environment** 即可設定新環境。
3. **建立新環境:**
    1. 建立新環境：填入環境的詳細資訊，例如名稱和識別碼。Tableau Server REST API 和 Tableau Server 存放庫組態會用於與 Tableau Server 進行通訊。Tableau Server 存放庫為選用組態，但也是存取 Tableau Server 的首選方法。
        
        RMT 連線到 Tableau Server 存放庫時，可以選擇設定安全的加密連線。為在 RMT 和 Tableau Server 存放庫資料庫之間使用 SSL 連線，必須將 Tableau Server 設定為使用 SSL。有關詳情，請參閱[針對內部 Postgres 通訊設定 SSL](https://help.tableau.com/current/server/zh-tw/ssl_config_postgres.htm)。
    2. Tableau 存放庫設定：
        
        在 Tableau Repository Configuration 區段中：
        
        1. 在 SSL Mode 下拉式方塊中，選取 Prefer SSL 或 Require SSL 設定與 Tableau 存放庫的 SSL 連線。選擇 Disable 意味著 SSL 永遠不會用於建立 Tableau Server 存放庫連線。
            
            在 Prefer SSL 模式下，Resource Monitoring Tool 會在第一次嘗試中使用 SSL，若失敗，則隨後會嘗試非加密連線。
            
            在 Require SSL 模式下，若 SSL 連線失敗，則與 Tableau Server 存放庫的連線會完全失敗。在這種情況下，Tableau Server REST API 連線會用於與 Tableau Server 進行通訊。
        2. 可以選擇提供 Tableau Server 產生的指紋，或將 **server.crt** 檔案複製到 Resource Monitoring Tool 主要伺服器電腦。若選擇複製憑證檔案，則不必提供指紋。有關詳情，請參閱[設定 Postgres SSL 以允許從用戶端直接連線](https://help.tableau.com/current/server/zh-tw/ssl_config_direct_cx.htm)。
4. 按一下 **Save**。您會看到頁面新增了 **Agent Configuration** 的區塊。此區塊可用於下載安裝和設定代理程式所需的啟動程式檔案。
    
    > [!IMPORTANT]
    > 
    > **附註：**如果對環境組態做出任何更新，您必須先按一下**「儲存」**再下載啟動程式檔案。
    
    ![表單，其中包含輸入 Tableau 伺服器和代理程式設定的欄位。](/tableau/current/zh-tw/server/zh-tw/Img/rmt-new-envrionment-agent-bootstrap.png)

## 安裝至非預設位置

### RMT 伺服器

Tableau 建議使用 _\\Tableau\\Tableau Resource Monitoring Tool_ 作為安裝 RMT 伺服器的位置。非預設位置範例：**D:\\Tableau\\Tableau Resource Monitoring Tool**。

**若要在安裝 2025.3.4 或更高版本時選擇非預設位置，請依照下列步驟動作：**

1. 執行 RMT 伺服器安裝程式。
2. 在「歡迎使用」頁面上，選擇**「選項」**。
3. 在**「安裝選項」**底下的**「安裝位置」**欄位中輸入位置。
4. 如[使用 Web 介面安裝 RMT 伺服器](#InstallMaster)中所述，繼續執行安裝步驟 2。

**在 2025.3.4 之前的安裝版本中，若要選擇非預設安裝位置，請依照下列步驟動作：**

1. 執行 RMT 伺服器安裝程式。
2. 在 EULA 頁面上，選擇**「自訂」**。
3. 在**「安裝選項」**底下的**「安裝位置」**欄位中輸入位置。
4. 如[使用 Web 介面安裝 RMT 伺服器](#InstallMaster)中所述，繼續執行安裝步驟 2。

## 誰可以執行此動作

如要安裝 Resource Monitoring Tool，您必須具備以下所有條件：

- 在您安裝 Resource Monitoring Tool 的電腦上有管理員權限。
- Tableau Server 管理員站台角色。
- Resource Monitoring Tool 管理員帳戶。

## 後續步驟

[使用 Web 介面安裝代理程式](https://help.tableau.com/current/server/zh-tw/rmt-admin-agent-install.htm)
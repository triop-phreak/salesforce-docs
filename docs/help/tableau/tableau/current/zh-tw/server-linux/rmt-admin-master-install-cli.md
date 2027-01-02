---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21284906defcafb45003052d7b1b3846da760ed18dfd58e098ab55000be66c13
title: 使用命令列安裝 RMT 伺服器
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-admin-master-install-cli.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-admin-master-install-cli.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d3dabd8acb78e7e410e6554dcb5cafc0a93e76ca48c62ff9fe72913cd177c80
description: Install the RMT Server using the command line on Windows or Linux.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 使用命令列安裝 RMT 伺服器

Resource Monitoring Tool 伺服器（RMT 伺服器）託管使用者與其互動的 Web 應用程式。也會執行大部分的背景處理工作，以彙整和監視代理程式傳來的資料。RMT 伺服器必須安裝在專用硬體上。

本主題介紹使用命令列安裝 RMT 伺服器的步驟。Windows 和 Linux 作業系統都支援命令列安裝。

為了致力於符合本公司平等的價值觀，我們盡可能變更了非包容性術語。由於在某些地方變更術語可能會導致重大變化，所以我們保留現有術語。因此，可能會繼續在 CLI 命令和選項、安裝文件夾、組態檔和其他執行個體中看到這些術語。有關詳情，請參閱[關於 Tableau 說明](https://help.tableau.com/current/tableau/zh-tw/about-tableau-help.htm)。

**要安裝 RMT 伺服器：**

1. **安裝 RMT 伺服器：**
    
    1. 下載 rpm 或 .deb RMT 伺服器安裝程式，將其儲存到您可以從計畫安裝 RMT 伺服器的電腦上存取的位置。
    2. 以具有 sudo 存取權限的使用者身分，登入要安裝 RMT 伺服器的電腦。
    3. 執行以下命令以安裝 RMT 伺服器，其中 <version> 的格式為 major-minor-maintenance：
        
        對於包括 CentOS 的類 RHEL 發行版：
        
        `sudo yum install <pathtormtserverinstaller>/Tabrmt-Master-x86_64-<version>.rpm`
        
        對於 Ubuntu 發行版：
        
        `sudo apt install ./<pathtormtserverinstaller>/Tabrmt-Master-amd_64-<version>.deb`
    
    這會安裝封包，必要條件包括 RabbitMQ、Erlang 和 PostgreSQL 資料庫。PostgreSQL 資料庫用於儲存從 Tableau Server 收集的使用情況資料。接著它才會繼續安裝 RMT 伺服器。
2. **初始化 RMT 伺服器：**
    
    初始化 RMT 伺服器時，您必須明確接受使用者授權合約 (EULA)。還可以選擇指定非預設設定。要使用預設設定初始化 RMT 伺服器，請執行以下命令：
    
    sudo /opt/tableau/tabrmt/master/install-scripts/initialize-rmt-master --accepteula
    
    可以在 `/opt/tableau/tabrmt/master/docs` 資料夾中找到使用者授權合約。
    
    從版本 2023.1 開始，可以指定 RMT 使用的自訂執行方式帳戶，以及其他設定選項。預設情況下，RMT 會建立並使用名為 `rmt-master` 的帳戶執行。要指定 RMT 伺服器使用的自訂執行方式帳戶，請包含 `--unprivileged-user` 執行初始化指令碼時的選項。有關 `initialize-rmt-master` 指令碼所有可用切換的詳情，請參閱 [RMT 伺服器初始化指令碼選項](https://help.tableau.com/current/server-linux/zh-tw/rmt-install-init-server-opts.htm#RMTServerInitOpts)。
3. **設定 RMT 伺服器:**
    1. 以`tabrmt-master`使用者身分執行以下命令：
        
        `sudo su --login tabrmt-master`
        
        `rmtadmin master-setup [options]`
        
        設定選項可以透過命令提示（組態檔）提供。如果未提供選項，除了管理員密碼外，將套用預設值。會將管理員使用者名稱設定為 admin，會提示您提供密碼。
        
        包括所需的密碼參數的範例命令：
        
        `rmtadmin master-setup --admin-username=<name of the administrator user> --admin-password=<administrator user password>`
        
        下表列出了用於設定 RMT 伺服器的條件和一些常用選項。有關設定選項的完整清單，請參閱 [rmtadmin 命令列公用程式](https://help.tableau.com/current/server-linux/zh-tw/rmt-admin-cmdline.htm)。
        
        **附註：**需要 HTTPS 選項可確保 RMT 伺服器和使用者之間的安全通訊。當您需要 HTTPS 進行通訊時，還必須為這些通訊使用的憑證選擇一種模式。以下表格包括各種選項。若要深入瞭解有關這些模式和憑證，請參閱[SSL 憑證模式和要求](https://help.tableau.com/current/server-linux/zh-tw/rmt-admin-installation.htm#SSL-Linux)
        
        <table class="simple-table"><colgroup><col><col><col><col></colgroup><thead><tr><th>選項</th><th>是否為必要項目？</th><th><p>預設值</p></th><th>描述</th></tr></thead><tbody><tr><td>admin-password</td><td><p>是</p><p>密碼可以在命令列中提供，也可以提供包含密碼的檔案以供使用。若兩者均未提供，系統會提示您輸入密碼。</p></td><td>不適用</td><td>管理員使用者的密碼。</td></tr><tr><td>admin-password-file</td><td><p>否</p><p>密碼可以在命令列中提供，也可以提供包含密碼的檔案以供使用。若兩者均未提供，系統會提示您輸入密碼。</p></td><td>不適用</td><td><p>管理員使用者的密碼儲存的檔案。</p><p class="note"><b>附註：</b><code>tabrmt-master</code> 使用者必須有此檔案存取權。</p></td></tr><tr><td>admin-username</td><td>否</td><td>admin</td><td>管理員使用者的使用者名稱。</td></tr><tr><td>http-port</td><td>否</td><td>80</td><td>&nbsp;</td></tr><tr><td>require-https</td><td>否</td><td>True</td><td>將 HTTP 流量重新導向 HTTPS。</td></tr><tr><td>https-certificate-mode</td><td>否</td><td><p><b>「Default」</b></p><p>可用選項：</p><p>預設值</p><p>本機</p></td><td><p>為 HTTPS 憑證執行的憑證類型搜尋。</p><p><b>預設值：</b>此模式使用安裝程式提供的預設自我簽署憑證。</p><p><b>本機：</b>允許您指定 <i>/var/opt/tableau/tabrmt/master/config</i> 資料夾中檔案型的憑證。</p></td></tr><tr><td>https-certificate-local-name</td><td><p>否</p><p>附註：若未指定，<span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>會使用自我簽署憑證進行安裝，並將使用該憑證進行 HTTPS 通訊。</p></td><td>Null</td><td>不含副檔名的 HTTPS 憑證檔案的名稱。</td></tr><tr><td>https-certificate-local-password</td><td>否</td><td>Null</td><td>HTTPS 憑證的密碼。</td></tr><tr><td>https-certificate-local-password-file</td><td>否</td><td>Null</td><td>包含 HTTPS 憑證密碼的檔案路徑。</td></tr></tbody></table>
4. **建立環境：**
    
    1. 執行以下命令即可建立環境:
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
        
        使用此命令可用的選項設定環境。以下是一些需要考量的關鍵組態選項：
        
        - Tableau Server REST API 和 Tableau Server 存放庫組態會用於與 Tableau Server 進行通訊。Tableau Server 存放庫為選用組態，但也是存取 Tableau Server 的首選方法。
        - RMT 連線到 Tableau Server 存放庫時，可以選擇設定安全的加密連線。為在 RMT 和 Tableau Server 存放庫資料庫之間使用 SSL 連線，必須將 Tableau Server 設定為使用 SSL。有關詳情，請參閱[針對內部 Postgres 通訊設定 SSL](https://help.tableau.com/current/server-linux/zh-tw/ssl_config_postgres.htm)。
        
        下表列出了一些常用選項。有關選項的完整清單，請參閱 [rmtadmin 命令列公用程式](https://help.tableau.com/current/server-linux/zh-tw/rmt-admin-cmdline.htm)。
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>選項</th><th>是否為必要項目？</th><th>預設值</th><th>描述</th></tr></thead><tbody><tr><td>--name</td><td>是</td><td>不適用</td><td>環境的名稱。</td></tr><tr><td>--gateway-url</td><td><p>是</p><p>&nbsp;</p></td><td>不適用</td><td><p>用於存取 Tableau Server 閘道的 URL。</p></td></tr><tr><td>--version</td><td>是</td><td>不適用</td><td>此環境將監控的 Tableau Server 版本。</td></tr><tr><td>--api-username</td><td>否</td><td>Null</td><td>用於連接 Tableau Server API 的帳戶使用者名稱。使用者帳戶應該是可以存取所有 Tableau Server 網站的 Tableau Server 管理員。</td></tr><tr><td>--api-password</td><td><p>否</p><p>（如果指定 Tableau API 使用者名稱，則需提供密碼，或指定檔案路徑和具有密碼的檔案）</p></td><td><p>Null</p></td><td><p>用來連接 Tableau Server API 的 Tableau Server API 使用者帳戶密碼。</p></td></tr><tr><td>--admin-password-file</td><td>否</td><td>Null</td><td>檔案的路徑和包含 Tableau Server API 使用者帳戶密碼的檔案名稱。</td></tr><tr><td>--repository-server</td><td>是</td><td><p>Null</p></td><td>這是隨 Tableau Server 安裝的 PostgreSQL 資料庫的伺服器名稱。</td></tr><tr><td>--repository-port</td><td>是</td><td>Null</td><td>Tableau Server 存放庫資料庫的連接埠號碼。</td></tr><tr><td>--repository-username</td><td>是</td><td>Null</td><td><p>用於連線到隨 Tableau Server 存放庫安裝的 PostgreSQL 資料庫的使用者名稱。</p><p>基於效能考量，<span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> 要直接存取 Tableau Server 存放庫資料庫。為求順利使用，必須啟用存放庫存取，並為<b>唯讀</b>資料庫使用者設定密碼。有關詳情，請參閲<a href="https://help.tableau.com/current/server-linux/zh-tw/perf_collect_server_repo.htm#Get" class="xref">啟用對 Tableau Server 存放庫的存取</a>。</p></td></tr><tr><td>--repository-password</td><td>是</td><td>Null</td><td><p>用於連線到隨 Tableau Server 安裝的 PostgreSQL 資料庫的使用者帳戶密碼。</p><p>基於效能考量，<span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> 要直接存取 Tableau Server 存放庫資料庫。為求順利使用，必須啟用存放庫存取，並為<b>唯讀</b>資料庫使用者設定密碼。有關詳情，請參閲<a href="https://help.tableau.com/current/server-linux/zh-tw/perf_collect_server_repo.htm#Get" class="xref">啟用對 Tableau Server 存放庫的存取</a>。</p></td></tr><tr><td>--repository-password-file</td><td>否</td><td>Null</td><td>包含檔案名稱的路徑，其中具有使用者帳戶的密碼，用於連線到隨 Tableau Server 安裝的 PostgreSQL 資料庫。</td></tr><tr><td>--repository-ssl-mode</td><td><p>否</p></td><td>偏好</td><td><p>Tableau Server 存放庫 SSL 模式：</p><p><b>偏好</b>SSL 或<b>需要</b>SSL 來設定 SSL 連線到 Tableau 存放庫。</p><p><b>禁用</b>來禁止使用 SSL 連線到 Tableau Server 存放庫。</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>否</p></td><td>Null</td><td>可以選擇提供 Tableau Server 產生的指紋，或將 <b>server.crt</b> 檔案複製到「Resource Monitoring Tool 伺服器」(RMT 伺服器) 電腦。若選擇複製憑證檔案，則不必提供指紋。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/ssl_config_direct_cx.htm" class="xref">設定 Postgres SSL 以允許從用戶端直接連線</a>。</td></tr></tbody></table>
    2. 下載啟動程式檔案到可從 Tableau Server 節點存取的位置。
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`
5. **選用步驟 ─ 只在不使用 SSD 時** ：預設情況下，針對 SSD 進行 Resource Monitoring Tool 最佳化。如果未使用 SSD 硬體，請執行以下命令：
    
    `sudo /opt/tableau/tabrmt/master/tabrmt-master optimize --no-ssd`

**要安裝 RMT 伺服器：**

1. **執行 RMT 伺服器安裝程式：**
    
    1. 下載 RMT 伺服器安裝程式，將其儲存到您可以從計畫安裝 RMT 伺服器的電腦上存取的位置。
    2. 以管理員身分開啟命令提示字元。
    3. 導航到 RMT 伺服器安裝程式的位置，並使用以下命令執行 exe 檔
        
        `Tabrmt-Master-64bit-<version>.exe /silent ACCEPTEULA=1`
        
        > [!TIP]
        > 
        > **附註：**使用 /silent 或 /quiet 開關可無人式執行設定，而不顯示任何 UI 或提示。
        
        預設安裝資料夾通常為：_C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\master。_要提供不同的安裝位置，請執行以下命令：
        
        `Tabrmt-Master-64bit-<version>.exe /silent ACCEPTEULA=1 InstallFolder="D:\Tableau Resource Monitoring Tool\master"`
        
        所有安裝命令屬性與開關的完整清單可在下方[本區段](#Windows-install-switches)找到。
    
    這會安裝封包，必要條件包括 RabbitMQ、Erlang 和 PostgreSQL 資料庫。PostgreSQL 資料庫用於儲存從 Tableau Server 收集的使用情況資料。接著它才會繼續安裝 RMT 伺服器。
2. **設定 RMT 伺服器:**
    1. 執行以下命令並提供選項：
        
        `rmtadmin master-setup [options]`
        
        設定選項可以透過命令提示（組態檔）提供。如果未提供選項，除了管理員密碼外，將套用預設值。管理員使用者名稱將設定為 admin，系統將提示您提供密碼。
        
        包括所需的密碼參數的範例命令：
        
        `rmtadmin master-setup --admin-username=<name of the administrator user> --admin-password=<administrator user password>`
        
        下表列出了用於設定 RMT 伺服器的條件和一些常用選項。有關設定選項的完整清單，請參閱 [rmtadmin 命令列公用程式](https://help.tableau.com/current/server-linux/zh-tw/rmt-admin-cmdline.htm)。
        
        **附註：**需要 HTTPS 選項可確保 RMT 伺服器和使用者之間的安全通訊。當您需要 HTTPS 進行通訊時，還必須為這些通訊使用的憑證選擇一種模式。以下表格包括各種選項。若要深入瞭解有關這些模式和憑證，請參閱[安裝 Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/zh-tw/rmt-admin-installation.htm#ssl-win)
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col></colgroup><thead><tr><th>選項</th><th>是否為必要項目？</th><th>預設值</th><th>描述</th></tr></thead><tbody><tr><td>admin-password</td><td><p>是</p><p>密碼可以在命令列中提供，也可以提供包含密碼的檔案以供使用。若兩者均未提供，系統會提示您輸入密碼。</p></td><td>不適用</td><td>管理員使用者的密碼。</td></tr><tr><td>admin-password-file</td><td><p>否</p><p>密碼可以在命令列中提供，也可以提供包含密碼的檔案以供使用。若兩者均未提供，系統會提示您輸入密碼。</p></td><td>不適用</td><td>管理員使用者的密碼儲存的檔案。</td></tr><tr><td>admin-username</td><td>否</td><td>admin</td><td>管理員使用者的使用者名稱。</td></tr><tr><td>http-port</td><td>否</td><td>80</td><td>&nbsp;</td></tr><tr><td>require-https</td><td>否</td><td>True</td><td>將 HTTP 流量重新導向 HTTPS。</td></tr><tr><td>https-certificate-mode</td><td>否</td><td><p><b>預設值 </b></p><p>可用選項：</p><ul><li>預設值</li><li>存放區</li><li>本機</li></ul></td><td><p>為 HTTPS 憑證執行的憑證類型搜尋。</p><p><b>預設值：</b>此模式使用安裝程式提供的預設自我簽署憑證。</p><p><b>儲存：</b>可在 Windows 憑證儲存區中輸入憑證的指紋。</p><p><b>本機：</b>此模式允許您指定 <i>&lt;installation directory&gt;\config</i> 資料夾中檔案型的憑證。預設位置為：<i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\config</i>。</p></td></tr><tr><td>https-certificate-store-thumbprint</td><td>否</td><td>Null</td><td>在「儲存」憑證模式下要搜尋的 HTTPS 憑證雜湊/ 指紋。</td></tr><tr><td>https-certificate-local-name</td><td>否</td><td><p>Null</p><p>附註：若未指定，<span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>會使用自我簽署憑證進行安裝，並將使用該憑證進行 HTTPS 通訊。</p></td><td>不含副檔名的 HTTPS 憑證檔案的名稱。</td></tr><tr><td>https-certificate-local-password</td><td>否</td><td>Null</td><td>HTTPS 憑證的密碼。</td></tr><tr><td>https-certificate-local-password-file</td><td>否</td><td>Null</td><td>包含 HTTPS 憑證密碼的檔案路徑。</td></tr></tbody></table>
3. **建立環境：**
    
    1. 執行以下命令即可建立環境:
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
        
        使用此命令可用的選項設定環境。以下是一些需要考量的關鍵組態選項：
        
        - Tableau Server REST API 和 Tableau Server 存放庫組態會用於與 Tableau Server 進行通訊。Tableau Server 存放庫為選用組態，但也是存取 Tableau Server 的首選方法。
        - RMT 連線到 Tableau Server 存放庫時，可以選擇設定安全的加密連線。為在 RMT 和 Tableau Server 存放庫資料庫之間使用 SSL 連線，必須將 Tableau Server 設定為使用 SSL。有關詳情，請參閱[針對內部 Postgres 通訊設定 SSL](https://help.tableau.com/current/server-linux/zh-tw/ssl_config_postgres.htm)。
        
        下表列出了一些常用選項。有關選項的完整清單，請參閱 [rmtadmin 命令列公用程式](https://help.tableau.com/current/server-linux/zh-tw/rmt-admin-cmdline.htm)。
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>選項</th><th>是否為必要項目？</th><th>預設值</th><th>描述</th></tr></thead><tbody><tr><td>--name</td><td>是</td><td>不適用</td><td>環境的名稱。</td></tr><tr><td>--gateway-url</td><td><p>是</p><p>&nbsp;</p></td><td>不適用</td><td><p>用於存取 Tableau Server 閘道的 URL。</p></td></tr><tr><td>--version</td><td>是</td><td>不適用</td><td>此環境將監控的 Tableau Server 版本。</td></tr><tr><td>--api-username</td><td>否</td><td>Null</td><td>用於連接 Tableau Server API 的帳戶使用者名稱。使用者帳戶應該是可以存取所有 Tableau Server 網站的 Tableau Server 管理員。</td></tr><tr><td>--api-password</td><td><p>否</p><p>（如果指定 Tableau API 使用者名稱，則需提供密碼，或指定檔案路徑和具有密碼的檔案）</p></td><td><p>Null</p></td><td><p>用來連接 Tableau Server API 的 Tableau Server API 使用者帳戶密碼。</p></td></tr><tr><td>--admin-password-file</td><td>否</td><td>Null</td><td>檔案的路徑和包含 Tableau Server API 使用者帳戶密碼的檔案名稱。</td></tr><tr><td>--repository-server</td><td>是</td><td><p>Null</p></td><td>這是隨 Tableau Server 安裝的 PostgreSQL 資料庫的伺服器名稱。</td></tr><tr><td>--repository-port</td><td>是</td><td>Null</td><td>Tableau Server 存放庫資料庫的連接埠號碼。</td></tr><tr><td>--repository-username</td><td>是</td><td>Null</td><td><p>用於連線到隨 Tableau Server 存放庫安裝的 PostgreSQL 資料庫的使用者名稱。</p><p>基於效能考量，<span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> 要直接存取 Tableau Server 存放庫資料庫。為求順利使用，必須啟用存放庫存取，並為<b>唯讀</b>資料庫使用者設定密碼。有關詳情，請參閲<a href="https://help.tableau.com/current/server-linux/zh-tw/perf_collect_server_repo.htm#Get" class="xref">啟用對 Tableau Server 存放庫的存取</a>。</p></td></tr><tr><td>--repository-password</td><td>是</td><td>Null</td><td><p>用於連線到隨 Tableau Server 安裝的 PostgreSQL 資料庫的使用者帳戶密碼。</p><p>基於效能考量，<span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> 要直接存取 Tableau Server 存放庫資料庫。為求順利使用，必須啟用存放庫存取，並為<b>唯讀</b>資料庫使用者設定密碼。有關詳情，請參閲<a href="https://help.tableau.com/current/server-linux/zh-tw/perf_collect_server_repo.htm#Get" class="xref">啟用對 Tableau Server 存放庫的存取</a>。</p></td></tr><tr><td>--repository-password-file</td><td>否</td><td>Null</td><td>包含檔案名稱的路徑，其中具有使用者帳戶的密碼，用於連線到隨 Tableau Server 安裝的 PostgreSQL 資料庫。</td></tr><tr><td>--repository-ssl-mode</td><td><p>否</p></td><td>偏好</td><td><p>Tableau Server 存放庫 SSL 模式：</p><p><b>偏好</b>SSL 或<b>需要</b>SSL 來設定 SSL 連線到 Tableau 存放庫。</p><p><b>禁用</b>來禁止使用 SSL 連線到 Tableau Server 存放庫。</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>否</p></td><td>Null</td><td>可以選擇提供 Tableau Server 產生的指紋，或將 <b>server.crt</b> 檔案複製到「Resource Monitoring Tool 伺服器」(RMT 伺服器) 電腦。若選擇複製憑證檔案，則不必提供指紋。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/ssl_config_direct_cx.htm" class="xref">設定 Postgres SSL 以允許從用戶端直接連線</a>。</td></tr></tbody></table>
    2. 下載啟動程式檔案到可從 Tableau Server 節點存取的位置。
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`

### Windows 安裝屬性和開關

開關：

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>參數</th><th>描述</th><th>註解</th></tr></thead><tbody><tr><td><code>/install | /uninstall</code></td><td>執行設定以安裝或解除安裝 <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>。</td><td><p>預設為安裝、顯示 UI 及所有提示。若未使用全新安裝上的 InstallFolder 屬性指定目錄，則假設 C<i>:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i>。如果已安裝 <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>，安裝程式會使用與目前安裝相同的位置。</p><p>要完全移除包括資料目錄的 <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>，請使用 <code>/uninstall DELTEDATADIR=1</code></p></td></tr><tr><td><code>/passive</code></td><td>以最基本的 UI 且不出現提示來執行安裝程式。</td><td>&nbsp;</td></tr><tr><td><code>/quiet | /silent</code></td><td>以無人參與的完全無提示模式執行安裝程式。不會顯示 Web 介面或提示。</td><td>/quiet 或 /silent 擇一使用，請勿同時使用。</td></tr><tr><td><code>/norestart</code></td><td>即使不需要重新啟動，也可以在不重新啟動 Windows 的情況下，執行安裝程式。</td><td>在某些極少數情況下，即便使用此選項，也無法禁止重新啟動。這很可能是在跳過較早系統重新啟動。例如，在安裝其他軟體期間跳過了重新啟動。</td></tr><tr><td><code>/log &lt;log-file&gt;</code></td><td>將資訊記錄到指定的檔案和路徑。預設情況下，會在 %TEMP% 中建立記錄檔，其命名慣例為 Tableau_Resource_Monitoring_Tool_&lt;version_code&gt;。</td><td><p>若未指定檔案位置，則記錄檔會寫入至使用者的「TEMP」資料夾 - <i>C:\Users\&lt;username&gt;\AppData\Local\Temp</i>。安裝之後，請檢查此記錄檔中是否有錯誤。</p><p>例如：<code>&lt;Setup file&gt; /quiet /log="C:\Tableau\Logs\RmtInstall</code></p></td></tr></tbody></table>

屬性：

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>屬性</th><th>描述</th><th>註解</th></tr></thead><tbody><tr><td><code>InstallFolder=&lt;path\to\installation\directory&gt;</code></td><td>安裝到指定的非預設安裝位置。</td><td><p>指定用來安裝 RMT 的位置。若未使用，RMT 會安裝到<i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i>。</p><p>範例：<code>&lt;Setup file&gt; /silent InstallFolder="D:\Tableau\Tableau Resource Monitoring Tool\master"</code></p></td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>接受使用者授權合約 (EULA)。初始和附加節點上的無訊息、無提示和被動安裝需要執行此動作。1 = true，接受 EULA，0 = false，不接受 EULA。</td><td>如果使用 /passive、/silent 或 /quie 時未包含在內，則安裝程式將無法以無提示形式執行。如果包含但設定為 0，安裝程式便會失敗。</td></tr></tbody></table>

## 誰可以執行此動作

如要安裝 Resource Monitoring Tool，您必須具備以下所有條件：

**Windows**

- 在您安裝 Resource Monitoring Tool 的電腦上有管理員權限。
- Tableau Server 管理員站台角色。
- Resource Monitoring Tool 管理員帳戶。

Linux

- 為用來安裝代理程式的使用者帳戶提供完整的 sudo 存取權。
- Resource Monitoring Tool 管理員帳戶

## 後續步驟

[使用命令列安裝代理程式](https://help.tableau.com/current/server-linux/zh-tw/rmt-admin-agent-install-cli.htm)
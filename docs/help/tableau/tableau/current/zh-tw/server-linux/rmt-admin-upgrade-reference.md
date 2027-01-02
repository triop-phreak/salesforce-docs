---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6728ba18b553be11c102928f069c0b7e6183b1f4f02061d3c1cdf0a5635f4848
title: RMT 升級：技術參考
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-admin-upgrade-reference.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-admin-upgrade-reference.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08df502d7be937b34e2fa41cc2d764491772358a5c23b577317cc5218a7a6e9a
description: Technical reference of operational thresholds and checks during RMT upgrade.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# RMT 升級：技術參考

本區段是在升級過程中檢查的運作閾值、系統路徑和網路連接埠的技術參考指南。使用這些資料表可快速診斷驗證失敗，並使環境與所需的 RMT 基準保持一致。

**附註**：為了符合本公司平等的價值觀，我們已將 RMT 主伺服器更新為 RMT 伺服器。在某些情況下，RMT 伺服器安裝路徑和命令可能會使用術語「主機」而不是「伺服器」。因此，可以繼續在 CLI 命令和選項、安裝資料夾、設定檔和其他執行個體中看到這些術語。有關詳情，請參閱[關於 Tableau 說明](https://help.tableau.com/current/tableau/zh-tw/about-tableau-help.htm)。

## 升級前健康情況檢查

升級前健康情況檢查會在現有安裝仍然完好無損時檢查 RMT 伺服器或代理程式主機，例如服務正在執行、資料庫可存取，並產生詳細的 PASS / FAIL / WARN 報告。它跨系統資源、帳戶、檔案權限、PostgreSQL、RabbitMQ、網路、設定檔和 RMT 服務執行 80 多項單獨檢查。下表列出了升級前執行的檢查。如果任何項目傳回 **FAIL** 狀態（結束代碼 2），則升級將被取消。

### 系統和硬體

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 158px;"><col style="width: 23%;"><col style="width: 23%;"><col style="width: 438px;"></colgroup><tbody><tr><td><b>檢查 ID</b></td><td style="text-align: center;"><strong>名稱 </strong></td><td><b>平台</b></td><td style="text-align: center;"><strong>失敗 (FAIL) /警告 (WARN) 條件</strong></td></tr><tr><td>#1</td><td style="text-align: center;">作業系統</td><td>Linux、Windows</td><td style="text-align: center;"><b>WARN</b> 作業系統版本不在預先檢查允許清單中。支援的清單包括 RHEL 8.x/9.x、Ubuntu 20.04/22.04/24.04、CentOS Stream 8/9、Oracle Linux 8.x/9.x、AlmaLinux 8.x/9.x、Rocky Linux 8.x/9.x、Amazon Linux 2023、Windows Server 2019/2022</td></tr><tr><td>#2</td><td style="text-align: center;">磁碟空間</td><td>Linux、Windows</td><td style="text-align: center;"><b>FAIL</b> RMT 伺服器 &lt; 20 GB 或代理程式 &lt; 5 GB 可用。<b>WARN</b> RMT 伺服器 &lt; 50 GB 或代理程式 &lt; 10 GB 可用</td></tr><tr><td>#2a</td><td style="text-align: center;">磁碟類型</td><td>Linux、Windows</td><td style="text-align: center;"><b>INFO</b> 回報磁碟機是 SSD 還是 HDD</td></tr><tr><td>#3</td><td style="text-align: center;"><p>RAM</p></td><td>Linux、Windows</td><td style="text-align: center;"><b>WARN</b> RMT 伺服器 &lt; 8 GB（最小）或代理程式 &lt; 4 Gb（最小）</td></tr><tr><td>#4</td><td style="text-align: center;">CPU 核心</td><td>Linux、Windows</td><td style="text-align: center;"><b>WARN</b> RMT 伺服器 &lt; 8 GB（最小）或代理程式 &lt; 4 GB（最小）</td></tr><tr><td>#4a</td><td style="text-align: center;">CPU 指示</td><td>Linux、Windows</td><td style="text-align: center;"><b>FAIL</b> (Linux)：缺少 sse4_2 或 popcnt。<b>WARN</b> (Windows)：檢測到較舊的 CPU。</td></tr><tr><td>#4b</td><td style="text-align: center;">VC++ Redist</td><td>Windows</td><td style="text-align: center;"><b>FAIL</b> 缺少 Visual Studio 2022 C++ Redistributable。</td></tr><tr><td>#4c</td><td style="text-align: center;">OpenSSL DLLs</td><td>Windows</td><td style="text-align: center;"><b>INFO</b> 檢查 libcrypto-3-x64.dll 和 libssl-3-x64.dll</td></tr><tr><td>#5</td><td style="text-align: center;">系統正常運作時間</td><td>Linux、Windows</td><td style="text-align: center;font-weight: bold;">INFO：若已過期 <span style="font-weight: normal;">90 天，則 &lt; 10 minutes (very recent reboot) or &gt; 為附註（擱置修補檔）</span></td></tr><tr><td>#6</td><td style="text-align: center;">Systemd 正在執行</td><td>Linux</td><td style="text-align: center;"><b>FAIL</b> systemd 未執行，<b>PASS</b>：正在執行或降級</td></tr><tr><td>#7</td><td style="text-align: center;">FIPS 模式</td><td>Linux、Windows</td><td style="text-align: center;"><b>FAIL</b> (Windows)：在登錄中啟用，<b>PASS</b> FIPS 已停用。<b>WARN</b> (Linux) 與 config.json 不相符。<b>PASS</b> 作業系統和設定相符</td></tr><tr><td>#7a</td><td style="text-align: center;">PowerShell 版本</td><td>Windows</td><td style="text-align: center;"><b>INFO</b> <span style="font-weight: normal;">PowerShell 版本</span></td></tr><tr><td>#7b</td><td style="text-align: center;">系統地區設定</td><td>Windows</td><td style="text-align: center;"><b>INFO</b> <span style="font-weight: normal;">系統地區設定資訊</span></td></tr><tr><td>#7c</td><td style="text-align: center;">WMI 健康情況</td><td>Windows</td><td style="text-align: center;"><b>WARN</b> WMI 存放庫不一致</td></tr></tbody></table>

### 帳戶和權限

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 161px;"><col style="width: 23%;"><col style="width: 23%;"><col style="width: 21%;"></colgroup><tbody><tr><td><b>檢查 ID</b></td><td style="text-align: center;"><strong>名稱</strong></td><td><b>平台</b></td><td style="text-align: center;"><strong>失敗 (FAIL) /警告 (WARN) 條件</strong></td></tr><tr><td>#8</td><td style="text-align: center;">服務帳戶</td><td>Linux、Windows</td><td style="text-align: center;"><b>FAIL</b> 找不到 RMT 服務帳戶或 Windows 服務</td></tr><tr><td>#9</td><td style="text-align: center;">群組成員資格</td><td>Linux</td><td style="text-align: center;"><b>FAIL</b> 缺少所需的服務群組（例如 rmtmasterapp、rmtmasterconfig 等）</td></tr><tr><td>#10</td><td style="text-align: center;">使用者 Systemd</td><td>Linux</td><td style="text-align: center;"><b>FAIL</b> 使用者 systemd daemon/linger 未處於活動狀態</td></tr><tr><td>#44</td><td style="text-align: center;">已安裝 pamtester</td><td>Linux</td><td style="text-align: center;">如果未安裝將為 <b>WARN</b>。若要解決此問題，請安裝 <code>yum install pamtester</code> 或 <code>apt install libpam-runtime</code></td></tr></tbody></table>

#### 適用於 Linux 的目錄所有權和權限

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 136px;"><col style="width: 23%;"><col style="width: 21%;"><col style="width: 21%;"></colgroup><tbody><tr><td><b>檢查 ID</b></td><td style="text-align: center;"><strong>目錄:</strong></td><td style="font-weight: bold;">Expected Owner:Group</td><td style="text-align: center;font-weight: bold;">預期模式</td></tr><tr><td>#11</td><td style="text-align: center;">設定目錄</td><td>tabrmt-master:rmtmasterconfig</td><td style="text-align: center;">2775</td></tr><tr><td>#12</td><td style="text-align: center;">記錄檔目錄</td><td>tabrmt-master:rmtmasterlogs</td><td style="text-align: center;">2775</td></tr><tr><td>#13</td><td style="text-align: center;">資料目錄（+ PG/RMQ 子目錄）</td><td>元件合適</td><td style="text-align: center;">2775</td></tr><tr><td>#14</td><td style="text-align: center;">必要條件目錄</td><td><code>root</code> 或元件使用者</td><td style="text-align: center;">755</td></tr><tr><td>#14a</td><td style="text-align: center;"><code>rabbitmq-defaults</code> 檔案</td><td>需要群組可寫入</td><td style="text-align: center;">g+w</td></tr><tr><td>#15</td><td style="text-align: center;">SSL 憑證目錄</td><td>tabrmt-master:rmtopenssl</td><td style="text-align: center;">2775</td></tr><tr><td>#15a</td><td style="text-align: center;">主目錄</td><td>元件使用者</td><td style="text-align: center;">770</td></tr><tr><td>#15b</td><td style="text-align: center;"><code>/etc/profile.d/tabrmt-*.sh</code></td><td>root</td><td style="text-align: center;">預設</td></tr><tr><td>#15c</td><td style="text-align: center;">Config dir setgid 位元</td><td>--</td><td style="text-align: center;">需要 2xxx</td></tr><tr><td>#16</td><td style="text-align: center;"><code>environment.bash</code></td><td>元件使用者</td><td style="text-align: center;">group-writable</td></tr></tbody></table>

嚴重性：對僅資料目錄集（#13 和 #15）的所有權為 **FAIL**。所有其他 Linux 目錄檢查（#11、#12、#14、#14a、#15a–c、#16）會在所有權/模式不相符時為 **WARN**，因為安裝程式的後續安裝會在升級期間重新套用所有權。如果權限模式錯誤但擁有權正確，則為 **WARN**。

#### Windows 的目錄所有權和權限

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 136px;"><col style="width: 23%;"><col style="width: 21%;"></colgroup><tbody><tr><td><b>檢查</b></td><td style="text-align: center;"><strong>名稱</strong></td><td style="font-weight: bold;">嚴重性</td></tr><tr><td>#11</td><td style="text-align: center;">設定目錄 ACL</td><td>如果服務使用者缺乏 FullControl，則為 <b>FAIL</b></td></tr><tr><td>#12</td><td style="text-align: center;">記錄目錄 ACL</td><td>如果服務使用者缺少修改，則為 <b>FAIL</b></td></tr><tr><td>#13</td><td style="text-align: center;">資料目錄 ACL（RMT 伺服器）</td><td>如果服務使用者缺乏對 PG/RMQ 資料目錄的 FullControl，則為 <b>FAIL</b></td></tr><tr><td>#14</td><td style="text-align: center;">必要條件目錄 ACL（RMT 伺服器）</td><td>如果缺少 ReadAndExecute，則為 <b>WARN</b>（諮詢 - 每次升級都會重新安裝必要的 MSI，其安裝後動作會重新套用 ACL）</td></tr><tr><td>#15</td><td style="text-align: center;">SSL 憑證方向 ACL（RMT&nbsp;Server）</td><td>如果服務使用者缺乏 FullControl，則為 <b>FAIL</b></td></tr><tr><td>#16a</td><td style="text-align: center;">服務使用者身分</td><td><b>PASS</b>（資訊性 - 顯示以哪個使用者身分執行服務）</td></tr><tr><td>#16b</td><td style="text-align: center;">SeServiceLogonRight 權限</td><td>如果找到將顯示 <b>INFO</b>；如果找不到則為 <b>WARN</b> 或 secedit 失敗</td></tr><tr><td>#16c</td><td style="text-align: center;">RMT 目錄上的服務使用者 ACL</td><td>如果服務使用者缺乏必要的權限則為 <b>FAIL</b></td></tr></tbody></table>

### 資料庫 (PostgreSQL)

所有 PostgreSQL 檢查都只能在 RMT 伺服器上執行。

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 233px;"><col style="width: 23%;"><col style="width: 23%;"><col style="width: 21%;"></colgroup><tbody><tr><td><b>檢查 ID</b></td><td style="text-align: center;"><strong>名稱</strong></td><td><b>需要 --</b><code style="font-weight: bold;">db-password</code> <b>選項</b></td><td style="text-align: center;"><strong>失敗 (FAIL) /警告 (WARN) 條件</strong></td></tr><tr><td>#17</td><td style="text-align: center;">PG 服務</td><td>否</td><td style="text-align: center;"><b>FAIL</b> 本機服務已停止且已停用</td></tr><tr><td>#18</td><td style="text-align: center;">連接埠 5555 偵聽</td><td>否</td><td style="text-align: center;"><b>WARN</b>（安全性群組/VPC / RDS 提示）不接聽</td></tr><tr><td>#19</td><td style="text-align: center;">DB Connection</td><td>是</td><td style="text-align: center;"><b>WARN</b> 無法連線到內部資料庫（SSL、密碼或網路問題）</td></tr></tbody></table>

### 訊息傳遞 (RabbitMQ)

訊息 (RabbitMQ) 檢查僅在 RMT 伺服器上執行。

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 234px;"><col style="width: 23%;"><col style="width: 21%;"></colgroup><tbody><tr><td><b>檢查 ID</b></td><td style="text-align: center;"><strong>名稱</strong></td><td style="text-align: center;"><strong>失敗 (FAIL) /警告 (WARN) 條件</strong></td></tr><tr><td>#22</td><td style="text-align: center;">RMQ 服務</td><td style="text-align: center;"><b>FAIL</b> 本機服務已停止且已停用</td></tr><tr><td>#24</td><td style="text-align: center;">佇列待辦項目</td><td style="text-align: center;"><b>WARN</b> 任何具有&gt; 10,000 則訊息的佇列</td></tr><tr><td>#25</td><td style="text-align: center;">RabbitMQ 使用者</td><td style="text-align: center;">如果預設 <code>guest</code> 使用者仍然存在，則為 <b>WARN</b></td></tr><tr><td>#26</td><td style="text-align: center;">活動中的連線</td><td style="text-align: center;">僅為 <b>INFO</b>。報告活動連線計數</td></tr><tr><td>#27</td><td style="text-align: center;">Erlang cookie 可存取</td><td style="text-align: center;">如果缺少 cookie 檔案、權限錯誤則為 <b>WARN</b>（應為模式 400 或 600）</td></tr><tr><td>#27a</td><td style="text-align: center;">ERLANG_HOME 集</td><td style="text-align: center;">如果未設定 `ERLANG_HOME` 或路徑不存在，則為 <b>WARN</b>（僅限 Windows）。</td></tr><tr><td>#27b</td><td style="text-align: center;">SSL 有效性</td><td style="text-align: center;"><b>FAIL</b> 憑證已過期</td></tr><tr><td>#27c</td><td style="text-align: center;">磁碟通知</td><td style="text-align: center;"><b>FAIL</b> RMQ分割區可用空間 &lt; 10GB（升級將會卡住）</td></tr><tr><td>#45</td><td style="text-align: center;">已填入憑證目錄</td><td style="text-align: center;">如果憑證目錄存在但為空或缺少預期的憑證檔案（伺服器憑證、金鑰、CA 憑證），則為 <b>WARN</b></td></tr></tbody></table>

### 網路和設定

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 245px;"><col style="width: 23%;"><col style="width: 21%;"></colgroup><tbody><tr><td><b>檢查 ID</b></td><td style="text-align: center;"><strong>名稱</strong></td><td style="text-align: center;"><strong>失敗 (FAIL) /警告 (WARN) 條件</strong></td></tr><tr><td>#28a/b</td><td style="text-align: center;">代理程式-主機通訊</td><td style="text-align: center;"><b>WARN</b> 客服專員無法撥打 5671、5672、80 或 443 聯絡主機</td></tr><tr><td>#33-35</td><td style="text-align: center;">JSON/Bash Config</td><td style="text-align: center;"><b>FAIL</b> config.json、setup.json 或 environment.bash 遺失或無效</td></tr><tr><td>#36a</td><td style="text-align: center;">已知不良版本</td><td style="text-align: center;"><b>FAIL</b> 目前版本為 2025.3.0（迴歸區塊升級）</td></tr></tbody></table>

### 服務和備份

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 215px;"><col style="width: 23%;"><col style="width: 21%;"></colgroup><tbody><tr><td><b>檢查 ID</b></td><td style="text-align: center;"><strong>名稱</strong></td><td style="text-align: center;"><strong>失敗 (FAIL) /警告 (WARN) 條件</strong></td></tr><tr><td>#38</td><td style="text-align: center;">正在執行的所有 RMT 服務</td><td style="text-align: center;">每個已停止服務的 <b>WARN</b></td></tr><tr><td>#38a</td><td style="text-align: center;">擱淺處理序</td><td style="text-align: center;"><b>FAIL</b> 服務停止後發現延遲的 tabrmt-* 處理序</td></tr><tr><td>#39</td><td style="text-align: center;">背景處理器正在執行</td><td style="text-align: center;">如果主機程序未執行，則為 <b>WARN</b>。</td></tr><tr><td>#40</td><td style="text-align: center;">升級前備份提醒</td><td style="text-align: center;"><b>WARN</b> 作為升級前備份設定的提醒</td></tr><tr><td>#41</td><td style="text-align: center;">拓樸</td><td style="text-align: center;">僅為 <b>INFO</b>。報告主要/代理程式節點類型和（帶資料庫）作用中代理程式計數</td></tr><tr><td>#42</td><td style="text-align: center;">元件版本清單</td><td style="text-align: center;">僅為 <b>INFO</b>。報告 RMT、PostgreSQL、RabbitMQ、OpenSSL 版本</td></tr><tr><td>#43</td><td style="text-align: center;">機器規格摘要</td><td style="text-align: center;">僅為 <b>INFO</b>。報告作業系統、CPU 核心、RAM、可用磁碟空間</td></tr></tbody></table>

## 升級後健康情況檢查

這些檢查在升級後執行。它們是非封鎖的，失敗不會停止升級，但會指出安裝後問題。

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 136px;"><col style="width: 23%;"><col style="width: 21%;"><col style="width: 21%;"></colgroup><tbody><tr><td><b>檢查 ID</b></td><td style="text-align: center;"><strong>名稱</strong></td><td><b>元件</b></td><td style="text-align: center;"><strong>失敗 (FAIL) /警告 (WARN) 條件</strong></td></tr><tr><td>#1a-d</td><td style="text-align: center;">服務和流程</td><td>RMT&nbsp;Server, Agent</td><td style="text-align: center;"><b>FAIL</b> 主機、PG 或 RMQ 服務未執行</td></tr><tr><td>#2</td><td style="text-align: center;">主機處理序主管</td><td>RMT&nbsp;Server, Agent</td><td style="text-align: center;"><b>WARN</b> 缺少主機監視器處理序（無自動復原）</td></tr><tr><td>#3a-b</td><td style="text-align: center;">設定檔完整性</td><td>RMT&nbsp;Server, Agent</td><td style="text-align: center;">如果缺少或無效 JSON，則為 <b>FAIL</b></td></tr><tr><td>#4a-b</td><td style="text-align: center;">檔案權限</td><td>RMT&nbsp;Server, Agent</td><td style="text-align: center;"><b>FAIL</b> 設定/記錄檔目錄無法由服務帳戶讀取/寫入</td></tr><tr><td>#5a-d</td><td style="text-align: center;">連接埠接聽</td><td>RMT&nbsp;Server</td><td style="text-align: center;"><b>FAIL</b> Web (443)、AMQP (5672) 或 DB (5555) 未接聽</td></tr><tr><td>#6</td><td style="text-align: center;">PostgreSQL 連線性</td><td>RMT&nbsp;Server</td><td style="text-align: center;"><b>FAIL</b> PostgreSQL 不接受連線</td></tr><tr><td>#7</td><td style="text-align: center;">RabbitMQ 狀態</td><td>RMT 伺服器</td><td style="text-align: center;">如果是外部，則為 <b>SKIP</b>。所有重試用盡後 <b>FAIL</b>。</td></tr><tr><td>#8a</td><td style="text-align: center;">佇列取用者</td><td>RMT&nbsp;Server</td><td style="text-align: center;"><b>WARN</b> 存在待辦項目，但沒有活動中的取用者（主要工作者已中斷連線）</td></tr><tr><td>#9</td><td style="text-align: center;">RMQ 通知</td><td>RMT&nbsp;Server</td><td style="text-align: center;"><b>FAIL</b> 偵測到使用中記憶體或磁碟資源警示</td></tr><tr><td>#10</td><td style="text-align: center;">RabbitMQ SSL 憑證</td><td>RMT 伺服器</td><td style="text-align: center;">如果憑證過期，則為 <b>FAIL</b>。如果憑證在 30 天內過期，則為 <b>WARN</b></td></tr><tr><td>#11</td><td style="text-align: center;">FIPS 配對</td><td>RMT&nbsp;Server, Agent</td><td style="text-align: center;"><b>FAIL</b> 作業系統 FIPS 狀態不符合 isFIPSEnabled 設定</td></tr><tr><td>#12</td><td style="text-align: center;">Web 伺服器 HTTP 回應</td><td>RMT 伺服器</td><td style="text-align: center;">使 HTTP GET 為 `https://localhost：&lt;port&gt;/authentication/login`。<b>PASS</b> 200 或 302。連線拒絕/逾時為 <b>FAIL</b>。其他錯誤為 <b>WARN</b>。</td></tr><tr><td>#13</td><td style="text-align: center;">HTTPS 憑證有效性</td><td>RMT&nbsp;Server</td><td style="text-align: center;"><b>FAIL</b> Web 伺服器 TLS 憑證已過期</td></tr><tr><td>#14a-d</td><td style="text-align: center;">磁碟空間</td><td>RMT&nbsp;Server, Agent</td><td style="text-align: center;"><b>FAIL</b> &lt; 1 GB 可用。<b>WARN</b>：&lt; 5 GB 可用</td></tr><tr><td>#15</td><td style="text-align: center;">最近的記錄錯誤</td><td>RMT&nbsp;Server, Agent</td><td style="text-align: center;"><b>FAIL</b> 記錄中的致命錯誤。<b>WARN</b>：嚴重錯誤</td></tr><tr><td>#16</td><td style="text-align: center;">RMT 狀態</td><td>RMT&nbsp;Server, Agent</td><td style="text-align: center;"><b>FAIL</b> <code>rmtadmin</code> 狀態傳回失敗模式</td></tr><tr><td>#17</td><td style="text-align: center;">Agent 記錄歷史記錄</td><td>Agent</td><td style="text-align: center;">檢查代理程式資料目錄中的記錄追蹤檔案 (<code>.history, .json</code>)。如果檔案不可讀或損毀，則為 <b>WARN</b></td></tr><tr><td>#18a-f</td><td style="text-align: center;">存貨版本</td><td>RMT&nbsp;Server, Agent</td><td style="text-align: center;">有關 RMT 版本、PostgreSQL 版本、RabbitMQ 版本、Erlang/OTP 版本、.NET 執行階段 (Windows) / 作業系統 (Linux)、作業系統版本 (Windows) / 核心 (Linux) 的 <b>INFO</b></td></tr></tbody></table>

## 健康情況檢查結束代碼

使用以下結束代碼來解譯升級前和升級後健康情況檢查指令碼的結果。

### 升級前指令碼

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 136px;"><col style="width: 23%;"><col style="width: 421px;"></colgroup><tbody><tr><td><b>結束代碼</b></td><td style="text-align: center;"><strong>狀態</strong></td><td><b>升級行為</b></td></tr><tr><td>0</td><td style="text-align: center;">READY TO UPGRADE</td><td>升級收益</td></tr><tr><td>1</td><td style="text-align: center;">UPGRADE WITH CAUTION</td><td>升級進行；檢閱警告</td></tr><tr><td>2</td><td style="text-align: center;">請勿升級</td><td>升級已取消</td></tr><tr><td>3</td><td style="text-align: center;">指令碼錯誤</td><td>檢查執行環境</td></tr></tbody></table>

### 升級後指令碼

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 136px;"><col style="width: 669px;"></colgroup><tbody><tr><td style="font-weight: bold;">結束代碼</td><td style="text-align: center;"><strong>狀態</strong></td></tr><tr><td>0</td><td style="text-align: center;">ALL PASSED</td></tr><tr><td>1</td><td style="text-align: center;">WARNINGS PRESENT</td></tr><tr><td>2</td><td style="text-align: center;">CRITICAL FAILURES</td></tr></tbody></table>

## InstallerContext 嚴重性變更

在 Windows MSI 自動升級期間以 執行 `-InstallerContext` 時，以下檢查的行為與手動預設值不同。預設（非 InstallerContext）行為為\*已經\*針對「已停止但未停用」/「連接埠未偵聽」狀態的「WARN」；「FAIL」保留用於 \`停止+停用\`。在 \`-`InstallerContext`\` 下，即使是 \`Disabled\` 分支也會報告為「WARN」，因此進行中的安裝程式驅動的升級永遠不會被安裝程式即將修復的暫時性狀態否決。

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 136px;"><col style="width: 23%;"><col style="width: 21%;"><col style="width: 21%;"></colgroup><tbody><tr><td><b>檢查</b></td><td style="text-align: center;"><strong>名稱</strong></td><td><b>預設值</b></td><td style="text-align: center;"><strong>InstallerContext</strong></td></tr><tr><td>#17</td><td style="text-align: center;">PG 服務</td><td>如果已停止則為 <b>WARN</b>，如果已停止且已停用則為 <b>FAIL</b>，如果全部停止則為 <b>INFO</b></td><td style="text-align: center;">WARN</td></tr><tr><td>#18</td><td style="text-align: center;">PG 連接埠</td><td>如果不偵聽則為 <b>WARN</b>，如果所有服務停止則為 <b>INFO</b></td><td style="text-align: center;">WARN</td></tr><tr><td>#22</td><td style="text-align: center;">RabbitMQ 服務</td><td>如果已停止則為 <b>WARN</b>，如果已停止+已停用則為 <b>FAIL</b>，如果全部停止則為 <b>INFO</b></td><td style="text-align: center;">WARN</td></tr><tr><td>#23</td><td style="text-align: center;">Port 5672 (AMQP)</td><td>如果不偵聽則為 <b>WARN</b>，如果所有服務停止則為 <b>INFO</b></td><td style="text-align: center;">WARN</td></tr><tr><td>#38a</td><td style="text-align: center;">擱淺 RMT 處理序</td><td>（請參閱檢查說明）</td><td style="text-align: center;">SKIP（安裝程式管理處理序生命週期）</td></tr></tbody></table>

### 升級前閾值

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 136px;"><col style="width: 23%;"><col style="width: 21%;"><col style="width: 21%;"></colgroup><tbody><tr><td><b>閾值</b></td><td style="text-align: center;"><strong>RMT&nbsp;Server</strong></td><td style="font-weight: bold;">Agent</td><td style="text-align: center;font-weight: bold;">單位</td></tr><tr><td>磁碟空間 FAIL</td><td style="text-align: center;">20</td><td>5</td><td style="text-align: center;">GB 可用</td></tr><tr><td>磁碟空間 WARN</td><td style="text-align: center;">50</td><td>10</td><td style="text-align: center;font-weight: bold;"><span style="font-weight: normal;">GB 可用</span></td></tr><tr><td>臨時目錄 FAIL</td><td style="text-align: center;">5</td><td>5</td><td style="text-align: center;">GB 可用</td></tr><tr><td>臨時目錄 WARN</td><td style="text-align: center;">10</td><td>10</td><td style="text-align: center;font-weight: bold;"><span style="font-weight: normal;">GB 可用</span></td></tr><tr><td>RAM&nbsp;FAIL</td><td style="text-align: center;">8</td><td>4</td><td style="text-align: center;font-weight: bold;"><span style="font-weight: normal;">GB</span></td></tr><tr><td>RAM&nbsp;WARN</td><td style="text-align: center;">16</td><td>8</td><td style="text-align: center;font-weight: bold;"><span style="font-weight: normal;">GB</span></td></tr><tr><td>CPU&nbsp;FAIL</td><td style="text-align: center;">4</td><td>2</td><td style="text-align: center;">核心</td></tr><tr><td>CPU&nbsp;WARN</td><td style="text-align: center;">8</td><td>4</td><td style="text-align: center;">核心</td></tr><tr><td>資料庫大小 FAIL</td><td style="text-align: center;">500</td><td>-</td><td style="text-align: center;">GB</td></tr><tr><td>資料庫大小 WARN</td><td style="text-align: center;">200</td><td>-</td><td style="text-align: center;">GB</td></tr><tr><td>Hangfire 結構描述 FAIL</td><td style="text-align: center;">10</td><td>-</td><td style="text-align: center;">GB</td></tr><tr><td>Hangfire 結構描述 WARN</td><td style="text-align: center;">1</td><td>-</td><td style="text-align: center;">GB</td></tr><tr><td>WAL 目錄 FAIL (Windows)</td><td style="text-align: center;">10</td><td>-</td><td style="text-align: center;">GB</td></tr><tr><td>WAL 目錄 FAIL (Windows)</td><td style="text-align: center;">2</td><td>-</td><td style="text-align: center;">GB</td></tr><tr><td>WAL 目錄 FAIL (Linux)</td><td style="text-align: center;">10</td><td>-</td><td style="text-align: center;">GB</td></tr><tr><td>Mnesia 目錄 WARN</td><td style="text-align: center;">5</td><td>-</td><td style="text-align: center;">GB</td></tr><tr><td>RabbitMQ 磁碟通知 FAIL</td><td style="text-align: center;">10</td><td>-</td><td style="text-align: center;">GB 可用</td></tr><tr><td>佇列待辦專案 WARN</td><td style="text-align: center;">10,000</td><td>-</td><td style="text-align: center;">訊息</td></tr><tr><td>憑證過期 WARN</td><td style="text-align: center;">30</td><td>30</td><td style="text-align: center;">天</td></tr><tr><td>清除保留 WARN</td><td style="text-align: center;">180</td><td>-</td><td style="text-align: center;">天</td></tr><tr><td>無效元組比率 WARN</td><td style="text-align: center;">20</td><td>-</td><td style="text-align: center;">百分比</td></tr><tr><td>代理程式活動訊號過時</td><td style="text-align: center;">15</td><td>-</td><td style="text-align: center;">分鐘</td></tr><tr><td>網路驅動程式年齡 WARN</td><td style="text-align: center;">3</td><td>-</td><td style="text-align: center;">年</td></tr><tr><td>記錄檔目錄大小 WARN</td><td style="text-align: center;">5</td><td>5</td><td style="text-align: center;">GB</td></tr><tr><td>記錄目錄大小 WARN（嚴重）</td><td style="text-align: center;">20</td><td>20</td><td style="text-align: center;">GB</td></tr></tbody></table>

### 升級後閾值

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 207px;"><col style="width: 23%;"><col style="width: 421px;"></colgroup><tbody><tr><td style="font-weight: bold;">閾值</td><td style="text-align: center;font-weight: bold;"><strong>值</strong></td><td style="font-weight: bold;">單位</td></tr><tr><td>磁碟空間 FAIL</td><td style="text-align: center;">1</td><td>GB 可用</td></tr><tr><td>磁碟空間 WARN</td><td style="text-align: center;">5</td><td>GB 可用</td></tr><tr><td>憑證過期 WARN</td><td style="text-align: center;">30</td><td>天</td></tr><tr><td>佇列待辦專案 WARN</td><td style="text-align: center;">10,000</td><td>訊息</td></tr><tr><td>記錄掃描視窗</td><td style="text-align: center;">60</td><td>分鐘</td></tr><tr><td>RabbitMQ 啟動重試</td><td style="text-align: center;">6 次嘗試 x 5 秒</td><td>總共 30 秒</td></tr></tbody></table>

## 支援的最低元件版本

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 136px;"><col style="width: 23%;"></colgroup><tbody><tr><td style="font-weight: bold;">元件</td><td style="text-align: center;font-weight: bold;"><strong>最低版本</strong></td></tr><tr><td>RabbitMQ</td><td style="text-align: center;">&gt;= 3.10.10</td></tr><tr><td>代理程式版本</td><td style="text-align: center;">&gt;= 2023.1.0</td></tr></tbody></table>

### 自動和 CI/CD 整合

**如果是 Linux：**

\`\`\`base  
\# Linux  
sudo bash rmt-pre-upgrade-check.sh --component master --db-password "$DB\_PASSWORD"  
EXIT\_CODE=$?  
if \[ $EXIT\_CODE -eq 2 \]; then  
echo "BLOCKED: Fix critical issues before upgrading"  
exit 1  
fi  
\`\`\`

**如果是 Windows：**

\`\`\`powershell  
\# Windows  
.\\rmt-pre-upgrade-check.ps1 -Component master  
if ($LASTEXITCODE -eq 2) {  
Write-Error "BLOCKED: Fix critical issues before upgrading"  
exit 1  
}  
\`\`\`

## 安裝目錄參考

若要手動叫用完整診斷公用程式或驗證安裝結構，請參閱特定於平台的目錄路徑：

### Linux 目錄結構

\`\`\`

`/opt/tableau/tabrmt/ # Install root`

+`-- master/ # Master application binaries`

`+-- agent/ # Agent application binaries`

`+-- prerequisites/ # Bundled dependencies`

`/var/opt/tableau/tabrmt/ # Data root`

`+-- master/config/ # config.json, setup.json`

`+-- master/logs/ # Application logs`

`+-- data/postgresql15/ # PostgreSQL data files`

`+-- data/rabbitmq313/ # RabbitMQ data/mnesia`

`+-- data/ssl/ # TLS certificates`

`/etc/opt/tableau/tabrmt/`

`+-- master/environment.bash # Master environment variables`

`+-- agent/environment.bash # Agent environment variables`

\`\`\`

### Windows 目錄結構

\`\`\`

`C:\Program Files\Tableau\Tableau Resource Monitoring Tool\ # Install root`

`C:\ProgramData\Tableau\Tableau Resource Monitoring Tool\ # Data root`

\`\`\`

### 需要網路連接埠

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 136px;"><col style="width: 23%;"><col style="width: 421px;"></colgroup><tbody><tr><td><b>連接埠</b></td><td style="text-align: center;"><strong>服務</strong></td><td><b>方向</b></td></tr><tr><td>80</td><td style="text-align: center;">RMT Web UI (HTTP)</td><td>輸入</td></tr><tr><td>443</td><td style="text-align: center;">RMT Web UI (HTTPS)</td><td>輸入</td></tr><tr><td>5672</td><td style="text-align: center;">RabbitMQ AMQP</td><td>RMT 伺服器上的傳入</td></tr><tr><td>5671</td><td style="text-align: center;">基於 TLS 的 RabbitMQ AMQP</td><td>RMT 伺服器上的傳入</td></tr><tr><td>15672</td><td style="text-align: center;">RabbitMQ 管理 UI</td><td>本機</td></tr><tr><td>25672</td><td style="text-align: center;">RabbitMQ 節點之間</td><td>本機</td></tr><tr><td>5555</td><td style="text-align: center;">內部 PostgreSQL</td><td>本機</td></tr></tbody></table>
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 92fa0a4ec03d271f1bbe924ec07cee55b9ea4a0576e8e4dbdec111a49be56013
title: 您的 Tableau Desktop 或 Tableau Prep Builder 疑難排解授權
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/desktopdeploy/desktop_deploy_troubleshoot_licensing.md
canonical_url: https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_troubleshoot_licensing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7f9ff50de260024001252c8678bda9bd9a407ab670bf3983362fb1753725564a
description: Troubleshoot Tableau Desktop and Prep Builder licensing and activation errors.
products:
  - Tableau Desktop
  - Tableau Prep
---
[跳至主要內容](#main-content)

# 您的 Tableau Desktop 或 Tableau Prep Builder 疑難排解授權

啟用 Tableau Desktop 或 Tableau Prep Builder 後，安裝可能不會始終完全按照預期方式進行。在本文中，可以找到有關如何對可能遇到的問題進行疑難排解的資訊以及如何解決這些問題的建議。

本主題中的疑難排解步驟僅適用於_使用產品金鑰啟用_的 Tableau Desktop 與 Tableau Prep Builder。

其他授權情境疑難排解：

- 基於登入的授權管理 (LBLM) 啟用
    
    疑難排解步驟不適用於基於登入的授權管理 (LBLM) 啟用。

- Tableau Cloud 上的 LBLM
    
    有關 Tableau Cloud 的 LBLM 的詳細資訊，請參閱 Tableau Cloud 說明中的[瞭解授權模型](https://help.tableau.com/current/online/zh-tw/license_product_keys.htm)。有關 Tableau Cloud 上基於登入的授權管理的疑難排解，請參閱 Tableau Cloud 說明中的 [LBLM 授權疑難排解](https://help.tableau.com/current/online/zh-tw/license_lblm.htm#troubleshooting)。
- Tableau Server 上的 LBLM
    
    - 有關 Linux 版 Tableau Server 上基於登入的授權管理的疑難排解，請參閱 Linux 版 Tableau Server 說明中的 [LBLM 授權疑難排解](https://help.tableau.com/current/server-linux/zh-tw/license_lblm.htm#troubleshooting)。
    - 有關 Windows 版 Tableau Server 上基於登入的授權管理的疑難排解，請參閱 Windows 版 Tableau Server 說明中的 [LBLM 授權疑難排解](https://help.tableau.com/current/server/zh-tw/license_lblm.htm#troubleshooting)。

- 虛擬桌面授權
    
    有關虛擬桌面授權疑難排解，請參閱[虛擬桌面支援疑難排解](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_license_deactivate.htm#troubleshoot_atr)。

## 搜尋支援知識庫

為了幫助您快速找到問題的答案，可以搜尋知識庫。知識庫包含可用於解決問題的疑難排解技能、已解決的已知問題描述、並提供常見問題的答案。

1. 要搜尋疑難排解文章，請移至[知識庫](https://www.tableau.com/zh-tw/support/knowledgebase)。
2. 按產品搜索熱門資源，或選取「Ask Agentforce」，然後使用自然語言輸入您的問題。
    
    ![顯示 Agentforce AI 的網頁，其中包含一個文字方塊，可以在其中輸入問題。](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/desktop_deploy_kb_agent_search.png)

## 啟動或開啟 Tableau Desktop 或 Tableau Prep Builder 後解決 FlexNet 授權錯誤

如果 Tableau 授權服務無法讀取或存取產品金鑰，您可能會看到以下錯誤之一：

- 找不到「TableauDesktop」的授權
- 無法新增授權
- 函數 flxActCommonLicSpcPopulateFromTS 返回了錯誤 50030、71521、0
- FLEXNet 授權服務不存在
- 函數 flxActAppActivationSend 傳回錯誤 (0,0,0)

若要診斷和解決錯誤，請按所示順序嘗試此部分中的步驟。

**1.驗證系統日期和時間**

驗證電腦上的日期和時間是否設定為目前日期。如果電腦上的時鐘設定為早於目前日期的日期，則無法啟動 Tableau。

**2.驗證是否安裝了 FlexNet Licensing Service**

安裝 Tableau Desktop 後會自動安裝 FlexNet 授權服務。Tableau 需要此服務才能執行。在 Mac 上安裝 Tableau Desktop 後，可能會提示您輸入密碼，為安裝程式提供安裝 FlexNet 的權限。對於 Windows，使用者帳戶設定中隱含了安裝 FlexNet 的權限。

若要檢查電腦上是否正確安裝了授權服務，請完成以下步驟：

**Windows**

1. 巡覽到以下資料夾：
    
    `C:\Program Files\Common Files\Macrovision Shared\FlexNet Publisher`
2. 驗證該資料夾中是否有 FNPLicensingService 應用程式。
    
    如果未安裝 FlexNet 授權服務，請嘗試重新安裝 Tableau Desktop 或檢查您的使用者帳戶權限設定。

**Mac**

1. 啟動終端應用程式。
2. 鍵入以下命令以列出 FlexNet 目錄的內容：
    
    `ls '/Library/Application Support/FLEXnet Publisher/Service/11.16.2/FNPLicensingService'`
    
    如果命令未返回任何內容，或者返回訊息`No such file or directory`（無此檔或目錄），則未安裝授權服務。有關如何手動安裝 FlexNet 授權服務的資訊，請參閱 Salesforce 知識庫中的[在 Mac 上啟用時出現錯誤：「系統上不存在 FlexNet 授權服務」](https://help.salesforce.com/s/articleView?id=001473989&type=1)。

**3.驗證 FlexNet Licensing Service 是否正在執行**

如果驗證了 FlexNet Licensing Service 已安裝，請驗證該授權服務是否正在執行。如果未在執行，您可能需要手動啟動該服務。若要啟動該服務，請根據您的作業系統完成下面的步驟，然後重啟 Tableau Desktop 。

**Windows**

1. 從 Windows 的「開始」功能表中，開啟 services.msc。
2. 在「服務」對話方塊中，驗證 FlexNet Licensing Service 的狀態是否為「已啟動」。
    
    如果「啟動」選項顯示為灰色，請在清單中以滑鼠右鍵按一下「FlexNet Licensing Service」，並選取「屬性」。在「常規」索引標籤上，按一下「啟動」，然後按一下「確定」關閉對話方塊。

**Mac**

1. 啟動終端應用程式。
2. 巡覽到 FlexNet 目錄：
    
    `'/Applications/Tableau Desktop <Tableau version.app>/Contents/Frameworks/FlexNet/'custactutil -view`
    
    例如， `'/Applications/Tableau Desktop 2021.3.app/Contents/Frameworks/FlexNet/'custactutil -view`
3. 驗證 FlexNet Licensing Service 是否正在執行。您應會看到 `Trust Flags = FULLY TRUSTED` 和 `Status = ENABLED`。
    
    ![FlexNet 授權服務資訊，顯示信任標幟為「完全信任」，狀態為「已啟用」](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/Desktop_flexnetlicense.png)
4. 然後使用以下命令將輸出儲存到桌面上的一個檔案：
    
    `/Applications/Tableau\ Desktop\ <Tableau version.app>/Contents/Frameworks/FlexNet/custactutil -view > /users/$(whoami)/Desktop/licresults.txt`
    
    如果 FlexNet 服務未執行，則可能未安裝 FLEXNet 套件，無法被執行 Tableau Desktop 的電腦讀取，也可能 Tableau Desktop 已安裝到非預設磁碟區中。請嘗試以下步驟重建 FLEXnet 資料夾：
    
    1. 關閉 Tableau Desktop 的所有執行個體 。
    2. 在 MacOS X 桌面，按一下 Command+Shift+G。
    3. 在「前往資料夾」對話方塊中，請輸入：/Library/Preferences/FLEXnet Publisher/
    4. 新增「\_backup」以重新命名 FLEXnet 資料夾。
    5. 啟動 Tableau Desktop 並啟用產品金鑰
        
        若不成功，請嘗試重新安裝 Tableau Desktop。如果這仍然無法解決問題，請與[技術支援](http://www.tableau.com/zh-tw/support/request)聯絡。
    
    如果 Tableau Desktop 安裝在非預設磁碟區或次要磁碟區上，請使用以下步驟手動將 FNPLicensingService 移到根程式庫目錄：
    
    1. 在尋找工具中，找到位於 Tableau Desktop 安裝所在磁碟區的「/Library/Application Support/FLEXnet Publisher/Service/<version number>/」資料夾中的 FNPLicensingService 檔案。
    2. 將 FNPLicensingService 複製到系統根程式庫中，並建立必要的資料夾：/Library/Application Support/FLEXnet Publisher/Service/<version number>
    3. 正確放置該檔案後，啟動並啟用 Tableau Desktop。

**4.修復受信任的存放**

如果 FlexNet Licensing Services 已安裝並正在執行，但您仍然看到錯誤，則 Tableau 產品金鑰資訊可能有問題。若要解決此問題，請完成以下步驟以修復位於以及儲存在受信任的存放中的金鑰資訊。

**附註：** 您將需要存取位於 bin 資料夾中的「客戶啟動公用程式」來執行這些步驟。如果 Flexera 的命令不起作用，將無法建立 `LicResults.txt` 檔案。

**Windows**

1. 開啟命令視窗，並巡覽到「客戶啟動公用程式」所在的目錄。例如：
    
    `cd "C:\Program Files\Tableau\Tableau _<version>_\bin"`
    
    其中 `_<version>_` 是您安裝的 Tableau 產品版本。
2. 輸入以下命令：
    
    `custactutil –localrepair`
3. 啟動 Tableau。
    
    如果修復未成功，請鍵入以下命令以建立 `LicResults.txt` 檔案：
    
    `custactutil -view >LicResults.txt`
    
    聯絡[技術支援](http://www.tableau.com/zh-tw/support/request)並在您建立的檔案中包含`LicResults.txt` 。

**Mac**

1. 啟動終端應用程式。
2. 巡覽到 FlexNet 目錄：
    
    `cd /Applications/Tableau Desktop <version>.app>/Contents/Frameworks/Flexnet`
3. 輸入以下命令：
    
    `./custactutil -localrepair`
4. 啟動 Tableau。

如果修復未成功，請鍵入以下命令以建立 `LicResults.txt` 檔案：

`./custactutil -view > /users/<username>/licresults.txt`

聯絡[技術支援](http://www.tableau.com/zh-tw/support/request)並在您建立的檔案中包含`LicResults.txt` 。

**請注意**：在與技術支援聯絡之前，請移除 Flexera 資料夾並再次打開桌面以重新建立此資料夾。

## 使用啟動結束代碼排除啟動錯誤

在啟動 Tableau 並包括 `-activate` 選項時，啟動過程會透過將 `ERRORLEVEL` 環境變數設定為結束代碼來返回狀態資訊。如果啟動成功，Tableau 應用程式結束代碼為 `0`（零）。下表列出了啟動過程中的結束代碼及其含義。

如果啟動失敗，您還可以在 Tableau 記錄檔中找到錯誤資訊。記錄檔位於目前使用者的 `Documents` 資料夾下 `My Tableau Repository` 資料夾中的 `Logs` 資料夾內。例如：

`/Users/_<user_>/Documents/My Tableau Repository/Logs`

以下範例指令碼顯示了如何啟動適用於 Windows 的 Tableau Desktop 並檢查特定錯誤，例如無效的產品金鑰 (536871018) 和一般授權問題 (536871012)。

@echo off
start/wait tableau.exe -activate  _<product\_key>_
if %errorlevel% EQU 536871018 (ECHO TABLEAU\_ERROR\_LICENSING\_INVALID\_KEY)
if %errorlevel% EQU 536871012 (ECHO TABLEAU\_ERROR\_LICENCING\_GENERAL)
if %errorlevel% EQU 0 (ECHO SUCCESS)

| 結束代碼 | 訊息 | 值 |
| --- | --- | --- |
| `536871012` | `TABLEAU_ERROR_LICENSING_GENERAL` | 授權操作過程中發生未知錯誤。 |
| `536871013` | `TABLEAU_ERROR_LICENSING_INTERNAL` | 產品由於內部授權錯誤而無法啟動。 |
| `536871014` | `TABLEAU_ERROR_LICENSING_SETUP` | 產品由於內部授權錯誤而無法啟動。 |
| `536871015` | `TABLEAU_ERROR_LICENSING_CONNECT` | 與 Tableau 授權伺服器聯絡時出錯。 |
| `536871017` | `TABLEAU_ERROR_LICENSING_ACTIVATION_ASR` | 啟動 ASR 時出錯。 |
| `536871016` | `TABLEAU_ERROR_LICENSING_ACTIVATION_GENERAL` | 啟動失敗，請重試。 |
| `536871018` | `TABLEAU_ERROR_LICENSING_ACTIVATION_INVALID_KEY` | 產品金鑰無效。 |
| `536871019` | `TABLEAU_ERROR_LICENSING_ACTIVATION_OFFLINE` | 無法完成離線啟動。 |
| `536871020` | `TABLEAU_ERROR_LICENSING_ACTIVATION_INVALID_MODEL` | 授權伺服器返回了錯誤。請檢查 Tableau 記錄檔案以瞭解詳細資料。 |
| `536871033` | `TABLEAU_ERROR_LICENSING_ACTIVATION_MAX_EXTRA_ACTIVATIONS` | 由於您已達到此授權的啟用次數限制，因此無法啟用授權。 |
| `536871022` | `TABLEAU_ERROR_LICENSING_UNLICENSED_GENERAL` | 取消授權操作過程中發生未知錯誤。請檢查產品金鑰或與支援人員聯絡。 |
| `536871023` | `TABLEAU_ERROR_LICENSING_UNLICENSED_NONE_FOUND` | 找不到授權。 |
| `536871024` | `TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED` | 只找到過期的產品金鑰。 |
| `536871025` | `TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_TRIAL` | 此版本的試用期已結束。 |
| `536871026` | `TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_SUBSCRIPTION` | 產品金鑰已過期。 |
| `536871027` | `TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_MAINTENANCE` | 維護已過期。 |
| `536871028` | `TABLEAU_ERROR_LICENSING_RESYNC_GENERAL` | 無法同步產品金鑰。 |
| `536871029` | `TABLEAU_ERROR_LICENSING_REGISTRATION_GENERAL` | 產品註冊過程中出錯。 |
| `536871030` | `TABLEAU_ERROR_LICENSING_SERVICE_INSTALL` | 授權操作過程中發生未知錯誤。 |
| `536871031` | `TABLEAU_ERROR_LICENSING_SERVICE_UNINSTALL` | 授權操作過程中發生未知錯誤。 |

## 存取授權伺服器疑難排解

任何需要特殊設定（例如靜態 IP 安全清單）才能存取 `licensing.tableau.com` 或 `atr.licensing.tableau.com` 的環境都需要先更新，然後才能啟用、重新整理或停用 Tableau 產品金鑰。

若要檢查是否為此問題，請執行以下操作：

1. 在 Web 瀏覽器中，巡覽到以下地址：
    
    - `https://licensing.tableau.com/_status/healthz`
    - `https://atr.licensing.tableau.com/_status/healthz`
    
    您應該會在頁面上看到一條「確定」訊息。
2. 如果未看到成功頁面，您可能需要更新本機環境才能存取授權服務。有關更多詳細資訊，請參閱 [Tableau 社群](https://community.tableau.com/s/question/0D54T00000C6VDSSA3/important-tableau-licensing-server-is-moving)。

有關 Tableau Desktop 與 Tableau Prep Builder 網際網路地址要求的其他詳細資訊，請參看[所需的位址、Proxy 和連接埠](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_proxy.htm)。

## 授權報告疑難排解（僅限 Tableau Desktop）

正確設定 Tableau Server 與 Tableau Desktop 執行個體後，可在兩個管理檢視（[Desktop 授權使用情況](https://help.tableau.com/current/server/zh-tw/adminview_desktop_license_usage.htm)與 [Desktop 授權過期](https://help.tableau.com/current/server/zh-tw/adminview_desktop_license_expiration.htm)）中獲得 Tableau Desktop 授權使用情況資訊。如果無法看到這些檢視，或者檢視中沒有資料，則授權報告可能存在問題。下面各部分可幫助您找出故障原因。

有關如何設定 Tableau Desktop 報告的資訊，請參閱[管理 Tableau Desktop 授權使用情況](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_reporting_admin.htm)。

### 管理檢視不可用

只有 Tableau Server 管理員才能使用桌面授權報告管理檢視。如果在「伺服器狀態」頁上看不到「桌面授權使用情況」和「桌面授權過期」檢視的連結（從「網站」功能表中選取「管理所有網站」），請驗證以下各項：

- 您以 Tableau Server 管理員身分進行了登入。
- 授權報告在 Tableau Server 中啟用。（該功能預設情況下已停用。）有關詳細資訊，請參閱本指南的[管理 Tableau Desktop 授權使用情況](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_reporting_admin.htm)一文中有關在 Tableau Server 上啟用授權報告的過程。

### 管理檢視不包括預期內容

如果您未看到期望的資料，這可能是因為此處列出的原因之一。

#### Tableau Desktop 是在最近八小時內設定

預設情況下，Tableau Desktop 以八小時為間隔來報告授權資料。如果自從為報告設定 Tableau Desktop 執行個體以來還不到八小時，您可能在管理檢視中看不到使用量資料。Tableau Desktop 執行時每八小時報告一次，在啟動正確設定的 Tableau Desktop 執行個體時開始計小時數。

如果達到八小時後 Tableau Desktop 仍然沒有執行，下次啟動 Tableau Desktop 時會傳送報告。設定 Tableau Desktop 執行個體之後至少要等待八個小時，然後再在「桌面授權報告」檢視中查找那些授權。

以下事件會強制立即從正確設定的 Tableau Desktop 執行個體向 Tableau Server 報告：

- 啟用 Tableau Desktop
- 已停用 Tableau Desktop
- Tableau Desktop 的軟體授權維護合約續訂作業

#### Tableau Desktop 自設定授權報告後尚未重新開機

為授權報告設定要報告到的伺服器位址時，如果已在執行 Tableau Desktop，則必須重新啟動 Tableau Desktop。

#### 自從針對授權報告設定以來， 尚未開啟 Tableau Desktop

如果 Tableau Desktop 自設定報告功能後從未開啟，管理介面中可能無法顯示使用量資料。只有執行 Tableau Desktop 後才會報告授權資訊。

#### Tableau Desktop 的授權報告功能設定異常

請確認各 Tableau Desktop 執行個體皆已正確設定需回報的 Tableau Server 位址。

使用 Tableau Desktop 電腦上的記錄檔來說明確定是否正確設定了執行個體。查找記錄檔 `%Documents%\My Tableau Repository\Logs\log.txt`。搜尋“`licUsageReport`" 要查找與授權報告相關的條目。

#### 授權報告的錯誤訊息

下表列出了可以幫助確定授權報告問題的記錄訊息。

<table class="simple-table"><thead><tr><th>記錄訊息</th><th>詳細資訊和可能的原因</th></tr></thead><tbody><tr><td><code>licUsageReport: Response code from server: &lt;server&gt; is: 200</code></td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 已成功向伺服器報告。</td></tr><tr><td><code>licUsageReport: Response code from server: &lt;server&gt; is: 0</code><p><code>Internet communication error: Couldn't connect to server (server_name).</code></p></td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 設定了錯誤的協定 。例如，將伺服器設定為支援 HTTPS，而將 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 設定為使用 HTTP 進行報告。<p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 向不存在的伺服器報告。</p><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 將向未執行的 Tableau Server 執行個體進行報告。</p></td></tr><tr><td><code>licUsageReport: License reporting server config does not exist</code></td><td>登錄機碼未設定，或在登錄檔 (Windows)&nbsp;或 <code>.plist</code> 檔案 (Mac) 中的錯誤位置。<p>在 Mac 電腦上，在錯誤位置建立了 <code>.plist</code> 檔後，可能會記錄此訊息。例如，.plist 檔已建立到或已複製到 <code>~\Library\Preferences</code>（而不是 <code>\Library\Preferences</code>）中。</p><p>在 Mac 電腦上，如果建立了 <code>.plist</code> 檔案，但後來用一個新的或變更的伺服器名稱更新了該檔案，並且未重新開機 Mac 電腦，則可能會記錄此訊息。</p></td></tr></tbody></table>

### 變更預設報告間隔

預設情況下，如果針對 Desktop 授權報告進行了設定，Tableau Desktop 將每八小時向設定的一個或多個伺服器進行報告。可在 Tableau Desktop 電腦上修改登錄檔或 .plist 檔案變更此間隔。對於疑難排解，這特別有用。

#### Windows

若要在 Windows 電腦中變更 Tableau Desktop 向伺服器報告的頻率，請編輯登錄檔，向 `ReportingServer` 項中新增一個字串值：

- 路徑：`HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\ReportingServer`
- 名稱：新增一個名為 `scheduleReportInterval` 的字串值。
- 資料：Tableau Desktop 向伺服器傳送報告的間隔時間量（以秒為單位）。預設情況下，此值為 8 小時，如果沒有條目，則使用預設值。如有必要，可增加此值以進行疑難排解，但請記住，間隔越頻繁，產生的網路流量就越多。
    
    例如，下圖顯示的登錄檔設定使 Tableau Desktop 每小時（3600 秒）向設定的 Tableau 伺服器進行報告：
    
    ![登錄編輯器中醒目提示的「排程報告間隔」金鑰。](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/license_reporting_server01.png)

#### Mac

若要變更 Mac 中 Tableau Desktop 向伺服器報告的頻率，請編輯 `/Library/Preferences` 中的 `com.tableau.ReportingServer.plist` 檔案，新增 `scheduleReportInterval` 項。此參數用於設定 Tableau Desktop 向已設定之 Tableau Server 傳送報告的間隔時間（以秒為單位）。以下範例顯示了一個 `.plist` 檔的內容，該檔設定為每小時（3600 秒）將資訊傳送到兩個伺服器（`https://mytableau02:8010` 和 `http://mytableau`）。

<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
  <plist version="1.0">
    <dict>
      <key>Server</key>
      <string>https://mytableau02:8010,http://mytableau</string> 
      <key>scheduleReportInterval</key>
      <string>3600</string>
    </dict>
</plist>
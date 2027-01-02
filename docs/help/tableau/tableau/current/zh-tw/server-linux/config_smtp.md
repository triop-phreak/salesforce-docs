---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6456b37147ca91640a03afc2372fc06f969b5d08b3d439374da9e53307de6f8c
title: 設定 SMTP 設定
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/config_smtp.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/config_smtp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b940d374b93e650b60b0ed6c18137024fa64d1a6cbc97410edae3d4d11077376
description: Configure the SMTP server so Tableau Server can email admins and users about alerts and subscriptions.
---
[跳至主要內容](#main-content)

# 設定 SMTP 設定

Tableau Server 可傳送電子郵件給系統管理員告知有關系統故障的資訊，並傳送電子郵件給伺服器使用者告知有關已訂閱檢視和資料驅動型通知的資訊。但是，您首先需要設定 Tableau Server 用於傳送電子郵件的 SMTP 伺服器。設定 SMTP 之後，完成用於設定通知的步驟（[設定伺服器事件通知](https://help.tableau.com/current/server-linux/zh-tw/email.htm)），然後，當您啟用或重新啟動伺服器時，它將觸發一封電子郵件通知，該通知確認您已正確設定通知。

設定 SMTP 要求您重新開機 Tableau Server 服務。

## 安全 SMTP

若要啟用及設定 TLS for SMTP，您必須依照本主題中的說明使用 TSM CLI。Tableau Server 僅支援 STARTTLS（隨機或明確 TLS）。

如果您的組織未使用公用憑證來驗證 TLS 連線，您可以將私人憑證上載至 Tableau Server，以驗證信任的連線。有關詳情，請參閱 [tsm security custom-cert add](https://help.tableau.com/current/server-linux/zh-tw/cli_security_tsm.htm#custom-cert-add) 命令。

您也可以藉由停用憑證驗證程序，進行僅使用 SMTP TLS 加密的設定。有關詳情，請參閱下方_「使用 TSM CLI」_索引標籤中的_《組態檔參考》_。

1. 在瀏覽器中開啟 TSM：
    
    https://<tsm-computer-name>:8850。有關詳情，請參閱[登入到 Tableau 服務管理員 Web UI](https://help.tableau.com/current/server-linux/zh-tw/sign_in_tsm.htm)。
2. 在「組態」索引標籤上按一下「通知」，並按一下「電子郵件伺服器」。
3. 輸入組織的 SMTP 設定資訊：
4. 輸入設定資訊後，按一下「儲存暫止的變更」。
5. 按一下頁面頂端的「暫止的變更」：
    
    ![Tableau Server 管理員工具列，表示存在暫止的變更。](/tableau/current/zh-tw/server-linux/zh-tw/Img/tsm-ui-pending-changes-btn.png)
6. 按一下「套用變更並重新啟動」。
7. 執行 `tsm email test-smtp-connection` 以檢視並驗證連線組態。請參閱 [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/zh-tw/cli_email.htm#tsm)。

對於 SMTP 的初始設定，我們建議您使用下面的設定檔範本建立一個 json 檔。您也可以使用 [tsm configuration set](https://help.tableau.com/current/server-linux/zh-tw/cli_configuration_tsm.htm#TSMSet) 中說明的語法來設定下列任何單一組態機碼。

1. 將以下 json 範本複製到檔。
    
    **重要資訊**：以下範本包含適用於大多數部署的常用選項。將範本複製到文字檔後，您必須編輯適用於個人 SMTP 伺服器需求的選項值。您可能需要移除或新增選項。若要進一步瞭解所有支援的 SMTP 機碼選項，請參閱稍後的參考章節。
    
    {
    "configKeys": {
    	"svcmonitor.notification.smtp.server": "_SMTP server host name_",
    	"svcmonitor.notification.smtp.send\_account": "_SMTP user name_",
    	"svcmonitor.notification.smtp.port": 443,
    	"svcmonitor.notification.smtp.password": "_SMTP user account password_",
    	"svcmonitor.notification.smtp.ssl\_enabled": true,
    	"svcmonitor.notification.smtp.from\_address": "_From email address_",
    	"svcmonitor.notification.smtp.target\_addresses": "_To email address1,address2_",
    	"svcmonitor.notification.smtp.canonical\_url": "_Tableau Server URL_"
    	}
    }
2. 執行 `tsm settings import -f file.json`，以將具有適當值的 json 檔傳遞給 Tableau 服務管理器，從而將 Tableau Server 設定為使用 SMTP。Tableau 服務管理器將驗證實體值。
3. 執行 `tsm pending-changes apply` 命令以應用變更。請參閱 [tsm pending-changes apply](https://help.tableau.com/current/server-linux/zh-tw/cli_pending-changes.htm#pending-changes-apply)。
4. 執行 `tsm email test-smtp-connection` 以檢視並驗證連線組態。請參閱 [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/zh-tw/cli_email.htm#tsm)。

### SMTP CLI 設定參考

此表列出了可用於透過 TSM CLI 設定 SMTP 的所有選項。

<table style="width: 100%;" class="simple-table"><thead><tr><th>選項</th><th>描述</th></tr></thead><tbody><tr><td><code>svcmonitor.notification.smtp.server</code></td><td>SMTP 伺服器的地址。<p>範例：</p><p><code>"svcmonitor.notification.smtp.server": "mail.example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.send_account</code></td><td>SMTP 帳戶的使用者名。</td></tr><tr><td><code>svcmonitor.notification.smtp.port</code></td><td>SMTP 伺服器的埠號。預設值為 25。</td></tr><tr><td><code>svcmonitor.notification.smtp.password</code></td><td>SMTP 伺服器帳戶的密碼。<p>範例：</p><p><code>"svcmonitor.notification.smtp.password":"password"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_enabled</code></td><td>指定與 SMTP 伺服器的連線是否已加密。預設值為 false。</td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_required</code></td><td><p>若啟用，Tableau Server 將拒絕在不使用 TLS 的情況下連線到 SMTP 伺服器。<code>svcmonitor.notification.smtp.ssl_enabled</code> 選項也必須設定為 true。</p><p>預設值為 false。</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_check_server_identity</code></td><td><p>如果設定為 true，Tableau Server 將會依照 <a href="http://www.ietf.org/rfc/rfc2595.txt" target="_blank">RFC 2595</a> 的指定檢查 SMTP 伺服器識別身份。這些額外的檢查以伺服器的憑證內容為基礎，旨在防範攔截式攻擊。</p><p>預設值為 false。</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_trust_all_hosts
						</code></td><td><p>使用 TLS 時，會信任來自所有郵件伺服器的憑證，而忽略憑證信任鏈結的有效性。將此機碼設定為 true 時，TLS 將只會用來加密傳至 SMTP 主機的流量。</p><p>預設值為 false。</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_ciphers
						</code></td><td><p>預設和支援的密碼套件集由隨著 Tableau Server 安裝的 JDK 版本所定義。如需支援和預設的密碼清單，請參閱 <a href="#TLS_ciphers" class="xref">TLS 密碼</a>一節。</p><p>若要更新 Tableau Server 用於 SMTP TLS 連線的密碼套件，請針對此值輸入以空格分隔的密碼套件清單。例如，<code>"TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA256 TLS_DHE_DSS_WITH_AES_128_GCM_SHA256 TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384"</code>。</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_versions
						</code></td><td><p>在此版本的 Tableau Server 上啟用的預設 TLS 版本為 TLSv1、TLSv1.1、TLSv1.2、TLSv1.3。</p><p>TLS 版本支援由隨著 Tableau Server 安裝的 JDK 版本所定義。</p><p>支援的 TLS 版本為 <code>SSLv2Hello, SSLv3, TLSv1, TLSv1.1, TLSv1.2, TLSv1.3</code>。</p><p>若要更新 Tableau Server 用於 SMTP TLS 連線的版本，請針對此值輸入以空格分隔的版本清單。例如，<code>"TLSv1.2 TLSv1.3"</code>。</p></td></tr><tr><td><code>svcmonitor.notification.smtp.from_address</code></td><td>將在發生系統故障時傳送通知的電子郵寄地址。電子郵寄地址必須具有有效的語法（例如，ITalerts@bigco.com 或 noreply@mycompany），但它不必是 Tableau Server 上的實際電子郵件帳戶。（但是，某些 SMTP 伺服器可能需要實際的電子郵件帳戶。）<p class="note"><strong>附註：</strong>您可以逐個網站地覆蓋系統範圍的電子郵寄地址。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/sites.htm" class="xref">什麼是網站</a>。</p><p>範例：</p><p><code>"svcmonitor.notification.smtp.from_address": "donot-reply@example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.target_addresses</code></td><td>用於接收通知的電子郵寄地址。如果啟用了電子郵件通知，則至少需要包括一個位址。用逗號分隔多個位址。<p>範例：</p><p><code>"svcmonitor.notification.smtp.target_addresses": "iluvdata@example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.canonical_url</code></td><td>Tableau Server 的 URL。輸入 <code>http://</code> 或 <code> https://</code>，後跟 Tableau 伺服器的名稱或 IP 地址。用於訂閱電子郵件的頁腳。<p>範例：</p><p><code>"svcmonitor.notification.smtp.canonical_url": "http://myserver.example.com"</code></p></td></tr></tbody></table>

### TLS 密碼

以下列出隨附於 Tableau Server 的 JDK 所支援的 TLS 密碼。在此版本的 Tableau Server 中，依預設會啟用下列所有的密碼。您可以使用 `svcmonitor.notification.smtp.ssl_ciphers` 選項輸入以空格分隔的清單，為您的 SMTP 組態指定自訂密碼清單，如上表所說明

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>TLS_RSA_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_ECDH_RSA_WITH_AES_256_GCM_SHA384</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_ECDH_RSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_ECDH_RSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA</p></td><td><p>TLS_RSA_WITH_AES_256_CBC_SHA256</p></td></tr><tr><td><p>TLS_RSA_WITH_AES_128_GCM_SHA256</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA384</p></td></tr><tr><td>TLS_ECDH_RSA_WITH_AES_128_CBC_SHA256</td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_DHE_DSS_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_RSA_WITH_AES_128_CBC_SHA256</p></td><td>TLS_DHE_RSA_WITH_AES_256_CBC_SHA256</td></tr><tr><td><p>TLS_RSA_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_EMPTY_RENEGOTIATION_INFO_SCSV</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA</p></td><td><p>TLS_DHE_DSS_WITH_AES_256_CBC_SHA256</p></td></tr><tr><td><p>TLS_RSA_WITH_AES_256_CBC_SHA</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_DHE_RSA_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_128_GCM_SHA256</p></td><td><p>TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDH_RSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_RSA_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_DHE_RSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td>TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256</td><td>TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA</td></tr><tr><td>TLS_DHE_RSA_WITH_AES_128_GCM_SHA256</td><td><p>TLS_ECDH_ECDSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td>TLS_ECDH_RSA_WITH_AES_256_CBC_SHA</td><td><p>TLS_DHE_DSS_WITH_AES_128_CBC_SHA</p></td></tr><tr><td>TLS_ECDH_ECDSA_WITH_AES_256_CBC_SHA</td><td><p>TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384</p></td></tr><tr><td>TLS_RSA_WITH_AES_128_CBC_SHA</td><td>TLS_ECDH_ECDSA_WITH_AES_256_GCM_SHA384</td></tr><tr><td>TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384</td><td>TLS_AES_256_GCM_SHA384</td></tr><tr><td>TLS_AES_128_GCM_SHA256</td><td>&nbsp;</td></tr></tbody></table>

## 此區段的其他文章
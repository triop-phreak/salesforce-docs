---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dff696e4459689bc30de0c71cb2e74ea0b17d301f5ae2d5136aedefb6603b699
title: 伺服器升級 - 收集組態詳細資訊
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server-upgrade-prepare-gather-config.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server-upgrade-prepare-gather-config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a8bf53674d7afea9583a705f3491bd1b8c2931ac86bf56914493791b70a482f4
description: Gather configuration details before a Tableau Server upgrade.
---
[跳至主要內容](#main-content)

# 伺服器升級 - 收集組態詳細資訊

若您正在執行就地升級（不會在升級過程中更新硬體），則幾乎所有組態資料都會保留下來。嚴格來說，在這種情況下不需要收集所有組態資訊。但是，我們建議您收集本主題中所詳述的資訊。這樣一來，在升級失敗的情況下，如果您需要還原，您就能擁有所有組態資訊的記錄可用了。在任何情況下，都可以使用收集的組態詳細資訊來確認升級的完成與否。

## 擷取螢幕截圖

擷取組態基本資訊相對較快的方法是擷取 TSM Web 介面和 Tableau Server 管理區域的螢幕截圖。

點閱所有可見頁面並擷取螢幕截圖：

- [登入到 Tableau 服務管理員 Web UI](https://help.tableau.com/current/server-linux/zh-tw/sign_in_tsm.htm)
- [登入 Tableau Server 管理區域](https://help.tableau.com/current/server-linux/zh-tw/sign_in_server_admin.htm)

## 記錄物件計數

位於 Tableau Server 管理區域時，請記下每個站台中的以下項目：

- 專案、工作簿、檢視和資料來源
- 使用者和群組

## 記錄防火牆組態

如果已為 Linux 版 Tableau Server 設定本機防火牆，複製並記錄組態是個好方法。

我們的設定文件說明了如何使用[防火牆](http://www.firewalld.org/)在 RHEL/CentOS 發行版本上執行的 Tableau Server 單一節點和多節點部署上設定防火牆。請參閱[設定本機防火牆](https://help.tableau.com/current/server-linux/zh-tw/config_firewall_linux.htm)。

執行以下命令以擷取防火牆組態：

sudo firewall-cmd --list-all

## 確認 TSM 控制器憑證到期狀態

確認 TSM 控制器的憑證是否仍然有效。

若要確認 TSM 控制器 SSL 憑證的到期日：

1. 開啟終端機工作階段。
2. 輸入下列命令，即可在憑證有效時顯示日期：
    
    openssl s\_client -connect <tsm\_servername>:8850
    
    echo | openssl s\_client -connect <tsm\_servername>:8850 2>/dev/null | openssl x509 -noout -dates
3. 若憑證已過期，請透過支援團隊[開立案例](https://www.tableau.com/zh-tw/support/case)，他們可提供指引。

## 收集資產檔案

許多上傳到 Tableau Server 的支援檔案（憑證、IdP 中繼資料、標誌等）都無法在上傳後以 TSM 存取。具體而言，經由用戶端檔服務上傳與管理的檔案，會先經過重新命名和混淆處理，之後再分散到部署中。此過程也會將 Tableau 服務所需的檔案屬性參數化。因此，以下檔案不會對應檔案系統中的單一檔案位置。如果您已上傳以下任何檔案，請務必從執行 Tableau Server 的電腦中儲存這些檔案的複本：

- SAML 憑證檔案
- SAML 金鑰檔案
- SAML IdP 中繼資料檔案
- OpenID.static.file
- Kerberos.keytab 檔案
- LDAP Kerberos Keytab 檔案
- LDAP Kerberos 組態檔
- 相互 SSL 憑證檔案
- 相互 SSL 撤銷檔案
- 自訂標頭標誌檔案
- 自訂登入標誌檔案
- 自訂精簡標誌檔案

## 收集自訂設定資訊

部分組態資訊不會顯示在 TSM 或 Tableau Server 網頁中。根據您自訂 Tableau 部署的方式，這個部分包含您可能需要收集的組態詳細資訊。

### 安全 SMTP

如果您已設定 Tableau Server 的 TLS，就需要記錄與 TLS 相關組態，但不包括在 TSM Web UI 中的電子郵件伺服器組態。

如要收集與 TLS 相關的組態，您必須使用以下機碼值執行 `tsm configuration get`：

- `svcmonitor.notification.smtp.ssl_enabled`
- `svcmonitor.notification.smtp.ssl_required`
- `svcmonitor.notification.smtp.ssl_check_server_identity`
- `svcmonitor.notification.smtp.ssl_trust_all_hosts`
- `svcmonitor.notification.smtp.ssl_ciphers`
- `svcmonitor.notification.smtp.ssl_versions`

舉例來說，如要擷取針對 SMTP TLS 設定的密碼清單，請執行以下命令：

tsm configuration get -k svcmonitor.notification.smtp.ssl\_ciphers

您可以在[設定 SMTP 設定](https://help.tableau.com/current/server-linux/zh-tw/config_smtp.htm)的 TSM CLI 部份中找到上述每個金鑰的相關詳細資訊 。

### 分析擴充

如果您已設定 Analytics 擴充（過去的「外部服務」），您需要記錄組態資訊。升級到 Tableau Server 2020.2 或之後版本將會移除此功能的所有組態。

若要擷取 Tableau Server 版本 2019.1 到 2020.1 的 Analytics 擴充組態，請執行以下命令：

tsm security vizql-extsvc-ssl list

若要檢索為分析擴充連線存放的密碼（如果有），請執行以下 tsm 命令：

tsm configuration get -k vizqlserver.rserve.password

如果您已設定 SSL，您也必須複製 Analytics 擴充的憑證。

### 外部存放庫

這僅在透過 Tableau Server 使用外部存放庫組態時套用。 若您不確定是否適用， 請參閱 [Tableau Server 外部存放庫](https://help.tableau.com/current/server-linux/zh-tw/server_external_repo.htm)。

如果使用的是外部存放庫，則升級時可能需要執行其他步驟。

- **無版本變更**— 如果 PostgreSQL 中沒有版本變更，則不需要執行任何特殊動作。
- **次要版本變更**— 如果 PostgreSQL 中有次要版本變更，需要在升級 Tableau Server 之前升級外部存放庫。在大多數情況下，有這樣做的就地方法。您使用的方法取決於存放庫的位置，超出了本文件的範圍。
- **主要版本變更**— 如果 PostgreSQL 中有主要版本變更，需要按照[升級使用外部存放庫的 Tableau Server，以適配全新的 PostgreSQL 主要版本](https://help.tableau.com/current/server-linux/zh-tw/server_external_repo_upgrade_postgres.htm)中描述的步驟進行動作。
    
    步驟包括：
    
    1. 建立 PostgreSQL 資料庫的全新執行個體。有關詳情，請參閱：
        - [在 AWS 關聯式資料庫服務 (RDS) 上建立 PostgreSQL 資料庫執行個體](https://help.tableau.com/current/server-linux/zh-tw/server_external_repo_configure_RDS.htm)
        - [在 Azure 上建立適用於 PostgreSQL 的 Azure 資料庫執行個體](https://help.tableau.com/current/server-linux/zh-tw/server_external_repo_configure_Azure.htm)
        - [在 Google Cloud 上建立 PostgreSQL 執行個體](https://help.tableau.com/current/server-linux/zh-tw/server_external_repo_configure_gcp.htm)
        - [以獨立安裝的方式建立 PostgreSQL 資料庫](https://help.tableau.com/current/server-linux/zh-tw/server_external_repo_configure_standalone.htm)
    2. 建立組態檔並下載步驟 1 中建立的新執行個體 SSl 憑證檔。
    
    在升級期間，您需要使用組態檔將 Tableau Server 指向全新執行個體。升級過程會將內容從目前外部存放庫移轉到全新執行個體。有關詳情，請參閱 [升級使用外部存放庫的 Tableau Server，以適配全新的 PostgreSQL 主要版本](https://help.tableau.com/current/server-linux/zh-tw/server_external_repo_upgrade_postgres.htm)。

### 外部檔案存放區

升級設定有外部文件存放區的 Tableau Server 時不需要特殊的步驟、動作或設定。可以使用正常過程升級 Tableau Server。

### 連接埠自訂

如果您變更了動態連接埠範圍或手動設定 Tableau Server 的連接埠，請記錄所做變更。

執行以下命令：

tsm topology list-ports

有關詳情，請參閱 [Tableau 服務管理員埠](https://help.tableau.com/current/server-linux/zh-tw/ports.htm)。

繼續執行[伺服器升級 - 驗證授權狀態](https://help.tableau.com/current/server-linux/zh-tw/server-upgrade-prepare-verify-licensing.htm)
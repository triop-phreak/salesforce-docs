---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa83632083ba28888b42b4a30a98ea0bcf488c68c82a752d56944a499bc2f003
title: 為共用 Microsoft 信箱設定 SMTP OAuth
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/config_smtp_oauth_ms.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/config_smtp_oauth_ms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 930170f0555977f9da8209a395ca05fa62848734ca6199142c2c03683a34396c
description: Configure the SMTP server so Tableau Server can email admins and users about alerts and subscriptions.
---
[跳至主要內容](#main-content)

# 為共用 Microsoft 信箱設定 SMTP OAuth

從 Tableau Server 版本 2025.1.11 開始，可以使用具有 OAuth 的 SMTP 向伺服器管理員傳送有關系統故障的電子郵件，並向伺服器使用者傳送有關訂閱檢視和資料驅動通知的電子郵件。設定具有 OAuth 的 SMTP 後，請完成設定通知的步驟（[設定伺服器事件通知](https://help.tableau.com/current/server-linux/zh-tw/email.htm)），然後啟動或重新啟動伺服器時，會觸發電子郵件通知，這可確認您已正確設定通知。

設定具有 OAuth 的 SMTP 需要重新啟動 Tableau Server 服務。

## 具有 OAuth 的 SMTP

此範例會說明如何設定 Tableau Server，以使用已設定 OAuth（用戶端認證）的 SMTP 代表 Microsoft 365 共用信箱傳送電子郵件。

免責聲明：本文件包含必要的外部設定步驟的簡要概觀，但著重於 Tableau Server 中的設定。您負責正確地設定外部共用信箱。您可以在 [Microsoft 文件](https://help.tableau.com/current/server-linux/zh-tw/%3Chttps://learn.microsoft.com/zh-tw/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth#add-the- pop-imap-or-smtp-permissions-to-your-microsoft-entra-application> "使用 OAuth 驗證 IMAP、POP、SMTP 應用程式")中找到詳細的說明。

### Microsoft 中設定具有 OAuth 的 SMTP 的外部步驟

您需要執行的外部設定步驟可能包括以下部分或全部內容：

1. 在 Microsoft Entra 中註冊應用程式。步驟包括建立應用程式註冊、新增 API 權限和建立用戶端密碼：
2. 安裝任何必要的 PowerShell 模組並連線。
3. 取得 Entra 應用程式服務主體。
4. 建立 Exchange Online 服務主體。
5. 建立共用信箱（若不存在）。
6. 為應用程式指派權限：完整存取權限（可選）和傳送方式（必需）。
7. 啟用 SMTP 驗證。

### 設定 Tableau Server，以透過 Microsoft Office 365 使用 SMTP OAuth

1. 在 Tableau Server 上啟用 Oauth：
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.enabled -v true
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.oauth\_feature\_enabled -v true
2. 設定 SMTP：
    
    tsm configuration set -k svcmonitor.notification.smtp.server -v smtp.office365.com
    tsm configuration set -k svcmonitor.notification.smtp.ssl\_enabled -v true
3. 設定用戶端認證：
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_host -v login.microsoftonline.com
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_endpoint -v /oauth2/v2.0/token
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.scope -v https://outlook.office365.com/.default
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.tenant\_id -v \[TENANT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_id -v \[CLIENT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_secret -v \[CLIENT\_SECRET\]
    tsm configuration set -k svcmonitor.notification.smtp.from\_address -v \[SHARED\_MAILBOX\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.send\_account -v \[SHARED\_MAILBOX\_ID\]
4. 執行 `tsm pending-changes apply` 命令以套用變更。請參閱 [tsm pending-changes apply](https://help.tableau.com/current/server-linux/zh-tw/cli_pending-changes.htm#pending-changes-apply)。
5. 執行 `tsm email test-smtp-connection` 以檢視並驗證連線組態。請參閱 [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/zh-tw/cli_email.htm#tsm)。
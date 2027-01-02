---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c5a2cc3094450c9dbc4800267fb8d5e75cdfd1fad0b4a51a71a1643cc3bcb0f
title: 驗證資料夾權限
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/runas_confirm_read_ex.md
canonical_url: https://help.tableau.com/current/server/zh-tw/runas_confirm_read_ex.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee98b46c56e39266f9ea58f97f773be5b3c19331d1b977c9d9b0f0be5a57add3
description: Understand folder permissions required by the Run As service account.
---
[跳至主要內容](#main-content)

# 驗證資料夾權限

執行 Tableau Server 服務所採用的帳戶稱為執行身分服務帳戶。執行身分服務帳戶需要 Windows 電腦上特定資料夾資源的使用權限。

本主題提供：

- 執行身分服務帳戶所需要使用權限的敘述。
- 有關在非預設位置安裝 Tableau Server 的資訊。
- 如何使用 TSM 將使用權限重新套用至現有執行身分服務帳戶。

本主題將安裝 Windows 的磁碟機稱為_系統磁碟機_。系統磁碟機相當於 Windows 環境變數 `%WINDIR%`。安裝 Tableau Server 的磁碟機稱為_安裝磁碟機_。

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 20%;"><col style="width: 20%;"><col style="width: 40%;"><col style="width: 20%;"></colgroup><tbody><tr><th>資源</th><th>系統磁碟機或安裝磁碟機</th><th>檔案路徑</th><th>所需的權限</th></tr><tr><td>資料夾</td><td>system</td><td><code>SYSTEMROOT:\windows\system32</code></td><td>讀取、列出資料夾內容</td></tr><tr><td>可執行檔案</td><td>system</td><td><code>SYSTEMROOT:\windows\system32\cmd.exe</code></td><td>讀取和執行</td></tr><tr><td>磁碟機根目錄</td><td>安裝</td><td>根目錄，例如 <code>Local Disk (C:)</code></td><td>讀取、列出資料夾內容</td></tr><tr><td>資料夾</td><td>安裝</td><td><code>PROGRAMFILES\Tableau\Tableau Server</code></td><td>修改</td></tr><tr><td>資料夾</td><td>（在系統磁碟機上）安裝</td><td><code>\ProgramData\Tableau\Tableau Server\</code></td><td>修改</td></tr><tr><td>資料夾</td><td>（在非系統磁碟機上）安裝</td><td><code>\Tableau\Tableau Server\data\</code></td><td>修改</td></tr></tbody></table>

在 TSM 中更新執行身分服務帳戶時，背景處理程序將為您指定的執行身分服務帳戶設定 Tableau 電腦上的資料夾使用權限。

在要安裝到系統磁碟機上的預設資料夾 (C:\\Program Files\\Tableau) 的情況下，資料夾使用權限設定將由 TSM 來處理。對於這種情況，您不需要驗證或變更任何資料夾使用權限。如果將 Tableau Server 安裝到其他磁碟機上，您將需要手動設定某些使用權限。

## 在非預設位置安裝

如果您在不同磁碟機的非預設位置安裝 Tableau Server，則需要針對「執行身分」服務帳戶以及預先定義的本機帳戶，設定安裝資料夾權限：「網路服務」、「本機服務」及「系統」。

下表描述了在非預設位置安裝 Tableau Server 時套用的權限。所有這些權限都在安裝資料夾上進行設定，並由安裝資料夾中的子資料夾和檔案繼承。這些權限由 Tableau 安裝程式設定，並且在將 Tableau Server 升級到新版本時也會重新設定。變更這些資料夾的權限可能會影響功能。

有關 Tableau Server 使用的不同帳戶的詳情，請參閱 [Windows 帳戶和權限](https://help.tableau.com/current/server/zh-tw/security_windows_accounts_perms.htm)。

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><th>設定此帳戶的權限：</th><th>所需的權限</th></tr><tr><td>用於安裝和升級 Tableau Server 的使用者帳戶</td><td>完全控制</td></tr><tr><td>用於運行執行 TSM 命令的使用者帳戶</td><td>完全控制</td></tr><tr><td>系統帳戶</td><td>完全控制</td></tr><tr><td>以服務帳戶、網路服務和本地服務執行</td><td>讀取和執行</td></tr></tbody></table>

## 重新應用資料夾使用權限

在某些組織中，會使用群組原則或其他系統管理解決方案對應用程式伺服器上的權限和帳戶進行標準化。如果您的組織執行此類解決方案，請確保將系統組態為提供執行身分服務帳戶所需的資料夾使用權限。如果執行身分服務帳戶的資料夾使用權限已變更，您可以使用 TSM 來重新套用使用權限。請參閱[將現有的網域執行身分服務帳戶變更為不同帳戶](https://help.tableau.com/current/server/zh-tw/runas_acct.htm#Reapplyi)。
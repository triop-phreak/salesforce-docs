---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d0afb33e5fd54a9062b6c88f00b08421af265e9bb3e259fe60d91d371edac5f3
title: tsm reset
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/cli_reset_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/cli_reset_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c510cbb04fb964611b56cb006d9f34fb54c89b393746f1f2210a36a3265786d
description: Reference for the tsm reset command to clear the initial admin user before creating a new one.
---
[跳至主要內容](#main-content)

# tsm reset

使用 `tsm reset` 命令清除初始管理員使用者，以便您能夠輸入新管理員使用者。執行 `tsm reset` 之後，您必須重新執行 `tabcmd [initialuser](https://help.tableau.com/current/server-linux/zh-tw/tabcmd_cmd.htm#initialu)` 命令來建立新的初始管理員。新的使用者名不能與以前的管理員使用者相同。

要使用現有的初始管理員使用者：

1. 執行 `tsm reset`，以重設現有的初始使用者。
2. 執行 `tabcmd initialuser`，以建立新的初始管理員。
3. 執行 `tsm reset`，以重設新的管理員使用者。
4. 執行 `tabcmd initialuser`，以重新建立原始初始管理員。

如果您的組織使用 Active Directory 或 LDAP 作為 Tableau 識別身份存放區，則您指定的帳戶和密碼必須與目錄中的帳戶相符。

### 概要

`tsm reset[option] [global options]`

### 選項

\-d,--delete-all-sessions

可選。

重設伺服器時刪除所有活動使用者會話。

\--request-timeout <timeout in seconds>

可選。

等待指定的時間以完成命令。預設值為 1800（30 分鐘）。

## 全域選項

\-h, --help

可選。

顯示命令說明。

\-p, --password <password>

在會話不是活動狀態的情況下為必需，`-u` 或 `--username` 也為必需。

為在 `-u` 或 `--username` 中指定的使用者指定密碼。

如果密碼包括窗格或特殊字元，請將其括在引號中：

`--password 'my password'`

\-s, --server https://<hostname>:8850

可選。

對 Tableau 服務管理器使用指定的位址。URL 必須以 `https` 開頭（包括連接埠 8850），並使用伺服器名稱而不是 IP 位址。例如 `https://<tsm_hostname>:8850`。如果沒有指定伺服器，則假定為 `https://<localhost | dnsname>:8850`。

\--trust-admin-controller-cert

可選。

使用此旗標來信任 TSM 控制器上的自我簽署憑證。如需有關憑證信任和 CLI 連線的詳細資訊，請參閱[連接 TSM 用戶端](https://help.tableau.com/current/server-linux/zh-tw/tsm_overview.htm#Connecti)。

\-u, --username <user>

在會話不是活動狀態的情況下為必需，`-p` 或 `--password` 也為必需。

請指定使用者名稱。如果未包括此選項，則使用您登入所使用的認證執行該命令。
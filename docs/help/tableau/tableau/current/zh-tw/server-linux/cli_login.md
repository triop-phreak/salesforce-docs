---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 513fc83de0a5724ad026cee7721fc7b3ee87422a7044fe3fe54fcb7a19eab182
title: tsm login
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/cli_login.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/cli_login.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3bba47a3698f25f6eb51463a27d0ef5b3ffe5c72fb4737337b98651d430089e4
description: Reference for the tsm login command to log in to Tableau Services Manager from a remote node.
---
[跳至主要內容](#main-content)

# tsm login

使用 `tsm login` 命令從遠端節點登入 Tableau Services Manager。

如果您登入的帳戶是 TSM-authorized 群組的成員，就不需要在本機執行 tsm CLI 時提供認證以執行命令。如需詳細資訊，請參閱[藉由　tsm CLI　進行驗證](https://help.tableau.com/current/server-linux/zh-tw/tsm.htm#Authenti)。

### 概要

`tsm login [global options]`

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
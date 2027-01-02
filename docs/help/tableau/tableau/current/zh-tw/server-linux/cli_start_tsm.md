---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 67b0a5a3d7e1c324f4d5fa41674af16efb3672b8c242672ced257c44c8e8ff64
title: tsm start
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/cli_start_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/cli_start_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83ac9c58a5e0933e9af82c1271309674d479e0b2acc312fba9f852ff5df274f0
description: Reference for the tsm start command to start Tableau Server.
---
[跳至主要內容](#main-content)

# tsm start

您可以使用 `tsm start` 命令啟動 Tableau Server。如果伺服器已經在執行，此命令就不會有任何作用。

### 概要

`tsm start [option][global options]`

### 選項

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
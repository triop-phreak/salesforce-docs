---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 602955fbe710ad2664655bfce6e49127891fa7e2b606dcad5a0e9090063b52fe
title: tsm stop
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/cli_stop_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/cli_stop_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 197510f6e02289826d189fc9b7b434065636af7b9035694fe31b47782f8155ba
description: Reference for the tsm stop command to stop Tableau Server.
---
[跳至主要內容](#main-content)

# tsm stop

您可以使用 `tsm stop` 命令停止 Tableau Server。如果 Tableau Server 已經停止，此命令就不會有任何作用。

### 概要

`tsm stop [option] [global options]`

### 選項

\--ignore-node-status <nodeID>

選用。

在判斷伺服器是否已停止時，忽略指定的一或多個節點的狀態。這在刪除錯誤節點時會很有用。請用逗號分隔多個節點。

例如，若節點 2、3 和 5 沒有正確回應：`tsm stop --ignore-node-status node2,node3,node5`

**附註：**在 2020.1 版中新增的選項

\--request-timeout <timeout in seconds>

選用。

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
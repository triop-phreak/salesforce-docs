---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aeed832fff8962dbea0d372282a3545b675957eccf5e715b9065d39a8688c680
title: tsm status
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/cli_status_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/cli_status_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b792d42e1302780b5b2b66b1ac1310fc691527035af0461c054614dff3e75ede
description: Reference for the tsm status command to display the status of Tableau Server services and nodes.
---
[跳至主要內容](#main-content)

# tsm status

您可以使用 `tsm status` 指令顯示 Tableau Server 的狀態以及作為 Tableau Server 一部分執行的個別服務(處理序)。

### 概要

`tsm status [global options]`

### 選項

\-v, --verbose

可選。

顯示 Tableau Server 叢集中每個節點的狀態。

`tsm status` 將傳回 Tableau Server 節點的以下潛在狀態之一：

- `RUNNING`：節點正在執行，任何服務或處理序均無錯誤狀態。
- `DEGRADED`：節點在一個或多個主要服務(如存放庫)中執行，處於錯誤狀態。若您有一個訊息服務執行個體且發生故障，Tableau Server 將繼續執行，但狀態顯示為降級，且事件訊息可能會遺失。有關詳情，請參閱 [Tableau Server 訊息傳送服務](https://help.tableau.com/current/server-linux/zh-tw/server_process_messaging_service.htm)。
- `ERROR`：所有主要服務或處理序在節點上處於錯誤狀態。
- `STOPPED`：節點已停止，沒有錯誤狀態。

使用 `--verbose` 選項執行 `tsm status` 時，TSM 將傳回各個別服務（處理序）的狀態。可能的狀態訊息包括：

- `is running`：服務正在執行。
- `status is unavailable`：無法判斷狀態 - 例如在啟動服務時。
- `is in a degraded state`：服務正在執行，但傳回錯誤。此狀態表示服務無法正確安裝、未配置或以某種方式失敗。
- `is in an error state`：服務正在執行，但傳回錯誤。此狀態表示未能正確安裝或者尚未設定服務。
- `is synchronizing`：檔案存放區處理序與檔案存放區的另一個執行個體同步。
- `is decommissioning`：正在停止使用檔案存放區處理序。
- `is running (Active Repository)`：使用中的存放庫正在執行。這是預期狀態。
- `is running (Passive Repository)`：被動存放庫正在執行。當配置了兩個存放庫時，這是預期狀態。
- `is stopped`：服務已停止。這不表示服務處於錯誤或問題狀態。某些服務僅於需要時執行(例如資料庫維護服務)。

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
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f332fb48bab638ccdd6c8767d2dcfcfa6d57d1effa08cea67dcc726b834e19df
title: tsm data-access
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/cli_data-access.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/cli_data-access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 177a09a5efc62be0ea1811bfb893d55833a202da7c4a112204516d6d5d256e28
description: Reference for tsm data-access commands to configure caching, repository access, SAML, and WDCs.
---
[跳至主要內容](#main-content)

# tsm data-access

您可以使用 `tsm data-access` 命令設定資料快取、啟用或停用資料存放庫存取、為單一登入啟用 SAML，以及設定 Web 資料連接器 (WDC) 的設定。

- cache
    - [data-access caching list](#caching-list)
    - [data-access caching set](#caching-set)
- repository
    - [repository-access disable](#repository-access-disable)
    - [repository-access enable](#repository-access-enable)
    - [repository-access list](#repository-access-list)
- set-saml-delegation
    - [set-saml-delegation configure](#set-saml-config)
    - [set-saml-delegation disable](#set-saml-disable)
    - [set-saml-delegation enable](#set-saml-enable)
- web-data-connectors
    - [web-data-connectors add](#web-data-connectors-add)
    - [web-data-connectors allow](#web-data-connectors-allow)
    - [web-data-connectors delete](#web-data-connectors-delete)
    - [web-data-connectors list](#web-data-connectors-list)

## tsm data-access caching list

顯示資料連線緩存設定。若要詳細瞭解資料連線快取設定，請參閱[設定資料快取](https://help.tableau.com/current/server-linux/zh-tw/config_cache.htm)。

### 概要

`tsm data-access caching list [global options]`

## tsm data-access caching set

設定資料連線緩存設定。若要詳細瞭解資料連線快取設定，請參閱[設定資料快取](https://help.tableau.com/current/server-linux/zh-tw/config_cache.htm)。

### 概要

`tsm data-access caching set [options] [global options]`

### 選項

\-r, --refresh-frequency

選用。

設定使用對基礎資料來源的新查詢重新整理緩存資料的頻率。您可以指定一個數位，定義應將資料緩存的最長時間（分鐘）。您還可以指定 **low** 以盡可能長時間緩存和重用資料，或指定 **always**（相當於 **0**）以在每次載入頁面時重新整理資料。如果未指定此選項，其預設值為 **low**。

## tsm data-access repository-access disable

為預設遠端使用者禁用對 Tableau PostgreSQL 資料庫的外部存取。這將不會停用從 localhost 進行的存取。

### 概要

`tsm data-access repository-access disable [options] [global options]`

### 選項

\--repository-username <username>

必要。

具有資料存放庫存取權限的使用者名（**tableau** 或 **readonly**）。

\--request-timeout <timeout in seconds>

選用。

等待指定的時間以完成命令。預設值為 1500（25 分鐘）。

\--ignore-prompt

選用。

隱藏重新啟動提示並重新啟動 Tableau Server。

## tsm data-access repository-access enable

啟用對 Tableau PostgreSQL 資料庫的存取。

預設情況下，PostgreSQL 流量使用埠 8060 (TCP)。如果執行本地防火牆，請確保為此埠允許流量。若要變更 PostgreSQL 埠，請參閱[非動態對應的埠](https://help.tableau.com/current/server-linux/zh-tw/ports.htm#PortsNotDynamic)。

### 概要

`tsm data-access repository-access enable [options] [global options]`

### 選項

\--repository-password <password>

必要。

設定（或變更）用於存取指定使用者名的資料存放庫的密碼。

\--repository-username <username>

必要。

具有資料存放庫存取權限的使用者名（**tableau** 或 **readonly**）。

\--request-timeout <timeout in seconds>

選用。

等待指定的時間以完成命令。預設值為 1500（25 分鐘）。

\--ignore-prompt

選用。

隱藏重新啟動提示並重新啟動 Tableau Server。

## tsm data-access repository-access list

列出具有 Tableau PostgreSQL 資料庫存取權限的使用者。

### 概要

`tsm data-access repository-access list [global options]`

## tsm data-access set-saml-delegation configure

為 SAML SAP HANA 設定單一登入，使 Tableau Server 能夠充當為進行 SAP HANA 資料連線的使用者提供單一登入的身分識別提供者 (IdP)。

### 概要

`tsm data-access set-saml-delegation configure [options] [global options]`

### 選項

\-kf, --cert-key <cert-key>

選用。

SAML 憑證金鑰檔案。

\-cf, --cert-file <file-path>

選用。

SAML 憑證檔案的位置。

\-uf, --username-format <username-format>

選用。

使用者名稱格式。有效的格式鍵值是：「username」、「domain\_and\_username」和「email」。

\-uc,--username-case <username-case>

選用。

使用者名稱大小寫。有效的大小寫鍵值是：「小寫」、「大寫」和「保留」。

。

## tsm data-access set-saml-delegation disable

停用 SAML SAP HANA 單一登入。

### 概要

`tsm data-access set-saml-delegation disable [global options]`

## tsm data-access set-saml-delegation enable

啟用 SAML SAP HANA 單一登入。

### 概要

`tsm data-access set-saml-delegation enable [global options]`

## tsm data-access web-data-connectors add

將 Web 資料連接器 (WDC) 新增到 WDC 安全清單。

### 概要

`tsm data-access web-data-connectors add [options] [global options]`

### 選項

\-n, --name <name>

必要。

將顯示在 Tableau Server「資料來源」頁面上的 WDC 的名稱。此名稱必須括在單引號 (') 或雙引號 (") 中。若名稱包含空格，請使用雙引號 (")。

\-sec, --secondary <secondary-URL-1>, <secondary-URL-2>

若 WDC 使用從屬網域，則為必需。

以逗號分隔的 URL 清單，表明連接器可以向哪些網域發出請求或從中接收資料，例如，外部 JavaScript 程式庫、REST API 或本機檔案。不要引用 URL。若要將整個網域新增到此次要安全清單，可以在 URL 的末尾使用萬用字元運算式 `.*`，如以下範例中所示：`https://www.example.com/.*`

請注意，在 Windows 上，可以在萬用字元兩邊加上括號 `(.*)`，但這不是必需的。在 Linux 上，括號會導致錯誤。請使用 `.*` 作為萬用字元。

若不知道 WDC 是否使用從屬網域，或者何謂從屬網域，可能需要聯絡 WDC 的開發人員。還可以選擇使用 `http://.*` 和 `https://.*` 萬用字元 URL 來允許所有網域。但是，為提高安全性，我們強烈建議使用更為特定的 URL。

\--url <URL>

必要。

WDC 的 URL（格式為 `<scheme>://<host>:<port>/<path>`，例如 `https://www.tableau.com:443/example/`）。對於許多 WDC，<連接埠>的值為 443，這是用於 HTTPS 的預設連接埠，但是可以透過在 Tableau Server 或 Tableau Cloud 上查看資料來源詳細資訊來檢查適用於連接器的值。請注意，不能將萬用字元 (`.*`) 用作 WDC URL 的一部分。

## tsm data-access web-data-connectors allow

啟用或停用WDC 重新整理。此外，還可在 Tableau Server 上允許或停用使用 WDC。

### 概要

`tsm data-access web-data-connectors allow [options] [global options]`

### 選項

使用一個或兩個選項。至少需要 `--refreshes` 或 `--type` 中的一個。

\-r, --refreshes <refreshes-allowed>

若已指定 `--type`，則為可選。

設定為 `false`，以不允許 WDC 重新整理，或設定為 `true`，以允許 WDC 重新整理。

\-t, --type <WDC-allowed>

若已指定 `--refreshes` ，則為可選。

設定為 `none`，以不允許在 Tableau Server 上使用 WDC（並從備份中忽略 WDC），或設定為 `all`，以允許使用 WDC。

## tsm data-access web-data-connectors delete

從 Tableau Server 安全清單中刪除指定的 WDC 或所有 WDC。

### 概要

`tsm data-access web-data-connectors delete [options] [global options]`

### 選項

\--all

選用。

此選項將刪除所有 WDC。

\--url <URL>

選用。

要刪除的 WDC 的 URL。

## tsm data-access web-data-connectors list

列出當前位於安全清單上的所有 WDC。

### 概要

`tsm data-access web-data-connectors list [options] [global options]`

### 選項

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
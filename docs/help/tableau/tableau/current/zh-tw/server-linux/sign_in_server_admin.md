---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5ba35895f5811e41eb6232c6e5abebbfec4e9c1e4cf6463d08f0854fbdc8c4e
title: 登入 Tableau Server 管理區域
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/sign_in_server_admin.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/sign_in_server_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e20a0aafa2402f847e94fdcdb7e5cdfb5fb6377c2022e6b257a6440908a4c754
description: Sign in to the Tableau Server admin area as a server administrator.
---
[跳至主要內容](#main-content)

# 登入 Tableau Server 管理區域

作為 Tableau Server 的伺服器管理員，您可以存取管理設定以設定網站、使用者、專案以及執行其他內容相關工作。

如果要變更諸如處理器、快取、驗證、分散式部署及其他相關設定等伺服器設定，請參閱[登入到 Tableau 服務管理員 Web UI](https://help.tableau.com/current/server-linux/zh-tw/sign_in_tsm.htm)。

如果執行 Tableau Desktop，並且想要登入到 Tableau Server 以發佈或存取內容和資料來源，請參閱[在 Tableau Desktop 中登入 Tableau Server](https://help.tableau.com/current/pro/desktop/zh-tw/sign_in_server.htm)。

下面介紹如何登入到 Tableau Server 管理頁面：

1. 開啟瀏覽器，並輸入伺服器 URL。URL 的一些範例如下所示：
    
    `http://localhost/`（如果在伺服器電腦上直接工作）
    
    `http://MarketingServer/`（如果您知道伺服器的名稱）
    
    `http://10.0.0.2/`（如果您知道伺服器的 IP 地址）
    
    如果伺服器_未_使用埠 80，則需要在 URL 中包括埠號，如以下範例中所示：
    
    `http://localhost:8000/`
    
    `http://MarketingServer:8080/`
    
    `http://10.0.0.2:8888/`
    
    ... 其中 `8000`、`8080` 或 `8888` 是您設定的埠。
    
    Tableau Server 顯示以下頁面之一，具體取決於是否已設定[身份集區](https://help.tableau.com/current/server-linux/zh-tw/identity_pools.htm)：
    
    - 沒有設定身份集區時，會顯示一個頁面供您輸入使用者名稱和密碼。
        
        ![Tableau 登入螢幕，包含使用者名稱和密碼欄位。](/tableau/current/zh-tw/server-linux/zh-tw/Img/idpools_no_landing_page.png)
    
    - 設定身份集區後，Tableau Server 登陸頁面會顯示主要（初始集區（已設定 TSM））和次要（身份集區）登入選項。
        
        ![Tableau 登入著陸頁面，為總承包商和顧問提供單獨的登入選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/idpools_landing_page.png)
2. 輸入您在完成安裝 Tableau Server 時建立的伺服器管理員認證。
    
    然後，您將進入 \[預設\] 網站的主頁面，可以建立使用者、網站並管理內容。

## 重設伺服器管理員帳戶和密碼

若丟失初始伺服器管理員帳戶的密碼，請執行以下命令：

1. [tsm reset](https://help.tableau.com/current/server-linux/zh-tw/cli_reset_tsm.htm)。
2. `tabcmd initialuser`。請參閱[initialuser](https://help.tableau.com/current/server-linux/zh-tw/tabcmd_cmd.htm#initialu)。

## 此區段的其他文章
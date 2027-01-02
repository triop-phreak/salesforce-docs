---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5961e45e2558124c4895bd8d48307e28b7b82ed1d5047f28838560d01866ac63
title: 登入到 Tableau 服務管理員 Web UI
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/sign_in_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/sign_in_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f1dea9518526592456c0e957a1305b17da7b50c082a005f5fc7710487cc296c
description: Sign in to the Tableau Services Manager (TSM) web UI.
---
[跳至主要內容](#main-content)

# 登入到 Tableau 服務管理員 Web UI

本主題介紹如何登入到 Tableau 服務管理員 (TSM) Web UI。TSM 網頁用於設定 Tableau Server 設定，例如使用者驗證、伺服器處理序、緩存以及其他伺服器相關設定。您也可以透過命令列 shell 設定 TSM。請參閱 [tsm 命令列參考](https://help.tableau.com/current/server-linux/zh-tw/tsm.htm)。

> [!IMPORTANT]
> 
> **重要資訊：**登入 TSM 與登入 Tableau Server _不同_。TSM 主要用於設定伺服器，而且在執行 TSM 的電腦上需要具有管理權限的帳戶。視您企業的組織方式而定，TSM 管理員可以是沒有 Tableau Server 帳戶的使用者。Tableau Server 管理員可以存取管理頁面，以建立和編輯網站、使用者、產品及其他與內容相關的工作。有關以 Tableau Server 管理員身分登入 Tableau Server 的資訊，請參閱[登入 Tableau Server 管理區域](https://help.tableau.com/current/server-linux/zh-tw/sign_in_server_admin.htm)。

如果執行 Tableau Desktop，並且想要登入到 Tableau Server 以發佈或存取內容和資料來源，請參閱[在 Desktop 中登入 Tableau Server](https://help.tableau.com/current/pro/desktop/zh-tw/sign_in_server.htm)。

## 需求

- 用於登入 TSM 的帳戶必須具有在安裝 Tableau Server 的本機電腦上進行變更的授權。
    
    具體而言，用於登入 TSM 的帳戶必須是在初始化過程中建立的 TSM 授權群組的成員。[TSM 授權群組](https://help.tableau.com/current/server-linux/zh-tw/tsm_overview.htm#TSM)的預設名稱為 `tsmadmin`。
    
    若要檢視 TSM 授權群組中的使用者帳戶，請在 Bash shell 中執行以下命令：此範例使用預設群組名稱 `tsmadmin`:
    
    `grep tsmadmin /etc/group`
    
    如果使用者帳戶不在該群組中，請執行以下命令，將使用者新增到 `tsmadmin` 群組：
    
    `sudo usermod -G tsmadmin -a <username>`
    
    Linux 版 Tableau Server 的核心驗證方案依賴於 PAM。有關 TSM 管理的 PAM 整合的詳細資訊，請參閱 [TSM 驗證](https://help.tableau.com/current/server-linux/zh-tw/tsm_overview.htm#Authenti)。
- 如果您執行 Tableau Server 的分散式部署，請輸入執行初始節點之電腦的主機名稱或 IP 位址。如上述所指定，您輸入的認證必須具有執行初始節點之電腦的管理存取權限。
- 在伺服器 URL 中指定 HTTPS 協定。Tableau Server 將在安裝過程中安裝自簽署憑證。因此，必須將協議指定為 `https`。有關自我簽署憑證和 TSM 連線憑證信任的詳細資訊，請參閱[連接 TSM 用戶端](https://help.tableau.com/current/server-linux/zh-tw/tsm_overview.htm#Connecti)。
- 在 URL 中指定 TSM Web UI 的連接埠 (`8850`)。
- 如果執行本機防火牆，請開啟連接埠 8850。請參閱[設定本機防火牆](https://help.tableau.com/current/server-linux/zh-tw/config_firewall_linux.htm)。
- 您必須指定執行 TSM 之電腦的主機名稱或 IP 位址。若已在 Tableau Server 設定負載平衡或 Proxy 解決方案，請勿指定負載平衡器或 Proxy 地址。
- 作為安全最佳實踐，請勿在網際網路中公開 TSM 連接埠（預設情況下， `8850`）。

## 登入到 TSM Web UI

1. 開啟瀏覽器並輸入 Tableau Server URL，並附加專用的 TSM Web UI 埠。
    
    URL 的一些範例如下所示：
    
    `https://localhost:8850/`（如果在伺服器電腦上直接工作）
    
    `https://MarketingServer:8850/`（如果您知道伺服器的名稱）
    
    `https://10.0.0.2:8850/`（如果您知道伺服器的 IP 地址）
2. 在出現的登入頁面中，輸入您的管理員使用者名和密碼。
    
    **附註：**Tableau Server 會在安裝過程中建立和設定自簽署憑證。此憑證用於對到 TSM Web UI 的流量進行加密。由於它是自簽署憑證，因此您的瀏覽器預設情況下將不會信任它。因此，您的瀏覽器將在允許您連線之前顯示一條警告，指明憑證的可信度。
    
    ![Tableau 服務管理員的登入頁面要求具有本機管理權限的帳戶](/tableau/current/zh-tw/server-linux/zh-tw/Img/login-tsm-gui.png)
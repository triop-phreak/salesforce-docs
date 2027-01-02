---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b448b5376f0f511f20216b3594267325d553f5470bb81c83cb339237b671677
title: 登入到 Tableau 服務管理員 Web UI
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/sign_in_tsm.md
canonical_url: https://help.tableau.com/current/server/zh-tw/sign_in_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b16684b22dec63086c7fea35f8de7bbcf931468dc4d42a202ebebcbfae5d95b4
description: Sign in to the Tableau Services Manager (TSM) web UI.
---
[跳至主要內容](#main-content)

# 登入到 Tableau 服務管理員 Web UI

本主題介紹如何登入到 Tableau 服務管理員 (TSM) Web UI。TSM 網頁用於設定 Tableau Server 設定，例如使用者驗證、伺服器處理序、緩存以及其他伺服器相關設定。您也可以透過命令列 shell 設定 TSM。請參閱 [tsm 命令列參考](https://help.tableau.com/current/server/zh-tw/tsm.htm)。

> [!IMPORTANT]
> 
> **重要資訊：**登入 TSM 與登入 Tableau Server _不同_。TSM 主要用於設定伺服器，而且在執行 TSM 的電腦上需要具有管理權限的帳戶。視您企業的組織方式而定，TSM 管理員可以是沒有 Tableau Server 帳戶的使用者。Tableau Server 管理員可以存取管理頁面，以建立和編輯網站、使用者、產品及其他與內容相關的工作。有關以 Tableau Server 管理員身分登入 Tableau Server 的資訊，請參閱[登入 Tableau Server 管理區域](https://help.tableau.com/current/server/zh-tw/sign_in_server_admin.htm)。

如果執行 Tableau Desktop，並且想要登入到 Tableau Server 以發佈或存取內容和資料來源，請參閱[在 Desktop 中登入 Tableau Server](https://help.tableau.com/current/pro/desktop/zh-tw/sign_in_server.htm)。

## 需求

- 用於登入 TSM 的帳戶必須具有在安裝 Tableau Server 的本機電腦上進行變更的授權。
    
    預設情況下，用於登入 TSM 的帳戶必須為已安裝 Tableau Server 的 Windows 電腦上管理員群組的成員。或者，可以為 TSM 管理指定 Windows 群組。請參閱[設定自訂 TSM 管理群組](https://help.tableau.com/current/server/zh-tw/security_tsm_admin_group.htm)。
- 如果您執行 Tableau Server 的分散式部署，請輸入執行初始節點之電腦的主機名稱或 IP 位址。如上述所指定，您輸入的認證必須具有執行初始節點之電腦的管理存取權限。
- 在伺服器 URL 中指定 HTTPS 協定。Tableau Server 將在安裝過程中安裝自簽署憑證。因此，必須將協議指定為 `https`。有關自我簽署憑證和 TSM 連線憑證信任的詳細資訊，請參閱[連接 TSM 用戶端](https://help.tableau.com/current/server/zh-tw/tsm_overview.htm#Connecti)。
- 在 URL 中指定 TSM Web UI 的連接埠 (`8850`)。
- 如果執行本機防火牆，請開啟連接埠 8850。
- 您必須指定執行 TSM 之電腦的主機名稱或 IP 位址。若已在 Tableau Server 設定負載平衡或 Proxy 解決方案，請勿指定負載平衡器或 Proxy 地址。
- 作為安全最佳實踐，請勿在網際網路中公開 TSM 連接埠（預設情況下， `8850`）。

## 登入到 TSM Web UI

1. 開啟瀏覽器並輸入 Tableau Server URL，並附加專用的 TSM Web UI 埠。
    
    URL 的一些範例如下所示：
    
    `https://localhost:8850/`（如果在伺服器電腦上直接工作）
    
    `https://MarketingServer:8850/`（如果您知道伺服器的名稱）
    
    `https://10.0.0.2:8850/`（如果您知道伺服器的 IP 地址）
2. 在出現的登入頁面中，輸入您的管理員使用者名和密碼。
    
    **附註：**Tableau Server 會在安裝過程中建立和設定自簽署憑證。此憑證用於對到 TSM Web UI 的流量進行加密。由於它是自簽署憑證，因此您的瀏覽器預設情況下將不會信任它。如果要從遠端電腦登入 TSM Web UI（即不在 Tableau Server 叢集中)，在允許您連線之前，瀏覽器將顯示關憑證可信任性的警告。
    
    ![Tableau 服務管理員的登入頁面要求具有本機管理權限的帳戶](/tableau/current/zh-tw/server/zh-tw/Img/login-tsm-gui.png)
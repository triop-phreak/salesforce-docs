---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c2403146cd035686ae75193abe73fafca4446fde360e8325f43d7f9ffe5ce642
title: 快速啟動安裝
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/jumpstart.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/jumpstart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 90ac97e7a9ed6bfc0a06d6c5c01fa534088d4b5722a99dffeafba9fb3768fec1
description: Perform a basic, quick-start installation of Tableau Server.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 快速啟動安裝

本主題提供使用命令列執行 Tableau Server 的基本快速啟動安裝所需的所有步驟。此處所述的設定旨在提供在執行受支援的 CentOS 或 Linux Ubuntu 發行版的電腦上安裝 Tableau Server 時最快捷、最簡單的途徑。使用此過程作為方法，在實際部署伺服器之前嘗試 Tableau Server 安裝、管理和使用者體驗。

**重要資訊**：請勿將此過程用作將 Tableau Server 部署到生產環境中的獨立資源。若要將 Tableau Server 部署到生產環境中，請參閱[安裝和設定 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/install_config_top.htm) 中的內容。

本主題中的過程將安裝具有以下特徵的適用於 Linux 的 Tableau Server 執行個體：

- 作業系統：支援的類似 RHEL 的 Linux 發行版本或 Ubuntu。（自 2022 年 7 月起，Tableau 不再支援 Debian 發行版。有關詳細資訊，請參閱[此 Tableau 社群貼文](https://community.tableau.com/s/news/a0A4T0000011xDOUAY/debian-end-of-life)。）
- 身分識別存放區：本機驗證
- 閘道埠: 80
- Tableau Server 管理員帳戶：admin

## 開始之前

檢閱[安裝之前...](https://help.tableau.com/current/server-linux/zh-tw/requ.htm)主題。下面的過程假設您已經在合規的硬體上按照本主題中指定的環境要求安裝了 Linux。

請注意，您安裝該軟體所在的電腦必須符合[Tableau Server 的最低硬體需求和推薦設定](https://help.tableau.com/current/server-linux/zh-tw/server_hardware_min.htm)中規定的最低硬體要求。安裝程式不會將 Tableau Server 安裝到不符合最低硬體要求的系統上。

## 步驟 1：安裝 Tableau Server 包並啟動 Tableau 服務管理員

使用發行版本的套裝軟體管理器安裝 Tableau Server，然後執行指令碼以初始化 Tableau 服務管理員 (TSM)。Tableau 服務管理員是用於安裝、設定和管理 Tableau 服務的管理工具集。

安裝的套裝軟體附帶初始化指令碼。有關詳情，請參閱[安裝和初始化 TSM](https://help.tableau.com/current/server-linux/zh-tw/setup.htm)。

1. 以具有 `sudo` 存取權限的使用者身分登入到要在其中安裝 Tableau Server 的電腦。
2. 巡覽到您將 Tableau Server 套裝軟體複製到的目錄。
3. 使用套裝軟體管理器來安裝 Tableau Server 套裝軟體。
    
    請勿安裝到使用符號連結的位置或網路檔案系統 (NFS) 磁碟區中的目錄。
    
    - 在 RHEL-like 發行版中（包括 CentOS）執行以下命令，其中 `<version>` 已格式化為「主要-次要-維護」（例如：`2019-2-5`）：
        
        `sudo yum update`
        
        `sudo yum install tableau-server-<version>.x86_64.rpm`
        
        **附註：**當您使用 `yum` 安裝 Tableau Server 時，將會自動下載和安裝所有相依套件。這是安裝 Tableau 的首選方法。如果組織不允許您使用 `yum` 並且必須使用 `rpm -i` 進行安裝，則您還必須單獨安裝相依套件。
    - 在 Ubuntu 上，執行以下命令，其中 `<version>` 已格式化為「主要-次要-維護」（例如：`2019-2-5`）：
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-server-<version>\_amd64.deb
4. 巡覽到 `scripts` 目錄：
    
    cd /opt/tableau/tableau\_server/packages/scripts.<version\_code>/
    
    ：更新環境設定。
5. 執行以下指令碼以啟動 TSM：
    
    `sudo ./initialize-tsm --accepteula`
6. 初始化完成後，關閉終端會話：
    
    `exit` 或 `logout`

## 步驟 2：啟用並註冊 Tableau Server

設定 Tableau Server 之前，您必須啟用授權並註冊。有關詳情，請參閱[啟用並註冊 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/activate.htm)。

1. 開啟 \[Bash\] 工作階段，並使用先前執行 `initialize-tsm` 的相同帳戶登入。
2. 啟用 Tableau Server 授權。執行以下命令：
    
    `[tsm licenses](https://help.tableau.com/current/server-linux/zh-tw/cli_licenses_tsm.htm) activate -k <license_key>`
3. 註冊 Tableau Server組建一個可以透過執行以下命令來編輯的範本：
    
    `[tsm register](https://help.tableau.com/current/server-linux/zh-tw/cli_register_tsm.htm) --template > /path/to/registration_file.json`
4. 開啟文字編輯程式，填寫註冊檔，進行儲存，然後透過以下命令進行傳遞：
    
    `[tsm register](https://help.tableau.com/current/server-linux/zh-tw/cli_register_tsm.htm) --file /path/to/registration_file.json`

## 步驟 3：設定本機身分識別存放區

您必須設定身分識別存放區設定。此過程將安裝設定身分識別存放區簡化成本機驗證。預設情況下安裝了工作簿範例。有關自訂這些預設值的詳情，請參閱[設定初始節點設定](https://help.tableau.com/current/server-linux/zh-tw/config_general.htm)。

- 使用以下命令傳遞組態檔：
    
    ``[tsm settings](https://help.tableau.com/current/server-linux/zh-tw/cli_settings_tsm.htm) import -f `/opt/tableau/tableau_server/packages/scripts.<version_code>/`config.json``

## 步驟 4：完成安裝

安裝的最後步驟是應用變更、初始化和啟動 TSM，然後建立管理帳戶。有關這些步驟的更多詳細資訊，請參閱[設定初始節點設定](https://help.tableau.com/current/server-linux/zh-tw/config_general.htm)。

1. 應用前面步驟中所進行的設定。執行以下命令：

`[tsm pending-changes](https://help.tableau.com/current/server-linux/zh-tw/cli_pending-changes.htm) apply`

3. 初始化並啟動 Tableau Server執行以下命令：

`[tsm initialize](https://help.tableau.com/current/server-linux/zh-tw/cli_initialize_tsm.htm) --start-server --request-timeout 1800`

5. 建立 Tableau Server 管理員帳戶。執行以下命令：
    
    `tabcmd [initialuser](https://help.tableau.com/current/server-linux/zh-tw/tabcmd_cmd.htm#initialu) --server 'localhost:80' --username 'admin' --password '<password>'`
    
    其中 `'<password>'` 是強式密碼。將密碼和其他參數括在單引號內。

使用您建立的 `admin` 帳戶存取 Tableau Server 管理員網頁。請參閱[登入 Tableau Server 管理區域](https://help.tableau.com/current/server-linux/zh-tw/sign_in_server_admin.htm)。

## 步驟 5：安裝 PostgreSQL 驅動程式

若要驗證 Tableau Server 是否已安裝並正常執行以及查看內建管理檢視，您必須安裝 PostgreSQL 驅動程式。

1. 從[驅動程式下載頁面](https://www.tableau.com/zh-tw/support/drivers)下載 PostgreSQL 驅動程式。
2. 將 .jar 檔案複製到此資料夾（可能必須手動建立）：`/opt/tableau/tableau_driver/jdbc`。
3. 重新啟動 TSM：
    
    `tsm restart`
4. 要驗證安裝的驅動程式，請巡覽到 Tableau Server 中的[管理檢視](https://help.tableau.com/current/server-linux/zh-tw/adminview.htm) 。
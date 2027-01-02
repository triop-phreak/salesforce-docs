---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d427313852c9d2de040dd9cdfd2d84a1272143b65e9dd4241c448f4d3dd1631d
title: 單一伺服器升級 ─ 執行設定
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server-upgrade-baseline-singlenode-setup.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server-upgrade-baseline-singlenode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dea34d492b0286e19f18e55aefbcc58efda621fa965f8b0dd9ecccda7cc85680
description: Run Setup to upgrade a single-node Tableau Server installation.
---
[跳至主要內容](#main-content)

# 單一伺服器升級 ─ 執行設定

## 執行安裝程式

按照以下步驟來升級 Tableau Server 的單一節點安裝。

1. 以具有 sudo 存取權限的使用者身分登入到要升級的電腦。
2. 巡覽到您複製 `.rpm` 或 `.deb` Tableau Server 套件的目錄所在位置。
3. 使用套裝軟體管理器來安裝 Tableau Server 套裝軟體。
    
    必須將新版本安裝到與現有版本相同的位置。所有節點中的安裝位置必須相同。請勿安裝到使用符號連結的位置或網路檔案系統 (NFS) 磁碟區中的目錄。
    
    - 在類似 RHEL 的發行版（包括 CentOS）上，您可以選取將 Tableau 安裝至非預設位置。
        
        - **預設位置** - 若要安裝到預設位置 (`/opt/tableau/tableau_server`)，請執行以下命令，其中 `<version>` 已格式化為「主要-次要-維護」（例如：`2025-3-5`）：
            
            `sudo yum update`
            
            `sudo yum install tableau-server-<version>.x86_64.rpm`
        - **非預設位置**—若要安裝至非預設位置，您必須使用 `rpm -i`。您也需要安裝所有相依的套件。請參閱下面的附註。
            
            執行以下命令：
            
            sudo rpm -i --prefix /preferred/install/path tableau-server.rpm
        
        **附註：**當您使用 `yum` 安裝 Tableau Server 時，將會自動下載和安裝所有相依套件。這是安裝 Tableau 的首選方法。如果您要安裝非預設位置，或組織不允許您使用 `yum` 並且必須使用 `rpm -i` 進行安裝，則您還必須單獨安裝相依套件。如需有關安裝相依套件的資訊，請參閱[在執行 Linux 的無網路連線電腦上安裝 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/install_air_gapped.htm#InstallAirgap)。
    - 在 Ubuntu 上，執行以下命令，其中 `<version>` 已格式化為「主要-次要-維護」（例如：`2019-2-5`）：
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-server-<version>\_amd64.deb
4. 執行升級指令碼。
    
    如果在執行指令碼時未停止 Tableau Server，則該指令碼將告知您，並嘗試停止伺服器。您也可以選擇先停止伺服器，然後再使用 `tsm stop` 命令以執行指令碼。必須停止 Tableau Server 才能完成升級。
    
    sudo /opt/tableau/tableau\_server/packages/scripts.<version\_code>/upgrade-tsm --accepteula
    
    其中 `<version_code>` 是要升級到的新版本完整格式，例如 `scripts.20183.18.1128.2033`。
    
    升級時，指令碼會使用您登入的帳戶執行。出現提示時，請輸入您的密碼。有關詳情，請參閱[更新功能 - 升級前須知事項](https://help.tableau.com/current/server-linux/zh-tw/upgrade_know_before.htm#NoPasswordUpgrade-19-3)。您可以使用 `-u` 選項，並在初始節點的電腦上指定具有管理權限的使用者，以指定具有管理權限的不同使用者。系統將提示您輸入管理使用者的密碼。
    
    若要查看 `upgrade-tsm` 指令碼所有可用的選項，請使用 `-h` 選項。例如： 
    
    sudo /opt/tableau/tableau\_server/packages/scripts.<version\_code>/upgrade-tsm -h
5. 升級完成後，結束終端工作階段，並再次登入。這樣可確保您的工作階段將使用更新的 TSM 版本。
6. 啟動 Tableau Server：
    
    `tsm start`

繼續閱讀[確認 Tableau Server 升級](https://help.tableau.com/current/server-linux/zh-tw/server-upgrade-baseline-verify-ug.htm)。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c2ab1e4120780120f7d6a9879ae3dcaeeb56b4d17d3ab1e545b8236a48c6c1b
title: 多節點升級 ─ 執行設定
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb8da374ee10315723f831423d22919e4265c575cee8d274d5bae49aba502773
description: Run Setup on the initial node during a multi-node Tableau Server upgrade.
---
[跳至主要內容](#main-content)

# 多節點升級 ─ 執行設定

## 執行安裝程式

1. 以具有 sudo 存取權限的使用者身分登入到叢集中的初始節點。
2. 巡覽到您在其中複製了 `.rpm` 或 `.deb` 套裝軟體的目錄。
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

繼續閱讀[多節點升級 ─ 在每個節點上執行設定](https://help.tableau.com/current/server-linux/zh-tw/server-upgrade-baseline-multinode-setup-add-nodes.htm)。
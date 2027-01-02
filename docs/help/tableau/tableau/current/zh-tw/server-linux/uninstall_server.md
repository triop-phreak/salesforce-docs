---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38588926c1bad731ae23add8b90b70cb8ccaff56998487ff88c1372e8e6d43d5
title: 卸載 Tableau Server
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/uninstall_server.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/uninstall_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f511cc851bf21219e9ea4f3a87fdc014ca5b0d45cdd9ce7d6b71f28279b1a39
description: Uninstall a version of Tableau Server.
---
[跳至主要內容](#main-content)

# 卸載 Tableau Server

請勿在升級前解除安裝 Tableau。有關升級的詳情，請參閱[升級 Tableau Server (Linux)](https://help.tableau.com/current/server-linux/zh-tw/sug_plan.htm)。

您可以同時安裝多個版本的 Tableau Server。這可讓您在現有版本執行時執行大部分升級，縮短停機時間並減少對使用者造成的影響。升級之後，您可以解除安裝以前版本。這樣做可釋放磁碟空間。您不需要解除安裝以前版本。

本文介紹了升級至更新版本之後，如何解除安裝以前版本。

## 解除安裝和完全移除 Tableau Server

Linux 版 Tableau Server 支援兩種主要「卸載」方案：

- **解除安裝 Tableau Server：**_升級至_新版本的 Tableau Server 之後，您可以解除安裝以前版本以釋放磁碟空間。繼續閱讀關於解除安裝 Tableau 的資訊。
- **移除 Tableau Server：**如果要從電腦中完全移除 Tableau Server，您可以使用 Tableau 提供的指令碼來移除 Tableau Server 及所有相關檔案。_這將移除所有資料以及伺服器元件，因此，只要在確信要將電腦重設為 Tableau 之前的狀態時，才應執行此操作。_如果技術支援部門在排查安裝問題時建議執行此步驟，您可能需要這樣做。我們建議您在移除 Tableau 前建立資料備份。請將該備份檔案儲存到電腦上不屬於 Tableau 安裝的安全位置。在不先解除安裝任何版本的情況下，完全移除 Tableau Server。指令碼將卸載在電腦上找到的所有現有版本。如果已經卸載了現有版本，而現在想要完全移除 Tableau，您可能會發現指令碼在一個臨時位置執行此操作。有關更多詳細資料，請參閱[從電腦中移除 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/remove_tableau.htm)。

## 卸載 Tableau Server 套裝軟體

您可以在升級至更新版本的 Tableau Server 之後，使用此程序解除安裝以前版本的 Tableau Server 套件來釋放磁碟空間。

1. 檢視 environment.bash 檔案，確認目前正在使用哪個 Tableau Server 版本。在命令提示字元處，鍵入：
    
    grep TABLEAU\_SERVER\_DATA\_DIR\_VERSION /etc/opt/tableau/tableau\_server/environment.bash
2. 確定電腦上安裝了 Tableau Server 套裝軟體的哪些版本。
    
    - 在類似於 RHEL 的分發（包括 CentOS）上，執行以下命令：
        
        yum list installed tableau-server"\*"
    - 在 Ubuntu 上，執行以下命令：
        
        apt list --installed tableau-server"\*"
3. 使用套裝軟體管理器移除 Tableau Server 套裝軟體。
    
    - 在類似於 RHEL 的分發（包括 CentOS）上，執行以下命令：
        
        sudo yum remove tableau-server-<version>.x86\_64
    - 在 Ubuntu 上，執行以下命令：
        
        ```
        sudo apt-get purge tableau-server-<version>
        ```

### 重新安裝意外解除安裝的 Tableau Server 套件

請_勿_ 解除安裝目前正在執行版本之 Tableau Server 套件。這樣做會讓伺服器無法使用。若要完全移除 Tableau Server 及其所有檔案，請參閱[從電腦中移除 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/remove_tableau.htm)。

當您為 Tableau Server 的當前執行個體卸載 Tableau Server 套裝軟體時，以下操作將執行：

- 將移除 /opt/tableau/tableau\_server 下的所有檔案。這些檔案是未修改的安裝檔案。
- 將停止和停用 Tableau Server 服務
- 將保留所有 Tableau Server 服務的服務檔案
- 資料檔案保留在原處

如果您意外解除安裝目前執行版本之 Tableau Server 套件，請遵循此程序修正該問題。

解除安裝正在執行的 Tableau Server 執行個體之後重新安裝：

1. 重新安裝您意外解除安裝的版本套件。
2. 執行 `initialize-tsm`。

## 此區段的其他文章
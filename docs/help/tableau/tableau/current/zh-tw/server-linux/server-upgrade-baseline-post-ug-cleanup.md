---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae9ac9a0e1c193baef35658c6730b2efab38f530cedf29c319139ad1eb9415ee
title: 升級後的清理
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e77e31a8495e369f3a1a67210194007794c035a38976153f3d799c0914c9dc49
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[跳至主要內容](#main-content)

# 升級後的清理

如 [Tableau Server 升級的運作方式](https://help.tableau.com/current/server-linux/zh-tw/server-upgrade-how-upgrade-works.htm)所討論的，Tableau Server 升級程序會將新版本與您現有的版本並行安裝。升級已完成並經過驗證後，您可以移除舊版的 Tableau Server 以釋出磁碟空間。這是可選步驟。

## 解除安裝先前的版本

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
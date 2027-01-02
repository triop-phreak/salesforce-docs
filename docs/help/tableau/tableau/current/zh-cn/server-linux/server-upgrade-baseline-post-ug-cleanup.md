---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06628c20b49dfd67abfa09ebe7ef46bbcce25c59849ac491c7ed5074d13cd46c
title: 升级后清理
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4757be4b54b7d2dddaa780909f5594426386e05565ad034a32617a8a1da178bc
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[跳转到主要内容](#main-content)

# 升级后清理

如[Tableau Server 升级的工作方式](https://help.tableau.com/current/server-linux/zh-cn/server-upgrade-how-upgrade-works.htm)中所述，Tableau Server 升级过程会将新版本与您的现有版本并排安装。既然升级完成并经过验证，您就可以移除旧版本的 Tableau Server 以释放磁盘空间。这是一个可选步骤。

## 卸载以前的版本

使用此过程，通过在升级到 Tableau Server 的更新版本之后卸载以前的 Tableau Server 版本的软件包来释放磁盘空间。

1. 查看 environment.bash 文件，确认当前正在使用哪个 Tableau Server 版本。在命令提示符处，键入：
    
    grep TABLEAU\_SERVER\_DATA\_DIR\_VERSION /etc/opt/tableau/tableau\_server/environment.bash
2. 确定计算机上安装了 Tableau Server 软件包的哪些版本。
    
    - 在类似于 RHEL 的分发（包括 CentOS）上，运行以下命令：
        
        yum list installed tableau-server"\*"
    - 在 Ubuntu 上，运行以下命令：
        
        apt list --installed tableau-server"\*"
3. 使用软件包管理器移除 Tableau Server 软件包。
    
    - 在类似于 RHEL 的分发（包括 CentOS）上，运行以下命令：
        
        sudo yum remove tableau-server-<version>.x86\_64
    - 在 Ubuntu 上，运行以下命令：
        
        ```
        sudo apt-get purge tableau-server-<version>
        ```
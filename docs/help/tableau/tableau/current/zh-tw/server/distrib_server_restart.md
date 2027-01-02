---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0f997219c244b3e49a5fdbed5375727db3262e50437a934f9b17eadae071ec9
title: 重新啟動多節點 Tableau Server 電腦
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/distrib_server_restart.md
canonical_url: https://help.tableau.com/current/server/zh-tw/distrib_server_restart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e7b5e9bcd7a605d0a82e4b0ef78778eb8c29486cf271c91fe7698a08bacb7140
description: Restart the computers in a multi-node Tableau Server installation in the correct order.
---
[跳至主要內容](#main-content)

# 重新啟動多節點 Tableau Server 電腦

重新啟動執行 Tableau Server 多節點安裝的電腦需要執行一些特定步驟。

要重新啟動執行 Tableau Server 多節點安裝的電腦：

1. 停止 Tableau Server。若要執行此動作：
    
    1. 在初始節點上，以管理員身份開啟命令提示字元。
    2. 執行此 tsm 命令：
        
        tsm stop
    3. 等待 Tableau Server 停止。
2. 重新啟動其他節點電腦。這些是_除_執行 TSM 控制器的電腦之外的所有其他電腦。
3. 等待每台額外節點電腦完全重新啟動，包括其中安裝的 Tableau Tableau 服務管理員 (TSM) 處理序。
4. 重新啟動初始節點電腦（執行 TSM 控制器的電腦）。其完全重新啟動並且 Tableau Server 正在執行時，與每個附加節點的連線應已進行還原。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f58ef8bc4913e8eccbe3e578c4dd0e849b99dceee93257759a58e9117b1f3112
title: 重新启动多节点 Tableau Server 计算机
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server/distrib_server_restart.md
canonical_url: https://help.tableau.com/v0.0/server/zh-cn/distrib_server_restart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 065495bc46deb8ea26fe849738dd9813fcd80ff8003ca153040dcc88dcbf8549
description: Restart the computers in a multi-node Tableau Server installation in the correct order.
---
[跳转到主要内容](#main-content)

# 重新启动多节点 Tableau Server 计算机

重新启动运行 Tableau Server 多节点安装的计算机需要您执行一些特定步骤。

重新启动运行 Tableau Server 多节点安装的计算机：

1. 停止 Tableau Server。为此，请执行以下操作：
    
    1. 在初始节点上，以管理员身份打开命令提示符。
    2. 运行此 tsm 命令：
        
        tsm stop
    3. 等待 Tableau Server 停止。
2. 重新启动附加节点计算机。这些是_除了_运行 TSM 控制器的计算机之外的所有其他计算机控制器。
3. 等待每个附加节点计算机完全重新启动（包括安装在那里的 Tableau 服务管理器(TSM)）。
4. 重新启动初始节点计算机（运行 TSM 控制器的计算机）。当它完全重新启动并且 Tableau Server 正在运行时，与每个附加节点的连接应该已恢复。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 99a6a8f8f0f5173eb6cdce6bb4652961e389a374c5533768cf6e286f8470e5e8
title: 多节点升级 -- 在每个节点上运行安装程序
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/current/server/zh-cn/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba88dc1b8cf28b66fb6e7fe4a8ce00a232f51ba55af8f1489f6e9bbb8aa40cbf
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[跳转到主要内容](#main-content)

# 多节点升级 -- 在每个节点上运行安装程序

## 运行安装程序

在每个附加节点上，导航到您在其中复制了 Tableau Server 安装程序的文件夹，并像在初始节点上一样运行安装程序。这会在每个节点上将新版本的 Tableau Server 与正在运行的现有版本并排安装。

在每个附加节点上安装完成后，安装程序的最后一个页面会告知您升级尚未完成。确保_未_选择“自动启动升级脚本”，并单击“确定”关闭安装程序窗口。在所有节点上安装新版本后，您将运行升级脚本。

继续进行[多节点升级 -- 运行升级脚本](https://help.tableau.com/current/server/zh-cn/server-upgrade-baseline-multinode-run-script.htm)。
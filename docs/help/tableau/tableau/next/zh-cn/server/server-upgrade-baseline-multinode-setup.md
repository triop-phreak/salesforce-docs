---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 272ae07985d6d6bc302df5aefde5a85553f71a3eb88d0af1005f06399585b727
title: 多节点升级 -- 运行安装程序
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/v0.0/server/zh-cn/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 793486efa826ff3e720fb76e8892643729e18ae546d45a0b78a52deaadd6f9af
description: Run Setup on the initial node during a multi-node Tableau Server upgrade.
---
[跳转到主要内容](#main-content)

# 多节点升级 -- 运行安装程序

## 运行安装程序

1. 使用本地管理员组成员的帐户登录到初始节点。
    
    **注意：**如果 Tableau Server 使用 Active Director/LDAPy 进行身份验证，您在登录时必须使用域帐户。使用本地管理员帐户将导致运行升级脚本时出错。
2. 导航到您在其中复制了 Tableau Server 安装程序的文件夹，并运行安装程序。这会将新版本的 Tableau Server 与正在运行的现有版本并排安装。
3. 安装程序将检查系统资源以确认计算机满足最低要求和推荐配置。
4. 安装程序将显示现有版本的位置，并将新版本并排安装在同一位置中。您不能更改安装位置。
5. 在初始节点上安装完成后，安装程序的最后一个页面会告知您升级尚未完成。您需要运行升级脚本来完成升级。在初始节点上保持安装程序窗口打开，并继续在群集中的所有其他节点上进行安装。
    
    **重要信息：**在运行升级脚本之前，_必须_在每个节点上安装新版本。直至您已在群集中的所有节点上安装了新版本之前，请_不要运行升级脚本_。

继续执行[多节点升级 -- 在每个节点上运行安装程序](https://help.tableau.com/v0.0/server/zh-cn/server-upgrade-baseline-multinode-setup-add-nodes.htm)。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f487c0ad5e19662f2b5789b56ec52ebdb90478a1ef2e489d48a09e4035825b9d
title: Tableau Server 升级的工作方式
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server-upgrade-how-upgrade-works.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server-upgrade-how-upgrade-works.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16db6be59a0467eece7e1c87da21b530c637f781a562583ee98adb2fb2aa3d8c
description: Understand how the side-by-side Tableau Server upgrade process works.
---
[跳转到主要内容](#main-content)

# Tableau Server 升级的工作方式

从 Tableau Server 2018.2 或更高版本升级时，请不要卸载以前的版本。升级过程设计为将新版本与现有版本并排安装，然后从更低版本切换到更高版本。

执行 TSM 至 TSM 升级（版本 2018.2.x 至更高版本）时，直到您使用升级脚本进行升级之前，您必须将现有版本保留在原地并运行。如果在升级之前卸载现有版本，您将无法升级。对于您的最终用户，这样可以减少停机，因为您在现有版本正在运行的同时安装新版本。只有在升级脚本实际升级到新版本期间，服务器才不会运行。

安装新版本并升级之后，您可以卸载以前的版本（如果选择这样做）。您可以无限期保留已安装的旧版本，但您可能选择将其卸载的一个原因是为了释放特定于旧版本的文件所使用的磁盘空间。若要了解卸载 Tableau Server 与完全移除 Tableau Server 的各个方面的不同之处，请参见[卸载 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/uninstall_server.htm)。

升级 Tableau Server 时，需要在升级过程中停止并启动服务器。在此停止/重新启动过程中，Tableau Server 不可用。
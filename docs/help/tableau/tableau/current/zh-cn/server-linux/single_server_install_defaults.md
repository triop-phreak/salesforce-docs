---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ae08d228ac6ec62fd5f2830a748880abca4631af5e7ac3cd59ddddff5d19135
title: 初始节点安装默认值
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/single_server_install_defaults.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/single_server_install_defaults.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 611fe8ab94fe237fd74c5ba34ab0401674b412fc4ef7c362e00303b6c145a0ec
description: Understand the default process configuration for the initial Tableau Server node.
---
[跳转到主要内容](#main-content)

# 初始节点安装默认值

默认情况下，Tableau Server 安装程序根据安装程序所检测到的硬件来配置 Tableau Server 运行的进程实例数。默认配置适用于单服务器安装，并适用于多节点安装的初始服务器。

您可以根据以下规则为每个进程计算默认配置，其中的内核数是指物理处理器的数量：

| 进程名称 | 进程数 |
| --- | --- |
| VizQL Server | 等于内核数除以 4，最多为 4 个进程实例。 |
| 后台程序 | 设置为 2（除非内核数少于 8 个）。 |
| 缓存服务器 | 设置为 2（除非内核数少于 8 个）。 |
| Data Server | 设置为 2（除非内核数少于 8 个）。 |

对于所有其他进程类型，不管硬件如何，进程实例数都设置为 1。

以下是具有 16 个内核的计算机默认配置的示例：

| 进程名称 | 进程数 |
| --- | --- |
| VizQL Server | 4 |
| 应用程序服务器 | 1 |
| 后台程序 | 2 |
| 缓存服务器 | 2 |
| Data Server | 2 |
| 文件存储 | 1 |
| 数据引擎 | 1 |
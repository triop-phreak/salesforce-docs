---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23d7eea5aae61778bd6e7626e85842b8057266bff286c64db456238596f8e43c
title: 卸载 Resource Monitoring Tool
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/v0.0/server/zh-cn/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c6f49121feed293f17dbd96dbaa399f1c54106a540453abccbd736085f245949
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 卸载 Resource Monitoring Tool

Resource Monitoring Tool 安装程序包括卸载程序。如果在 Windows 上运行，则您应能够通过“**添加/删除程序**”运行卸载。

**注意：**如果您在尝试卸载 Resource Monitoring Tool 时遇到问题，请参见[排查 RMT 错误](https://help.tableau.com/v0.0/server/zh-cn/rmt-troubleshoot-uninstall.htm)。

使用以下步骤来卸载 Resource Monitoring Tool。

1. 为确保完全卸载，请移除以下所有程序：
    
    RMT Server 上安装的程序：
    
    - Tableau Resource Monitoring Tool
    - Tableau Resource Monitoring Tool Erlang 配置
    - Tableau Resource Monitoring Tool PostgreSQL 配置
    - Tableau Resource Monitoring Tool 必备组件
    - Tableau Resource Monitoring Tool 必备组件安装程序
    - Tableau Resource Monitoring Tool RabbitMQ 配置
    
    在代理计算机上，卸载 Tableau Resource Monitoring Tool 代理。
2. 卸载了上面列出的所有程序之后，在 RMT Server 和代理计算机上删除 Tableau Resource Monitoring Tool 目录。数据目录的默认位置为 `C:\Program Files\Tableau\Tableau Resource Monitoring Tool`。
    
    **注意：**如果未删除 Tableau Resource Monitoring Tool 目录，某些信息（比如用户名、密码和配置设置）将会保留并重用（如果随后重新安装 Resource Monitoring Tool）。

## 谁可以执行此操作

为了卸载 Resource Monitoring Tool，您必须具有以下所有各项：

- 正在安装 Resource Monitoring Tool 的计算机上的管理员权限。
- Tableau Server 管理员站点角色。
- Resource Monitoring Tool 管理员帐户。
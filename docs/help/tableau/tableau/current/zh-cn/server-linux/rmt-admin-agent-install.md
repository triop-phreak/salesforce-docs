---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd9d8d5453194f583488ad810e246ee51cace7d28cd72e445e6f55f980b070b6
title: 使用 Web 界面安装代理
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/rmt-admin-agent-install.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/rmt-admin-agent-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ea1faf8383ea47e60854fa8b7f48b20dd8ba6aee359a74a484dd5cf85416b005
description: Install the Resource Monitoring Tool Agent using the web interface.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 使用 Web 界面安装代理

代理是一个轻量级进程，它占用的服务器资源最少，并将数据发送到 Resource Monitoring Tool Server (RMT Server)。在每个 Tableau Server 节点上安装 Resource Monitoring Tool 代理。若要安装和注册代理，请下载代理引导程序配置文件，并将其保存到可从 Resource Monitoring Tool 代理节点中访问的一个位置。

通过 Web 界面进行的安装当前仅支持 Windows 安装。如果要在 Linux 上安装，请参见[使用命令行安装代理](https://help.tableau.com/current/server-linux/zh-cn/rmt-admin-agent-install-cli.htm)。

**注意**：从版本 2026.3.4 开始，Windows 安装程序的更新略微更改了安装工作流。

## 安装之前

- 下载引导程序文件。**引导程序文件仅在下载后 24 小时内有效。如果您使用的引导程序文件超过 24 小时，您将需要重新生成引导程序文件。**
- 代理注册将需要通过 https 端点和 RabbitMQ 进行通信才能完成。确保为这些通信打开了端口 443 和 5672。

## 下载代理引导程序文件的步骤

如果您尚未从 RMT Server 下载引导程序文件，请使用以下步骤。

1. 使用 RMT Server 上的 Web 界面 (_https://<hostname>_)，从“Admin”菜单中选择“Environments”。
2. 可以直接从主页上的环境概述选项卡中下载引导程序文件。
    
    **注意：**如果您未在 RMT Server 设置过程中创建环境，请按照[使用 Web 界面安装 RMT Server](https://help.tableau.com/current/server-linux/zh-cn/rmt-admin-master-install.htm)主题中描述的步骤 12-15 进行操作。
3. 将引导程序配置文件保存到可从将安装 Resource Monitoring Tool 代理的 Tableau Server 节点中访问的位置。

## 安装代理的步骤

通过 Web 界面进行的安装当前仅支持 [Windows 安装](https://help.tableau.com/current/server-linux/zh-cn/rmt-admin-agent-install.htm#steps-to-install-agent)。如果要在 Linux 上安装，请参见[使用命令行安装代理](https://help.tableau.com/current/server-linux/zh-cn/rmt-admin-agent-install-cli.htm)。

## 谁可以执行此操作

为了安装 Resource Monitoring Tool，您必须具有以下所有各项：

- 正在安装 Resource Monitoring Tool 的计算机上的管理员权限。
- Tableau Server 管理员站点角色。

## 后续步骤

[Resource Monitoring Tool 服务器配置](https://help.tableau.com/current/server-linux/zh-cn/rmt-config-configGui.htm#post-install-config)
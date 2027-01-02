---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b38e931bd52ef0d0592d44e875b9c3addb0cf6e06b8005e337852f668c8fec4
title: Tableau Server 拓扑更改
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/rmt-tableau-server-topology-changes.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/rmt-tableau-server-topology-changes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63d44a42a546e544f71051858c04c1be930bbfa90590d3e9320ae156793feb3a
description: Update the Resource Monitoring Tool after Tableau Server topology changes.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# Tableau Server 拓扑更改

本文将帮助您了解在对 Tableau Server 进行某些拓扑更改时需要执行的操作。更改包括：添加或移除节点、在节点添加或移除进程，以及更改节点上的进程数。

## 添加节点

将新节点添加到 Tableau Server 时，必须在此节点上安装代理。有关在 Tableau Server 群集上安装代理的详细信息，请参见[安装 Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/zh-cn/rmt-admin-installation.htm#installing-agent-on-multinode-tableau-server)。 在安装代理之前，报告中将不会包括有关此节点的信息。

## 移除节点

从 Tableau Server 群集中移除现有节点时，必须更新 RMT Server 上的环境。

**使用以下步骤来更新环境：**

1. 登录到 RMT Server Web 界面。
2. 在 **“管理”**菜单中，选择**“环境”**。选择应反映此更改的环境。
    
    ![Tableau Resource Monitoring Tool 的“管理”菜单。](/tableau/current/zh-cn/server-linux/zh-cn/Img/rmt-admin-environment-menu.png)
3. 选择**“编辑环境”**。这将打开有关环境的更多详细信息。
    
    ![用于创建和编辑环境的按钮。](/tableau/current/zh-cn/server-linux/zh-cn/Img/rmt-env-edit.png)
4. 在“**服务器**”选项卡中，选择从 Tableau Server 中移除的节点，然后选择“**删除**”。
    
    注意：主机名应与节点的名称或 IP 地址匹配。
    
    ![Demo Dot 环境内的服务器控制面板。](/tableau/current/zh-cn/server-linux/zh-cn/Img/rmt-remove-node.png)

## 重新注册代理

在某些情况下，您可能需要重新注册代理。其中一种情况可能是：当您希望将一个节点或整个 Tableau 群集指向其他环境时。另一个示例可能是：如果您必须重新映像 Tableau Server 节点，并且需要安装和重新注册代理。使用以下说明重新注册代理。

1. 在 RMT Server Web 界面上，导航到“**管理**”->“**环境**”。选择环境。从“**服务器**”选项卡中单击“删除”以在此环境上为中此节点完全移除代理注册。这还将移除已在此节点上收集的历史监视数据。对于丢失历史记录无关紧要的情况，请使用此方案。举例来说，如果您计划将此节点指向新环境，则移除历史数据并重新开始可能是可接受的。

**注意**：在 RMT Server Web 界面中，Tableau Server 中的每个节点都称为**服务器**。整个 Tableau Server 构成了一个环境。有关详细信息，请参见[概念](https://help.tableau.com/current/server-linux/zh-cn/rmt-concepts.htm)

## 谁可以执行此操作

为了进行拓扑更改，您必须既是 Tableau Server 管理员，也是 Resource Monitoring Tool 管理员。
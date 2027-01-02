---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 93a4df367eb4b22c071510362727fa413ef6c50a3b1ab0518e9000896e1b382a
title: 概念
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/rmt-concepts.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/rmt-concepts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 604e8108544c1f92a323e8380556ece07580f4f65e768d541cef9b12eb1d38df
description: Understand core Resource Monitoring Tool concepts and terminology.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 概念

本文简要介绍一些 Tableau Resource Monitoring Tool 核心概念，并定义您将经常看到的一些术语。

为了与我们公司的平等价值观保持一致，我们在可能的情况下更改了非包容性术语。但是，您可能会继续在 CLI 命令和选项以及其他实例中看到这些术语。有关详细信息，请参见[“关于 Tableau 帮助”](https://help.tableau.com/current/tableau/zh-cn/about-tableau-help.htm)。

## 代理

在每个 Tableau 服务器上，Resource Monitoring Tool 代理以后台服务形式运行的。它必须安装在 Tableau Server 安装中您要监视的所有节点上。

代理是一个轻量级进程，它监视 Tableau 活动以及安装了代理的服务器的常规性能。它会将这些详细信息报告给 Resource Monitoring Tool Server。

## Resource Monitoring Tool Server (RMT Server)

Resource Monitoring Tool Server 承载用户与之交互的 Web 应用程序。它还可以进行大量的后台处理，对代理中的数据进行排序和监视。我们将使用术语 **RMT Server** 来指代此组件。

## 环境

_环境_是用于指单节点 Tableau Server 安装或 Tableau Server 群集的术语。在 RMT Server Web 界面中，Tableau Server 的每个节点称为**服务器**。

Resource Monitoring Tool 可监视多个 Tableau Server 安装。例如，您可能同时有生产 Tableau Server 和暂存 Tableau Server。在 Resource Monitoring Tool 中，您可以创建两个环境（_“生产”_和_“暂存”_），并同时监视这些 Tableau Server 群集。

## 环境状态

_环境状态_表示当前 Tableau 环境的状态。状态由事件的数量和类型以及 Tableau 的各种进程的状态确定。以下各部分将说明每种状态在这些术语中的含义。

#### 正常

![成功图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/rmt-env-status-ok.png)

目前没有发生警告或严重事件，并且当前没有任何失败的进程。

#### 警告

![警告图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/rmt-env-status-warning.png)

发生以下任何情况时，环境将处于**警告**状态：

- 当前至少发生一个警告事件。
- 进程**未获许可。**
- 进程处于**脱机状态。**

#### 严重

![否图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/rmt-env-status-critical.png)

发生以下任何情况时，环境将处于**严重**状态：

- 当前至少发生一个严重事件。
- 主网关处于**脱机状态。**
- 进程的所有实例**未获许可。**
- 进程的所有实例**处于脱机状态。**

## 服务器

_服务器_是用于指代 Tableau Server 安装中的每个节点的术语。您在其上安装 Resource Monitoring Tool 代理的每台计算机都被视为一个_服务器_。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76831e79223aedc306ccbb3ae4d10ba7a643e2c16be90ffc6fa277600529536b
title: 最低硬件要求/推荐配置 - Resource Monitoring Tool
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/rmt-min-hardware-req.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/rmt-min-hardware-req.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 049f9ef7bd101bfb3a0eedfc039563f04fa8c90f688817b3341e1d713171e759
description: Minimum hardware requirements and recommendations for the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# Tableau Resource Monitoring Tool 的最低硬件要求和推荐配置

Tableau Resource Monitoring Tool 处理从 Tableau Server 安装收集的数据的所有处理、聚合、存储以及监视 Web 接口。

## RMT Server 最低硬件推荐配置

对于生产用途，您在其上安装 Resource Monitoring Tool 的计算机应满足或超过下面的硬件推荐配置。

- 8 个物理 CPU 内核（16 个 vCPU）
- CPU 必须支持 SSE4.2 和 POPCNT 指令集
- 64GB RAM
- 用于 RMT Server 的 500GB 磁盘空间
- 用于提高性能的 SSD 驱动器或类似驱动器

对于与上面指定的最低硬件匹配的 RMT Server 安装，Resource Monitoring Tool 可以为每小时提供多达 10,000 个视图的 Tableau Server 部署提供性能报告。

对于每小时具有更多视图负载或后台作业数量非常多的部署，可能会出现数据延迟。在这些情况下，您可能需要升级硬件。  

## Resource Monitoring Tool 代理 - 资源利用率

Resource Monitoring Tool 代理监视操作系统和 Tableau Server 进程及日志文件，并将性能指标和 Tableau 日志数据发送到 Resource Monitoring Tool 以实现近乎实时的处理。需要在运行 Tableau Server 的每台计算机上安装代理。

在符合[Tableau Server 的最低硬件要求和推荐配置](https://help.tableau.com/current/server-linux/zh-cn/server_hardware_min.htm#minimum-hardware-requirements-for-installation)的 Tableau Server 安装上，预期会出现以下情况：

- 我们通常会看到代理平均使用 0-5% 的 CPU，并且很少出现高于该值的峰值。我们的性能目标是平均 10% 或更少的 CPU 使用率。
- 代理通常使用 200 MB 或更少的 RAM，在 Tableau Server 活动比较繁重期间的极少情况下，会出现峰值。
- 对于安装了代理的计算机，建议至少有 10 GB 可用磁盘空间。

## 在云环境中安装

Resource Monitoring Tool 可安装在可用于 Tableau Server 的任何云环境中的虚拟机上。安装了 RMT Server 的虚拟机将需要满足和[上面](#RMT)一样的最低硬件要求。

## 谁可以执行此操作

为了安装 Resource Monitoring Tool，您必须是以下所有各项：

- 正在安装 Resource Monitoring Tool 的计算机上的管理员。
- Tableau Server 管理员。
- Resource Monitoring Tool 管理员。
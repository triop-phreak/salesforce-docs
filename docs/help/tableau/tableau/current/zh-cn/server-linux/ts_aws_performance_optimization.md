---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8680886cc5031590a6f14d2e61054d3c95836177d36fec0b9852ed54155559bb
title: 在 AWS 上优化 Tableau Server 的性能
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/ts_aws_performance_optimization.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/ts_aws_performance_optimization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f70689f030360b12739fde346d4d2b1e9693f63109001fb3a1d8692d568be6a
description: 继续支持公有云部署，但不再更新第三方公有云部署的内容。
---
[跳转到主要内容](#main-content)

# 在 AWS 上优化 Tableau Server 的性能

## 这是存档内容

继续支持公有云部署，但不再更新第三方公有云部署的内容。

有关最新的 Tableau Server 部署内容，请参见 Tableau Server 帮助的[](https://help.tableau.com/current/server-linux/zh-cn/install.htm)部分。

对于那些有权访问的客户，我们建议使用 Tableau Cloud。有关更多详细信息，请参见：

- [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)
- [适用于管理员的 Tableau Cloud 试用版](https://help.tableau.com/current/server-linux/zh-cn/install.htm)
- [Tableau Cloud：管理员入门](https://www.tableau.com/zh-cn/learn/get-started/online-admin)

## 简介

如果在 AWS 云中的 Amazon EC2 实例上安装 Tableau Server 时优化其性能，则会添加另一个维度来调整 Tableau Server 解决方案。本节讨论针对云调整 Tableau Server。有关一般性能调整的信息，请参见 [Tableau Server 性能概述](https://help.tableau.com/current/server-linux/zh-cn/perf.htm)。有关可用于帮助优化性能的工具的信息，请参见[性能资源](https://help.tableau.com/current/server-linux/zh-cn/perf_resources.htm)。

重要的是要记住，AWS 上 Tableau Server 的每个部署都是不同的，因为每个人的工作负载都是唯一的。您公司的员工是不同、利用不同的数据、询问不同的各种问题，并且具有与其他公司不同的业务需求。因此，我们建议在投入生产之前针对各种不同 Amazon EC2 实例类型测试 Tableau Server 工作负载。您的工作负载的需求可能会受到以下因素的影响：

- 重度、轻度或中度 Tableau 数据提取使用量
- 查看可视化项和仪表板的用户与同可视化项和仪表板交互的用户的比例
- Tableau 数据提取在工作时间或之后进行的刷新
- 任何给定期间中的并存个体数
- 视图和仪表板复杂性
- 利用 Tableau Web 制作的社区的大小

## 性能最佳做法

在 AWS 上部署 Tableau 时，参考以下性能最佳做法可能对您很有用：

- 每个 Amazon EC2 实例务必至少运行 8 个内核
    
    即使用户数量相对较少，vCPU 少于 16 个（相当于 8 个内核）的 EC2 实例也不能始终如一地表现出良好的性能。例如，与各具有 8vCPU 的两个 r4.2xlarge 实例相比，一个具有 16vCPU 的 r4.4xlarge 实例能够处理更多的用户，响应时间更短且错误率更低。当您扩展时，此模式是一致的，四个 16vCPU 实例和两个 32vCPU 实例的性能显着优于八个 8vCPU 实例。
- 工作负载很大程度上决定了结果
    
    工作负载的稳健性对确定其在不同 EC2 实例类型上的执行方式大有裨益。例如，如果使用不同的一组仪表板，则您将看到性能与相同底层虚拟机实例的性能有明显差异。尝试使用非自己的任何其他工作负载比较性能不是很有用。
- CPU 越多越好
    
    CPU 经常是 Tableau Server 性能的主要瓶颈。一般来说，当您想要使用 Tableau 执行更多操作时，我们建议您添加更多更好的 CPU。
- 确保您的 Amazon EC2 实例具有足够的 RAM
    
    当我们在具有较少 CPU 但 RAM 较大的实例上运行相同的工作负载时，我们感觉到每秒钟处理的事务数 (TPS) 更多、响应时间更短和错误率更低。RAM 太少的 EC2 实例可能会抵消高端 CPU 的好处。在生产中，运行时至少要有 30 GB 的内存，但每个内核要得到 8 GB 的 RAM。虽然选择一个具有大量 CPU 的实例很重要，但在急需 RAM 的实例上运行 Tableau Server 将导致性能低下 - 无论您有多少 CPU 都是如此。
- 您想要使用基于 SSD 的卷，但可能不需要预配的 IOPS
    
    Tableau Server 包含许多进程和组件，包括存储系统元数据的工业级数据库 (PostgreSQL)。为了有出色的性能，Tableau Server 需要合理的磁盘吞吐量水平，我们建议仅使用基于 SSD 的 Amazon 弹性块存储 (EBS) 卷。磁盘缺乏有效处理数据库请求所需的吞吐量。在我们的测试中，我们运行通用 SSD (gp2) 和 EBS 预配 IOPS 卷（具有两个用于大多数测试的 EBS 磁盘）。大多数 EBS 卷有 1500 个预配 IOPS。在用通用 SSD 再次运行测试后，我们的结果与中等要求的工作负载几乎相同。尽管在某些情况下，预配的 IOPS 在 AWS 上会显著影响 Tableau Server 工作负载的性能，但您不应假设默认情况下需要配置 IOPS。当然，想知道答案的最好方法就是自己测试 Tableau Server 的工作负载。
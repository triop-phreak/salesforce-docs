---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b58cef345586c508c53f4771ec3dc5e31948900b61bcbaaa8f6e2ed915c1f6ec
title: 选择 Microsoft Azure 虚拟机类型和大小
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/ts_azure_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/zh-cn/ts_azure_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ddc247eeb61f5317525e3158ec9350ad73e9638c1b6929a5b21c117cc364e4a
description: 继续支持公有云部署，但不再更新第三方公有云部署的内容。
---
[跳转到主要内容](#main-content)

# 选择 Microsoft Azure 虚拟机类型和大小

## 这是存档内容

继续支持公有云部署，但不再更新第三方公有云部署的内容。

有关最新的 Tableau Server 部署内容，请参见 Tableau Server 帮助的[部署](https://help.tableau.com/current/server/zh-cn/install.htm)部分。

对于那些有权访问的客户，我们建议使用 Tableau Cloud。有关更多详细信息，请参见：

- [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)
- [适用于管理员的 Tableau Cloud 试用版](https://help.tableau.com/current/server-linux/zh-cn/install.htm)
- [Tableau Cloud：管理员入门](https://www.tableau.com/zh-cn/learn/get-started/online-admin)

## 简介

Microsoft Azure 提供多种类型各种大小的 VM 映像。为您的工作负载选择正确的 VM 映像是成功部署 Tableau Server 的一个重要因素。您可以从大量的 Microsoft Azure VM 映像中进行选择。有关所有可用 VM 映像类型和大小的完整列表，请参见 Microsoft Azure 网站上的[虚拟机系列](https://azure.microsoft.com/zh-cn/pricing/details/virtual-machines/series/)。

请务必选择可运行 Tableau Server 的映像。VM 映像必须满足 Tableau Server [硬件准则](http://www.tableau.com/zh-cn/products/techspecs#server)（至少需要 8 个内核和 128 GB RAM）。我们建议您选择支持 Azure [高级存储](https://docs.microsoft.com/zh-cn/azure/virtual-machines/windows/premium-storage)的实例。

64 位的 Tableau Server 至少需要一个 4 核 CPU（相当于 8 个 Azure vCPU）和 64 GB RAM。但是，对于单个 Microsoft Azure VM 生产实例，强烈建议总共使用 8 个 CPU 内核（16 个 Azure vCPU）和 128GB RAM。

## 用于开发、测试和生产环境的典型 VM 类型和大小

- D 系列 – D13、D14、D16
- DS 系列 – DS13、DS14

**注意：**我们建议您使用带有高级存储的 DS 系列 VM，它最适合于数据库和其他高性能应用程序。通常，D16s\_v3 或 DS13\_V2 实例是好的选择。对于测试和概念验证目的，您可能会发现具有四个内核的虚拟机是可接受的（例如 DS13\_V2）。

在 RAID 0 配置中使用两个或三个磁盘，以便在单一卷上获得足够的每秒输入/输出操作数 (IOPS) 来提供高磁盘吞吐量。分区为单一卷的两个磁盘为未托管存储库的附加节点提供了足够好的性能。如果在单一计算机上运行 Tableau Server，请使用分区为单一卷的三个驱动器 (RAID 0) 来提供增强磁盘性能，因为该计算机上将发生更多的磁盘操作。

## 单个生产实例的推荐规格

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>组件/资源</th><th colspan="10">Microsoft Azure</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16 个 vCPU 内核</p></td></tr><tr><td><p>操作系统</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>注意：</strong>2023.3.1 之前的版本<em>不</em>支持 Windows Server 2022。从 2023 年 4 月开始，2023.3.1 之前所有版本的 Windows 版 Tableau Server 安装程序将阻止在 Windows 2022 上安装。</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>内存</p></td><td colspan="10"><p>128+ GB RAM（每个 vCPU 4GB RAM）</p></td></tr><tr><td><p>存储</p></td><td colspan="10"><p>两种容量：</p><p>操作系统的容量为 30-50 GiB</p><p>Tableau Server 为 100 GiB 或更大容量</p></td></tr><tr><td><p>存储类型</p></td><td colspan="10"><p>高级存储 P20 (512GB)++</p><p>有关详细信息，请参见 Microsoft Azure 网站上的 <a href="https://docs.microsoft.com/zh-cn/azure/virtual-machines/windows/premium-storage" target="_blank">VM 的高性能高级存储和托管磁盘</a>。</p></td></tr><tr><td><p>磁盘延迟</p></td><td colspan="10"><p>小于或等于 20ms，这是由 Windows 中<b></b>的 <b>Avg. Transfer disk/sec</b> 性能计数器测量的。</p></td></tr></tbody></table>
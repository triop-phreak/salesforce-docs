---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 84dfb9ef2f1f3ac50695650077f481cbde6faca62f7c15c0c6af25a59e577839
title: 选择阿里巴巴 ECS 实例类型和大小
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/ts_alibaba_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/zh-cn/ts_alibaba_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 67eeb96d0a4db0dc05089c40c772c3a49cd9da1f84274c62019f4e614890fce4
description: 继续支持公有云部署，但不再更新第三方公有云部署的内容。
---
[跳转到主要内容](#main-content)

# 选择阿里巴巴 ECS 实例类型和大小

## 这是存档内容

继续支持公有云部署，但不再更新第三方公有云部署的内容。

有关最新的 Tableau Server 部署内容，请参见 Tableau Server 帮助的[部署](https://help.tableau.com/current/server/zh-cn/install.htm)部分。

对于那些有权访问的客户，我们建议使用 Tableau Cloud。有关更多详细信息，请参见：

- [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)
- [适用于管理员的 Tableau Cloud 试用版](https://help.tableau.com/current/server-linux/zh-cn/install.htm)
- [Tableau Cloud：管理员入门](https://www.tableau.com/zh-cn/learn/get-started/online-admin)

## 简介

阿里云提供多种类型不同大小的实例。为您的工作负载选择正确的实例是成功部署 Tableau Server 的一个重要因素。您可以从大量的实例中进行选择。有关所有可用实例类型和大小的完整列表，请参见阿里巴巴网站上的[实例类型系列](https://www.alibabacloud.com/help/doc-detail/25378.htm)。

请务必选择可运行 Tableau Server 的实例。实例必须满足 Tableau Server 硬件准则（至少 8 个内核和 128 GB RAM）。

64 位的 Tableau Server 至少需要一个 4 核 CPU（相当于阿里云弹性计算服务 (ECS) 实例上的 8 个 vCPU）和 64 GB RAM。但是，对于单个生产 ECS 实例，强烈建议总共使用 8 个 CPU 内核（ECS 实例上的 16 个 vCPU）和 128GB RAM。

Windows 操作系统会将这 16 个 vCPU 识别为 8 个内核，因此不会对许可有负面影响。

## 用于开发、测试和生产环境的典型实例类型和大小

- ecs.c5.4xlarge
- ecs.g5.4xlarge
- ecs.r5.4xlarge

**注意：**某些实例类型可能并非在所有区域可用。

## 单个生产实例的推荐规格

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>组件/资源</th><th colspan="10">阿里云</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>操作系统</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>注意：</strong>2023.3.1 之前的版本<em>不</em>支持 Windows Server 2022。从 2023 年 4 月开始，2023.3.1 之前所有版本的 Windows 版 Tableau Server 安装程序将阻止在 Windows 2022 上安装。</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>内存</p></td><td colspan="10"><p>128+ GB RAM（每个 vCPU 4GB RAM）</p></td></tr><tr><td><p>存储</p></td><td colspan="10"><p>两种容量：</p><p>操作系统的容量为 30-50 GiB</p><p>Tableau Server 为 100 GiB 或更大容量</p></td></tr><tr><td><p>存储类型</p></td><td colspan="10"><p>SSD 云磁盘</p><p>有关 SSD 云磁盘的详细信息，请参见阿里巴巴网站上的<a href="https://www.alibabacloud.com/help/doc-detail/25383.htm" target="_blank">云磁盘和共享块存储</a>。</p></td></tr><tr><td><p>磁盘延迟</p></td><td colspan="10"><p>小于或等于 20ms，这是由 Windows 中<b></b>的 <b>Avg. Transfer disk/sec</b> 性能计数器测量的。</p><p>有关阿里云中的磁盘延迟及其与 IOPS 的关系的详细信息，请参见阿里巴巴网站上的<a href="https://www.alibabacloud.com/help/doc-detail/25382.htm" target="_blank">存储参数和性能测试</a>。</p></td></tr></tbody></table>
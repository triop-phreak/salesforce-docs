---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a9d72cafef15264a3e47162b28c143d88821a69d0ed2d17f49bcb410b484843
title: 选择 AWS 实例类型和大小
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/ts_aws_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/zh-cn/ts_aws_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c5ab6ad54751221a16065523b09749e14fb36bb7ee965f7f7af6dba3742dd0b
description: 继续支持公有云部署，但不再更新第三方公有云部署的内容。
---
[跳转到主要内容](#main-content)

# 选择 AWS 实例类型和大小

## 这是存档内容

继续支持公有云部署，但不再更新第三方公有云部署的内容。

有关最新的 Tableau Server 部署内容，请参见 Tableau Server 帮助的[部署](https://help.tableau.com/current/server/zh-cn/install.htm)部分。

对于那些有权访问的客户，我们建议使用 Tableau Cloud。有关更多详细信息，请参见：

- [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)
- [适用于管理员的 Tableau Cloud 试用版](https://help.tableau.com/current/server-linux/zh-cn/install.htm)
- [Tableau Cloud：管理员入门](https://www.tableau.com/zh-cn/learn/get-started/online-admin)

## 简介

为您的工作负载选择正确的实例是成功部署 Tableau Server 的一个重要因素。您可以从大量的 Amazon EC2 实例类型中进行选择。有关所有可用实例类型和大小的完整列表，请参见 AWS 网站上的 [Amazon EC2 实例类型](https://aws.amazon.com/ec2/instance-types/)。

64 位的 Tableau Server 至少需要一个 4 核 CPU（相当于 8 个 AWS vCPU）和 64 GB RAM。但是，对于单个 Amazon EC2 生产实例，强烈建议总共使用 8 个 CPU 内核（16 个 AWS vCPU）和 128GB RAM。

一个 AWS vCPU 是适用于 M5、M4、C5、C4、R4 和 R4 实例的单一超线程的双线程 Intel Xeon 内核。考虑这一点的简单方法是，一个 AWS vCPU 等于半个物理内核。因此，当选择 Amazon EC2 实例大小时，您应该将您购买或希望部署的内核数加倍。示例：您为 Tableau Server 购买了一个 8 内核许可证（或者在保证 8 个内核的情况下需要支持足够的活动用户）。您应该选择具有 16 个 vCPU 的 Amazon EC2 实例类型。有关多少个 vCPU 相当于一个物理内核的详细信息，请参见 AWS 网站上的[按 Amazon EC2 和 RDS DB 实例类型列出的物理内核数](https://aws.amazon.com/ec2/physicalcores/)。

Windows 操作系统会将这 16 个 vCPU 识别为 8 个内核，因此不会对许可有负面影响。

## 用于开发、测试和生产环境的典型实例类型和大小

- C5.4xlarge（仅适用于开发环境）
- m5.4xlarge（仅适用于开发或测试环境）
- r5.4xlarge（适用于开发、测试或生产环境）

**注意：**不支持将 Tableau Server 安装在 Amazon EC2 T2 实例上。

有关已使用 Tableau Server 测试的各种 Amazon EC2 实例类型的性能比较，请参见 [Tableau at the Speed of EC2（与 EC2 一同高速发展的 Tableau）](https://www.tableau.com/zh-cn/learn/whitepapers/tableau-speed-of-aws-ec2)。

### 单个生产实例的推荐规格

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>组件/资源</th><th colspan="10">Amazon Web Services</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>操作系统</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>注意：</strong>2023.3.1 之前的版本<em>不</em>支持 Windows Server 2022。从 2023 年 4 月开始，2023.3.1 之前所有版本的 Windows 版 Tableau Server 安装程序将阻止在 Windows 2022 上安装。</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>内存</p></td><td colspan="10"><p>128+ GB RAM（每个 vCPU 4GB RAM）</p></td></tr><tr><td><p>存储</p></td><td colspan="10"><p>两种容量：</p><p>操作系统的容量为 30-50 GiB</p><p>Tableau Server 为 100 GiB 或更大容量</p></td></tr><tr><td><p>存储类型</p></td><td colspan="10"><p>建议的 EBS（SSD (gp2) 或预配的 IOPS）</p></td></tr><tr><td><p>磁盘延迟</p></td><td colspan="10"><p>小于或等于 20ms，这是由 Windows 中<b></b>的 <b>Avg. Transfer disk/sec</b> 性能计数器测量的。</p></td></tr></tbody></table>
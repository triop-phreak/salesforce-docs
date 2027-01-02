---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f4ce3a26c106d65ec6321d96889ed2cb786f756f036f12210c2ff8fe111c6dfb
title: Resource Monitoring Tool 入门指南
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/rmt-getting-started.md
canonical_url: https://help.tableau.com/current/server/zh-cn/rmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e77ee58a377daf4926064664701f9c7bcef8b37ea01a7c3275867d1540ef4310
description: Get started with the Tableau Resource Monitoring Tool, including prerequisites.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# Tableau Resource Monitoring Tool 入门指南

本文将帮助您开始使用 Tableau Resource Monitoring Tool。它包含您在安装 Resource Monitoring Tool 之前需要准备的其他相关信息文章的链接，用于升级的链接以及其他有用资源的链接。

为了与我们公司的平等价值观保持一致，我们在可能的情况下更改了非包容性术语。由于在某些地方更改术语可能会导致重大更改，因此我们保留现有术语：因此，您可能会继续在 CLI 命令和选项、安装文件夹、配置文件和其他实例中看到这些术语。有关详细信息，请参见[“关于 Tableau 帮助”](https://help.tableau.com/current/tableau/zh-cn/about-tableau-help.htm)。

## 安装之前

### 与 Tableau Server 的产品兼容性

可以安装 Resource Monitoring Tool 以监视受支持的 Tableau Server 版本。

下表列出了 Resource Monitoring Tool (RMT) 和 Tableau Server 之间的版本兼容性：

<table style="width: 90%; margin-left: 0; margin-right: auto;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>RMT 版本</th><th>操作系统支持</th><th><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> 版本</th></tr></thead><tbody><tr><td>2026.2.x</td><td>Windows、Linux</td><td>2024.2.x、2024.3.x、2025.1.x、2025.2.x、2025.3.x、2026.1.x、2026.2.x</td></tr><tr><td>2026.1.x</td><td>Windows、Linux</td><td>2024.1.x、2024.2.x、2024.3.x、2025.1.x、2025.2.x、2025.3.x、2026.1.x</td></tr><tr><td>2025.3.x</td><td>Windows、Linux</td><td><p>2022.3.x、2023.1.x、2023.3.x、2024.2.x、2025.1.x、2025.3.x</p></td></tr><tr><td>2025.1.x、2025.2.x</td><td>Windows、Linux</td><td><p>2022.3.x、2023.1.x、2023.3.x、2024.2.x、2025.1.x</p></td></tr><tr><td>2024.2.x</td><td>Windows、Linux</td><td><p>2022.3.x、2023.1.x、2023.3.x、2024.2.x</p></td></tr><tr><td>2023.3.x</td><td>Windows、Linux</td><td><p>2022.3.x，2023.1.x，2023.3.x</p></td></tr><tr><td>2023.1.x</td><td>Windows、Linux</td><td><p>2022.3.x、2023.1.x</p></td></tr><tr><td>2022.3.x</td><td>Windows、Linux</td><td><p>2022.3.x</p></td></tr></tbody></table>

### Resource Monitoring Tool Server (RMT Server) 和代理兼容性

通常，我们建议您安装相同版本的 RMT Server 和代理以确保它们兼容。如果您的代理使用的版本与 RMT Server 版本不兼容，则会记录严重事件。有关详细信息，请参见[代理事件](https://help.tableau.com/current/server/zh-cn/rmt-incidents-agents-unlicensed.htm)。

### 概念和术语

熟悉 Resource Monitoring Tool 主题中使用的概念和术语。有关详细信息，请参见[概念](https://help.tableau.com/current/server/zh-cn/rmt-concepts.htm)。

### 设置体系结构

Resource Monitoring Tool 有两个主要组件：Resource Monitoring Tool Server (RMT Server) 和代理。RMT Server 应安装在自己的计算机上，代理应安装在 Tableau Server 群集的每个节点上。有关设置体系结构的更多详细信息，请参见[安装 Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/zh-cn/rmt-admin-installation.htm)。

Resource Monitoring Tool 设置的高级视图。此图显示了一个三节点 Tableau Server 群集。

![该图说明了用于生产和开发/测试的主服务器和 Tableau 服务器群集之间的关系。](/tableau/current/zh-cn/server/zh-cn/Img/rmt-setup-architecture.png)

### Resource Monitoring Tool 的最低硬件要求和推荐配置

Resource Monitoring Tool 处理从 Tableau Server 安装收集的数据的所有处理、聚合、存储以及监视 Web 接口。对于生产用途，您在其上安装 Resource Monitoring Tool 的计算机应满足或超过最低硬件推荐配置。有关更多详细信息，请参见[Tableau Resource Monitoring Tool 的最低硬件要求和推荐配置](https://help.tableau.com/current/server/zh-cn/rmt-min-hardware-req.htm)。

### Resource Monitoring Tool 的安装前检查清单

在安装 Resource Monitoring Tool 之前，请查看这些操作项目并完成任何必要的步骤：[安装前检查清单 - Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/zh-cn/rmt-install-checklist.htm)。

## 升级 Resource Monitoring Tool

有关如何升级 Resource Monitoring Tool 的说明，请参见[升级 Resource Monitoring Tool](https://help.tableau.com/current/server/zh-cn/rmt-admin-upgrade.htm)。

## 疑难解答

在与支持人员联系之前，一定要查看我们的[排查 Tableau Resource Monitoring Tool 问题](https://help.tableau.com/current/server/zh-cn/rmt-faq.htm)，了解常见问题的答案。

## 此部分中的其他文章
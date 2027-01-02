---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 93f1d647c29a69788732e1af836641a1f91b810f3eede94039293d28aafcdfbb
title: Tableau 版本兼容性
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/desktopdeploy/desktop_deploy_version_compat_top.md
canonical_url: https://help.tableau.com/current/desktopdeploy/zh-cn/desktop_deploy_version_compat_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f37226dcb48aa39aad07530d0dd0f49eebb153612e32451adb79b02f528e4032
description: Understand Tableau version number formats and how to find your product version.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# Tableau 版本兼容性

本文介绍了不同的版本号格式以及如何找到您的版本号。有关详细信息，请参见[查找和解决兼容性问题](https://help.tableau.com/current/desktopdeploy/zh-cn/desktop_deploy_compatibility.htm)。

## 版本号格式

当 Tableau 提供新功能并更新产品的外观时，即是_发布升级_。_维护升级_可确保产品包含安全性和错误修复。

从 2022.3 开始，Tableau Desktop 和 Tableau Server 以及 Tableau Prep Builder 的版本号不遵循相同的顺序。

在以前的版本中，版本号未遵循相同的顺序。例如：

|   | 版本升级示例 | 第一个维护版本示例 |
| --- | --- | --- |
| Prep Builder | 2022.1.1 | 2022.1.2 |
| Desktop 和 Server | 2022.1 | 2022.1.1 |

发布版本通常包括一系列新功能和更新。如果尝试将更新的工作簿或流程发布到以前版本的 Tableau Server（那些功能在其中不存在），则工作簿或流程将变得不兼容

_维护版本_（或带点版本）没有兼容性问题 — 例如，Tableau Desktop 版本 2022.2.1 与 Tableau Desktop 2022.2.2 之间或者 Tableau Desktop 2022.1.4 与 Tableau Server 版本 2022.1.7 之间没有兼容性问题。

有一点例外。Tableau 有时会随维护版本引入新的连接器支持。在 Tableau Desktop 已升级但 Tableau Server 未升级的情况下，这可能会导致 Tableau Desktop 和 Tableau Server 之间出现兼容性问题。

## 查找版本

您可以通过查看 UI 中的版本号来找到已安装的 Tableau 产品的主要和次要版本。

### Tableau Prep Builder

若要查找产品的发布版本，请打开 Tableau Prep Builder，然后在顶部菜单中执行以下操作之一：

- **Windows**：在顶部菜单中，单击“帮助”\>“关于 Tableau Prep Builder”或“关于 Tableau Prep”。
- **Mac**：在顶部菜单中，单击“Tableau Prep Builder”\>“关于 Tableau Prep Builder”或“Tableau Prep”\>“关于 Tableau Prep”。

### Tableau Prep Conductor

Tableau Prep Conductor 是作为 Tableau Server 版本 2019.1 的 Data Management 的一部分引入的。若要将流程计划为在 Tableau Server 上运行，您必须使用 Tableau Server 版本 2019.1 或更高版本，并且必须启用 Tableau Prep Conductor。

### Tableau Desktop

若要确定您使用的是哪个版本的产品，请在打开 Tableau Desktop 的情况下：

**Windows**

从顶部菜单中选择“帮助”\>“关于 Tableau”。

**Mac**

从顶部菜单中选择“Tableau”\>“关于 Tableau”。

### Tableau Server

若要查找 Tableau Server 的版本，请在 Web 浏览器中打开 Tableau Server。在顶部菜单栏中，单击右上角的信息图标 ![圆圈内的一个问号。](/tableau/current/zh-cn/desktopdeploy/zh-cn/Img/prep_info_icon_server.png)，并选择“关于 Tableau Server”。将打开一个对话框，告知您使用的 Tableau Server 的版本

### Tableau Cloud

若要查找 Tableau Cloud 的版本，请在 Web 浏览器中打开 Tableau Cloud。在顶部菜单栏中，单击右上角的信息图标，并选择“关于 Tableau Cloud”。将打开一个对话框，告知您使用的 Tableau Cloud 的版本。

Tableau Prep Conductor 是作为 Tableau Cloud 版本 2019.3 的 Data Management 的一部分引入的。若要将流程计划为在 Tableau Cloud 上运行，您必须使用 Tableau Cloud 版本 2019.3 或更高版本，并且必须启用 Tableau Prep Conductor。

## 此部分中的其他文章
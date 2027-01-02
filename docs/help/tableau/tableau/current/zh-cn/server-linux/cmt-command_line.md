---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ff8dc60c8b79bd4705251deac3ae96d622d9c85620d92b6bee07061f14ea1a19
title: 使用 Content Migration Tool 命令行界面
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/cmt-command_line.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/cmt-command_line.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 70b41de8ca444ecd8d5d9c3567871927f21246dfc42e6f99d7ebc0d37cabb420
description: Reference for the Content Migration Tool tabcmt.cmd command-line interface for migrate, license, and update.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 使用 Tableau Content Migration Tool 命令行界面

Tableau Content Migration Tool 包括一个命令行界面 `tabcmt.cmd`（位于安装文件夹中）。默认安装文件夹为 `%PROGRAMFILES%\Tableau\Tableau Content Migration Tool`（32 位 Windows）或 `%PROGRAMFILES(x86)%\Tableau\Tableau Content Migration Tool`（64 位 Windows）。

**注意：**`tabcmt.cmd` 实用工具与 Content Migration Tool 控制台运行程序 `tabcmt-runner.exe` 不同。控制台运行程序是一种用于从命令行中运行迁移的单独命令行实用工具。有关运行 Content Migration Tool 控制台运行程序的信息，请参见[使用 Tableau Content Migration Tool 控制台运行程序](https://help.tableau.com/current/server-linux/zh-cn/cmt-deployment_console_runner.htm)。

下面是可用于 `tabcmt` 命令行的命令：

- [migrate](#migrate)
- [help](#help)
- [update](#update)
- [version](#version)

## migrate

打开迁移计划文件到 GUI 中的迁移步骤：

tabcmt migrate <plan file>

## help

显示有关命令行界面和可用命令的一般帮助。

### 示例

显示所有可用命令：

tabcmt help

显示特定命令的帮助和用法信息：

tabcmt help <command>

## license

2022 年 7 月已弃用。

此命令仅适用于旧版许可证。管理当前用户的应用程序许可证。

### 示例

显示当前许可证信息：

tabcmt license

移除/停用当前许可证：

edt license remove

设置/激活系列密钥或脱机许可证密钥：

tabcmt license <key>

使用许可证文件设置/激活：

tabcmt license <file path> \[--passphrase=<password>\]

## update

管理用于应用程序更新的选项。

### 示例

显示当前更新设置：

tabcmt update

启用或禁用自动更新通知：

tabcmt update --disabled=<true|false>

设置从中检测/下载更新的 URL：

tabcmt update --url=<url>

启用或禁用显示测试版更新。设置为 false 以仅显示稳定版更新。

tabcmt update --beta=<true|false>

## version

显示当前应用程序版本信息。

tabcmt version

## 谁可以执行此操作

为了使用命令行界面，您必须具有以下所有各项：

- Content Migration Tool 计算机上的管理员权限。
- 具有 Explorer 角色或更高级别角色的 Tableau 站点用户帐户。
- 源站点上的“查看和下载工作簿”/“保存副本”权限。
- 目标站点的“发布”权限。
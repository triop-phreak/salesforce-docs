---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3373757921c343b2018011d21afb97d2de568a3fd3262cfd07c17686c801607
title: 安装 Tableau Content Migration Tool
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/cmt-install.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/cmt-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b862bb46441e5357d6aa729d6a17e5ecbe7587735094769f47020a5ff2b0900
description: Install or upgrade the Content Migration Tool on Windows, including command-line install switches.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 安装 Tableau Content Migration Tool

安装 Tableau Content Migration Tool 非常简单。

## 安装要求

Content Migration Tool 工具从 Windows 计算机运行，并且可以使用有效的 Advanced Management 许可证连接到 Tableau Cloud 站点和 Tableau Server 19.3 及更高版本。有关兼容版本的详细信息，请参见[Tableau Content Migration Tool 入门指南](https://help.tableau.com/current/server-linux/zh-cn/cmt-getting-started.htm)。

您在其上安装 Content Migration Tool 的计算机必须满足以下要求：

- Microsoft Windows 10 或更高版本 (x64)
- Intel Core i3 或 AMD Ryzen 3（双核）
- 4 GB 内存或更大
- 可以连接到源和目标站点。两个站点都必须具有有效的 [Advanced Management](https://help.tableau.com/current/server-linux/zh-cn/itm_intro.htm) 许可证才能迁移内容。
- 2 GB HDD 或更大。`\temp` 文件夹所在的驱动器必须有足够的磁盘空间来保存在一次迁移中迁移的所有内容的副本。所有内容都存储在本地磁盘上，并在迁移完成后删除。
- 有足够的可用磁盘空间来容纳应用程序及其日志。

此外，请确认已在 Tableau Server 上启用 REST API（这是默认设置）。使用 `tsm configuration get -k api.server.enabled` 命令来确认这一点。返回值 `true` 意味着 REST API 已启用。若要启用 REST API，请使用 `tsm configuration set` 命令：有关详细信息，请参见[api.server.enabled](https://help.tableau.com/current/server-linux/zh-cn/cli_configuration-set_tsm.htm#rest_api_enabled)。

## 安装 Content Migration Tool

若要安装 Content Migration Tool，请执行以下操作：

1. 从 [Tableau Advanced Management](https://www.tableau.com/zh-cn/support/releases/server-management) 下载页面下载 Tableau Server 版本的 Content Migration Tool 安装程序 (`Tabcmt-64bit-<version>.exe`)。
2. 运行 Content Migration Tool 安装程序。
    
    **注意：**运行 Content Migration Tool 安装程序将覆盖以前的版本。
3. 阅读 EULA 之后，选择“I agree to the license terms and conditions”，并单击“Install”。
4. 如果“用户帐户控制”对话框打开，单击“Yes”以允许安装程序进行更改。

## 升级 Content Migration Tool

升级到 Content Migration Tool 的最新版本可确保您可以利用每个新版本附带的最新功能和修复。

**重要信息：**

- 运行 Content Migration Tool 安装程序将覆盖以前的版本。
- Content Migration Tool 不支持并排安装以前的版本。

若要升级 Content Migration Tool，请执行以下操作：

1. 登录到安装了 Content Migration Tool 的计算机。如果有 Content Migration Tool 的实例已打开，保存您的迁移计划并退出应用程序。
2. 按照[安装 Content Migration Tool](#install-cmt) 中列出的步骤操作，下载最新的安装程序并完成升级。

## 通过命令行安装 Content Migration Tool

如果您是计算机上的本地管理员，则可以通过命令行安装 Content Migration Tool。

### 安装开关

为安装程序在命令行中指定一个或多个开关。例如：

`Tabcmt-64bit-2022-3-0.exe /quiet /norestart`

<table class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td>开关</td><td>描述</td><td>注释</td></tr><tr><td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>"</td><td><p>运行安装程序来安装、修复或卸载 <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>，或使用 <code>/layout</code> 在指定目录中创建安装包的完整本地副本。</p></td><td>默认值为进行安装，并显示 UI 和所有提示。如果在全新安装时未指定目录，则使用 <code>C:\Program Files\Tableau\Tableau Content Migration Tool</code>。如果 <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> 已安装 ，安装程序将使用与当前安装相同的位置。</td></tr><tr><td><code>/passive</code></td><td><p>运行安装程序并显示最少的 UI，并且不显示提示。</p></td><td>在 <code>/passive</code> 模式下安装时，<span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> 不会自动启动。若要启动 <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>，请手动打开应用程序。</td></tr><tr><td><code>/quiet</code> | <code>/silent</code></td><td><p>以无人参与的完全无提示模式运行安装程序。不会显示任何 UI 或提示。</p></td><td>在 <code>/silent</code> 或 <code>/quiet</code> 模式下安装时，<span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> 不会自动启动。若要启动 <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>，请手动打开应用程序。<p class="note"><b>注意：</b>使用 <code>/silent</code> 或 <code>/quiet</code>，不要两者都使用。</p></td></tr><tr><td><code>/norestart</code></td><td><p>运行安装程序而不重新启动 Windows，即使必须重新启动也是如此。</p></td><td><p class="note"><strong>注意：</strong>在某些极少数情况下，即使使用此选项，也无法抑制重新启动。当跳过较低版本系统的重新启动时（例如，在安装其他软件期间），很可能出现这种情况。</p></td></tr></tbody></table>

## 谁可以执行此操作

在计算机上具有管理员访问权限的用户。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f2d04153baf8f3c2fcb1ea84454c45fabbbf1a7fbe563b6043e2d4f01329e35f
title: 验证文件夹权限
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/runas_confirm_read_ex.md
canonical_url: https://help.tableau.com/current/server/zh-cn/runas_confirm_read_ex.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de0c04ff389937ddf5ace5bf52a14763cd52accf710a675961a3db8b78c50b5b
description: Understand folder permissions required by the Run As service account.
---
[跳转到主要内容](#main-content)

# 验证文件夹权限

运行 Tableau Server 服务所采用的帐户称为运行身份服务帐户。运行身份服务帐户需要 Windows 计算机上特定文件夹资源的权限。

本主题提供：

- 运行身份服务帐户所需要权限的叙述。
- 有关在非默认位置安装 Tableau Server 的信息。
- 如何使用 TSM 将权限重新应用于现有运行身份服务帐户。

本主题将安装 Windows 的驱动器称为_系统驱动器_。系统驱动器相当于 Windows 环境变量 `%WINDIR%`。安装 Tableau Server 的驱动器称为_安装驱动器_。

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 20%;"><col style="width: 20%;"><col style="width: 40%;"><col style="width: 20%;"></colgroup><tbody><tr><th>资源</th><th>系统驱动器或安装驱动器</th><th>文件路径</th><th>所需的权限</th></tr><tr><td>文件夹</td><td>system</td><td><code>SYSTEMROOT:\windows\system32</code></td><td>读取、列出文件夹内容</td></tr><tr><td>可执行文件</td><td>system</td><td><code>SYSTEMROOT:\windows\system32\cmd.exe</code></td><td>读取和执行</td></tr><tr><td>驱动器根目录</td><td>安装</td><td>根目录，例如 <code>Local Disk (C:)</code></td><td>读取、列出文件夹内容</td></tr><tr><td>文件夹</td><td>安装</td><td><code>PROGRAMFILES\Tableau\Tableau Server</code></td><td>修改</td></tr><tr><td>文件夹</td><td>（在系统驱动器上）安装</td><td><code>\ProgramData\Tableau\Tableau Server\</code></td><td>修改</td></tr><tr><td>文件夹</td><td>（在非系统驱动器上）安装</td><td><code>\Tableau\Tableau Server\data\</code></td><td>修改</td></tr></tbody></table>

在 TSM 中更新运行身份服务帐户时，后台进程将为您指定的运行身份服务帐户配置 Tableau 计算机上的文件夹权限。

在要安装到系统驱动器上的默认文件夹 (C:\\Program Files\\Tableau) 的情况下，文件夹权限配置将由 TSM 来处理。对于这种情况，您不需要验证或更改任何文件夹权限。如果将 Tableau Server 安装到其他驱动器上，您将需要手动配置某些权限。

## 安装在非默认位置

如果将 Tableau Server 安装在其他驱动器上的非默认位置，则需要为运行身份服务帐户以及预定义本地帐户（网络服务、本地服务和系统）配置对该安装文件夹的权限。

下表描述了在非默认位置安装 Tableau Server 的情况下应用的权限。所有这些权限均针对安装文件夹设置，并由安装文件夹中的子文件夹和文件继承。这些权限由 Tableau 安装程序配置，并且在您将 Tableau Server 升级到新版本时也会重新配置。更改这些文件夹的权限可能会影响功能。

有关 Tableau Server 使用的不同帐户的详细信息，请参见[Windows 帐户和权限](https://help.tableau.com/current/server/zh-cn/security_windows_accounts_perms.htm)。

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><th>设置此帐户的权限：</th><th>所需的权限</th></tr><tr><td>用于安装和升级 Tableau Server 的用户帐户</td><td>完全控制</td></tr><tr><td>用于运行 TSM 命令的用户帐户</td><td>完全控制</td></tr><tr><td>系统帐户</td><td>完全控制</td></tr><tr><td>运行身份服务帐户、“网络服务”和“本地服务”</td><td>读取和执行</td></tr></tbody></table>

## 重新应用文件夹权限

在某些组织中，会使用组策略或其他系统管理解决方案对应用程序服务器上的权限和帐户进行标准化。如果您的组织运行此类解决方案，请确保将系统配置为提供运行身份服务帐户所需的文件夹权限。如果运行身份服务帐户的文件夹权限已更改，您可以使用 TSM 来重新应用权限。请参见[将现有域运行身份服务帐户更改为其他帐户](https://help.tableau.com/current/server/zh-cn/runas_acct.htm#Reapplyi)。
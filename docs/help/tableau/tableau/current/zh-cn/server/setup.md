---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cffca59a8db3bd3c732575813e619b73fed86a123a6b09d3589e449fa302bebd
title: 安装 TSM
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/setup.md
canonical_url: https://help.tableau.com/current/server/zh-cn/setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 175ee4c33be7e1de7f3c0e356e69af66310defcbd6887605739160e7579dfaa7
description: Install Tableau Services Manager (TSM) and Tableau Server.
---
[跳转到主要内容](#main-content)

# 安装 TSM

本主题引导您完成安装 Tableau Server Tableau 服务管理器 (TSM) 的过程。

**重要信息：**请不要在生产环境中安装 Tableau Server 的测试版。并且，您决不应使用测试版的备份来还原生产 Tableau Server 安装。

## 先决条件

在继续之前，请查看[安装之前...](https://help.tableau.com/current/server/zh-cn/requ.htm)主题。

## 运行安装程序

下载 Tableau Server 安装文件后，请按照下面的步骤安装服务器。

**重要信息：**请不要在生产环境中安装 Tableau Server 的测试版。并且，您决不应使用测试版的备份来还原生产 Tableau Server 安装。

1. 以具有管理员访问权限的用户身份登录到要在其中安装 Tableau Server 的计算机，并双击安装文件。
2. 按照屏幕指示完成安装并安装应用程序。
    
    ![安装程序允许您更改文件路径的图像](/tableau/current/zh-cn/server/zh-cn/Img/tsm-install-path.png)
    
    默认安装路径为 `C:\Program Files\Tableau\Tableau Server\<version>`。安装程序显示没有版本的安装路径，如下所示：`C:\Program Files\Tableau\Tableau Server`。您可以通过浏览到或键入新路径来选择其他位置，包括其他驱动器。请注意，如果浏览到某个位置，安装程序会将 `\Tableau Server` 附加到路径的末尾。如果这不是所需的位置，您可将其移除。
    
    如果要从 Tableau Server 版本 2018.1 或更低版本升级，并且 Tableau 已安装到非默认位置，您需要指定现有版本的位置。升级步骤因目标版本和安装位置而异。有关如何选择升级步骤的信息，请参见[升级 Tableau Server 概述](https://help.tableau.com/current/server/zh-cn/upgrade.htm)。
    
    **注意：**如果 Windows Defender 防火墙提示，请单击“允许访问”。您可能需要执行此操作多次才能完成安装。
3. 单击“下一步”。
    
    ![安装程序中的允许您更改安装类型的图像](/tableau/current/zh-cn/server/zh-cn/Img/tsm-install-type.png)
    
    在“服务器安装类型”页面上，可以指定您是在安装服务器安装的第一个节点，还是多节点安装中的附加节点。除非您在安装多节点 Tableau Server，否则无需将此项更改默认值（创建新的 Tableau Server 安装）。如果要安装多节点 Tableau Server，请参见[安装和配置附加节点](https://help.tableau.com/current/server/zh-cn/install_additional_nodes.htm)。
4. 单击“下一步”。
    
    **重要信息：**从版本 2025.1.0 开始，此屏幕不再显示。默认使用 ATR 服务。如果要使用旧版许可服务，您必须通过命令行安装 Tableau Server，并使用 `ACTIVATIONSERVICE` 开关指定非默认选项。有关详细信息，请参见[Tableau Server 的安装开关和属性](https://help.tableau.com/current/server/zh-cn/silent_installer_flags.htm)
    
    ![安装程序中的允许您更改安装类型的图像](/tableau/current/zh-cn/server/zh-cn/Img/tsm-install-activation-type.png)
    
    在“产品激活类型”页面上，选择是否要使用 Tableau 授权运行 (ATR) 服务来激活 Tableau Server（默认值），然后单击“安装”。有关 Tableau 授权运行 (ATR) 服务的详细信息，请参见[使用授权运行 (ATR) 服务激活 Tableau Server](https://help.tableau.com/current/server/zh-cn/atr_service.htm)。
5. 安装完成后，单击“完成”。安装程序随后将在安装 Tableau Server 的计算机上打开 TSM 配置网页。
    
    如果需要支持非“Latin-1”字符集，请通过“控制面板”>“区域和语言选项”来安装 Windows 语言包。初始服务器以及任何附加节点上都需要安装语言包。

### 安装 Tableau Server

1. 以对要在其中安装 Tableau Server 的计算机具有管理员权限的用户身份打开命令提示符。
2. 从 [Tableau Server 下载](https://www.tableau.com/zh-cn/support/releases/server/)页面下载安装程序。
3. 导航到在其中复制了安装程序的目录。
4. 通过命令行使用 `/silent flag`（在无人看管的情况下静默运行，没有 UI 提示）、`ACCEPTEULA`（接受最终用户许可协议）以及 `ACTIVATIONSERVICE`（使用服务器 ATR 激活 Tableau Server）属性运行安装程序：
    
    TableauServer-64bit-<version>.exe /silent ACCEPTEULA=1 ACTIVATIONSERVICE="1"
    
    **注意：**举例来说，您可以在 CLI 安装过程中指定许多不同的安装选项来更改安装和日志记录路径，或指定 TSM 控制器端口。有关可在 CLI 安装过程中指定的开关的完整列表，请参见[Tableau Server 的安装开关和属性](https://help.tableau.com/current/server/zh-cn/silent_installer_flags.htm)。
5. 关闭命令窗口并打开一个新窗口，然后确认 TSM 已安装并正在运行：
    
    tsm status -v
    
    状态将为 `STOPPED` ，但特定于 tsm 的进程正在运行：
    
    node1: localhost
    Status: STOPPED
    'Tableau Server Coordination Service 0' is running.
    'Tableau Server Administration Agent 0' is running.
    'Tableau Server Administration Controller 0' is running.
    'Tableau Server License Manager 0' is running.
    'Tableau Server Client File Service 0' is running.

### 将 Tableau Server 配置为使用转发代理

如果您的组织使用转发代理解决方案来访问 Internet，请将 Tableau Server 配置为使用代理服务器。Tableau Server 必须访问 Internet 来获取地图数据和实现默认许可功能。

我们建议在此安装过程的此阶段将 Tableau Server 配置为使用转发代理解决方案。请参见[配置 Windows 版 Tableau Server 以使用转发代理](https://help.tableau.com/current/server/zh-cn/proxy.htm#Configure4-win-forward-proxy)。

## 后续步骤

- [激活并注册 Tableau Server](https://help.tableau.com/current/server/zh-cn/activate.htm)
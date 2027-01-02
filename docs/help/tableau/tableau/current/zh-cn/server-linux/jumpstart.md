---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 225e53c3da11603378c4d825834b241f237d5a2a74fe30c64f8ec5cf387ca8b7
title: 快速启动安装
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/jumpstart.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/jumpstart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fda2b78849f520b00cfaded5b7283eaa04c6569bde028de0a2841d039525abe2
description: Perform a basic, quick-start installation of Tableau Server.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 快速启动安装

本主题提供使用命令行执行 Tableau Server 的基本快速启动安装所需的所有步骤。本文描述的配置用途是提供最快、最简单的途径以在运行支持的 CentOS 或 Ubuntu Linux 发行版的计算机上安装 Tableau Server。使用此过程作为方法，在实际部署服务器之前尝试 Tableau Server 安装、管理和用户体验。

**重要信息**：请勿将此过程用作将 Tableau Server 部署到生产环境中的独立资源。若要将 Tableau Server 部署到生产环境，请参见[安装和配置 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/install_config_top.htm)中的内容。

本主题中的过程将安装具有以下特征的适用于 Linux 的 Tableau Server 实例：

- 操作系统：支持的 RHEL 类 Linux 发行版 或 Ubuntu。（自 2022 年 7 月起，Tableau 不再支持 Debian 发行版。有关详细信息，请参见[此 Tableau 社区](https://community.tableau.com/s/news/a0A4T0000011xDOUAY/debian-end-of-life)。)
- 身份存储：本地身份验证
- 网关端口：80
- Tableau Server 管理员帐户：admin

## 开始之前

查看[安装之前...](https://help.tableau.com/current/server-linux/zh-cn/requ.htm)主题。下面的过程假设您已经在合规的硬件上按照本主题中指定的环境要求安装了 Linux。

请注意，您安装该软件所在的计算机必须符合[Tableau Server 的最低硬件要求和推荐配置](https://help.tableau.com/current/server-linux/zh-cn/server_hardware_min.htm)中规定的最低硬件要求。安装程序不会将 Tableau Server 安装到不符合最低硬件要求的系统上。

## 步骤 1：安装 Tableau Server 包并启动 Tableau 服务管理器

使用发行版的软件包管理器安装 Tableau Server，然后运行脚本以初始化 Tableau 服务管理器 (TSM)。Tableau 服务管理器是用于安装、配置和管理 Tableau 服务的管理工具集。

安装的软件包附带初始化脚本。有关更多详细信息，请参见[安装和初始化 TSM](https://help.tableau.com/current/server-linux/zh-cn/setup.htm)。

1. 以具有 `sudo` 访问权限的用户身份登录到要在其中安装 Tableau Server 的计算机。
2. 导航到您将 Tableau Server 软件包复制到的目录。
3. 使用软件包管理器来安装 Tableau Server 软件包。
    
    请不要安装到使用符号链接的位置，或安装到网络文件系统 (NFS) 卷上的目录。
    
    - 在类似于 RHEL 的分发（包括 CentOS）上，运行以下命令，其中 `<version>` 的格式为主要-次要-维护（例如： `2019-2-5`：
        
        `sudo yum update`
        
        `sudo yum install tableau-server-<version>.x86_64.rpm`
        
        **注意：**当您使用 `yum` 安装 Tableau Server 时，将会自动下载和安装所有依赖包。这是安装 Tableau 的首选方法。如果组织不允许您使用 `yum` 并且必须使用 `rpm -i` 进行安装，则您还必须单独安装依赖包。
    - 在 Ubuntu 上，运行以下命令，其中 `<version>` 的格式为主要-次要-维护（例如：`2019-2-5`）：
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-server-<version>\_amd64.deb
4. 导航到 `scripts` 目录：
    
    cd /opt/tableau/tableau\_server/packages/scripts.<version\_code>/
    
    ：更新环境设置。
5. 运行以下脚本以启动 TSM：
    
    `sudo ./initialize-tsm --accepteula`
6. 初始化完成后，关闭终端会话：
    
    `exit` 或 `logout`

## 步骤 2：激活并注册 Tableau Server

配置 Tableau Server 之前，您必须激活许可证并注册。有关更多详细信息，请参见[激活并注册 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/activate.htm)。

1. 打开 Bash 会话，并使用以前用于运行 `initialize-tsm` 的相同帐户登录。
2. 激活 Tableau Server 许可证。运行以下命令：
    
    `[tsm licenses](https://help.tableau.com/current/server-linux/zh-cn/cli_licenses_tsm.htm) activate -k <license_key>`
3. 注册 Tableau Server。生成一个可以通过运行以下命令来编辑的模板：
    
    `[tsm register](https://help.tableau.com/current/server-linux/zh-cn/cli_register_tsm.htm) --template > /path/to/registration_file.json`
4. 打开文本编辑程序，填写注册文件，进行保存，然后通过以下命令进行传递：
    
    `[tsm register](https://help.tableau.com/current/server-linux/zh-cn/cli_register_tsm.htm) --file /path/to/registration_file.json`

## 步骤 3：配置本地身份存储

您必须配置身份存储设置。此过程将安装设置身份存储简化成本地身份验证。默认情况下安装了工作簿示例。有关自定义这些默认值的更多详细信息，请参见[配置初始节点设置](https://help.tableau.com/current/server-linux/zh-cn/config_general.htm)。

- 使用以下命令传递配置文件：
    
    ``[tsm settings](https://help.tableau.com/current/server-linux/zh-cn/cli_settings_tsm.htm) import -f `/opt/tableau/tableau_server/packages/scripts.<version_code>/`config.json``

## 步骤 4：完成安装

安装的最后步骤是应用更改、初始化和启动 TSM，然后创建管理帐户。有关这些步骤的更多详细信息，请参见[配置初始节点设置](https://help.tableau.com/current/server-linux/zh-cn/config_general.htm)。

1. 应用前面步骤中所进行的配置。运行以下命令：

`[tsm pending-changes](https://help.tableau.com/current/server-linux/zh-cn/cli_pending-changes.htm) apply`

3. 初始化并启动 Tableau Server运行以下命令：

`[tsm initialize](https://help.tableau.com/current/server-linux/zh-cn/cli_initialize_tsm.htm) --start-server --request-timeout 1800`

5. 创建 Tableau Server 管理员帐户。运行以下命令：
    
    `tabcmd [initialuser](https://help.tableau.com/current/server-linux/zh-cn/tabcmd_cmd.htm#initialu) --server 'localhost:80' --username 'admin' --password '<password>'`
    
    其中 `'<password>'` 是强密码。将密码和其他参数括在单引号内。

使用您创建的 `admin` 帐户访问 Tableau Server 管理员网页。请参见[登录到 Tableau Server 管理区域](https://help.tableau.com/current/server-linux/zh-cn/sign_in_server_admin.htm)。

## 步骤 5：安装 PostgreSQL 驱动程序

若要验证 Tableau Server 是否已安装并正常运行以及查看内置管理视图，您必须安装 PostgreSQL 驱动程序。

1. 从[驱动程序下载页面](https://www.tableau.com/zh-cn/support/drivers)下载 PostgreSQL 驱动程序。
2. 将 .jar 文件复制到此文件夹（您可能必须手动创建）： `/opt/tableau/tableau_driver/jdbc`。
3. 重新启动 TSM：
    
    `tsm restart`
4. 要验证安装的驱动程序，请导航到 Tableau Server 中的[管理视图](https://help.tableau.com/current/server-linux/zh-cn/adminview.htm) 。
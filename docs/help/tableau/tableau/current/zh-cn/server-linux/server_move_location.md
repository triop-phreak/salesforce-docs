---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 56cea12c5beceb5dbbd96f70d1d436ca1c4b7dbf7c6d7da10a9e465f3e1fec51
title: 将 Tableau Server 移至另一个驱动器
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server_move_location.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server_move_location.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce2684608b1354a3a6dcdd2e91082ca2276f6c957f75271358d0b2f9fb3f9386
description: Move Tableau Server to another drive on Windows.
---
[跳转到主要内容](#main-content)

# 将 Tableau Server 移至另一个驱动器

如果需要将 Tableau Server 移到其他驱动器（举例来说，如果新策略要求您不要将应用程序数据放在系统驱动器上，或者原始驱动器上的空间不足），您可以通过执行下面的过程来完成此操作。这些步骤用作将 Tableau Server 从一个驱动器移至同一计算机上另一个驱动器的示例，可能未确切反映您的安装和配置。有关将 Tableau Server 移到新计算机的说明，请参见[迁移到新硬件](https://help.tableau.com/current/server-linux/zh-cn/upgrade_migrate.htm)。

## 开始之前

开始之前，请确保：

- 具有现有安装以及设置导出中数据和资产的当前备份。您需要这些数据和资产才能在新驱动器上还原您安装的 Tableau Server。有关创建备份的详细信息，请参见[执行 Tableau Server 的完整备份和还原](https://help.tableau.com/current/server-linux/zh-cn/backup_restore.htm)。
    
    您只能从身份存储与运行服务器类型相同的备份中进行还原。例如，使用本地身份验证的服务器中的备份只能还原到使用本地身份验证初始化的 Tableau Server，但使用 Active Directory 身份验证的服务器中的备份无法还原到使用本地身份验证初始化的服务器。
- 能够使用作为 `tsmadmin` 组成员的帐户访问 Tableau Server 计算机。您将在主计算机中工作，并且需要以作为 `tsmadmin` 组成员的帐户身份登录到计算机。
- 具有所移动 Tableau Server 版本的安装程序的副本。您需要此副本才能将 Tableau Server 安装到新驱动器。
- 了解当前安装所使用的身份验证方法。举例来说，如果 Tableau Server 配置为使用 SSL、SAML 或 Kerberos，您将需要单独备份相关证书或 keytab 文件，然后在重新安装 Tableau Server 后将它们复制到新驱动器。
- 了解并理解当前安装中的任何初始节点设置和配置。

准备好将 Tableau Server 移至另一个驱动器，对数据和所有资产进行了完整备份，并将这些文件保存到其他计算机上的安全位置后：

1. 使用作为 `tsmadmin` 组成员的帐户在初始节点上打开终端传话。
2. 运行 `tableau-server-obliterate` 脚本：
    
    sudo /opt/tableau/tableau\_server/packages/scripts.<version\_code>/tableau-server-obliterate -a -y -y -y 
    
    如果有 Tableau Server 的多节点（分布式）安装，请在群集中的每个节点上运行 tableau-server-obliterate 脚本。
3. 重新启动在其上运行 `tableau-server-obliterate` 脚本的计算机。
4. 在新目录中安装并初始化 Tableau Server。有关详细信息，请参见[安装和初始化 TSM](https://help.tableau.com/current/server-linux/zh-cn/setup.htm)。
5. [激活并注册 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/activate.htm)。
6. （可选）。[配置本地防火墙](https://help.tableau.com/current/server-linux/zh-cn/config_firewall_linux.htm)。
7. （可选）。验证 LDAP。
8. 初始化 Tableau Server。请参见[配置初始节点设置](https://help.tableau.com/current/server-linux/zh-cn/config_general.htm)。
9. 将备份文件 _.tsbak_ 复制到 `basefilepath.backuprestore` 变量指定的文件夹位置。默认情况下，此位置为：`/var/opt/tableau/tableau_server/data/tabsvc/files/backups/`
    
    **注意：**您可以更改备份文件的位置。有关详细信息，请参见[tsm File Paths](https://help.tableau.com/current/server-linux/zh-cn/cli_default_filepaths_tsm.htm)。
10. 停止 Tableau Server：
    
    `tsm stop`
11. 还原您之前保存的 Tableau Server 数据备份和资产。这包括还原数据库以及需要手动还原的任何资产。
    
    有关详细信息，请参见[还原核心 Tableau Server 功能](https://help.tableau.com/current/server-linux/zh-cn/backup_restore.htm#Restorin)。
12. 启动 Tableau Server：
    
    tsm start

## Tableau Server 产品密钥激活

您可以将同一 Tableau Server 产品密钥最多激活三次。这样，您将能够（例如，在沙盒或 QA 环境中）测试 Tableau Server，并在生产中使用 Tableau。若要最大程度地利用激活，您应在从计算机中移除 Tableau Server 时停用产品密钥，除非您将在同一台计算机上重新安装 Tableau。这样做可让您在不同的计算机上使用激活。举例来说，如果将 Tableau Server 从一台计算机或 VM 转移到另一台计算机或 VM ，请停用产品密钥，然后从原始计算机中移除 Tableau。在新计算机上安装 Tableau 时，可以在该计算机上激活密钥，而不会产生冲突。如果使用基于角色的许可，请确保激活 Creator 或 Explorer 密钥，否则可能会失去对 Tableau 的管理员访问权限。如果要移除 Tableau Server 以在同一台计算机上重新安装它，则无需停用密钥。Tableau 将在重新安装时使用密钥。举例来说，如果要将 Tableau 从计算机上的一个驱动器移到同一台计算机上的其他驱动器。有关如何停用产品密钥的信息，请参见[tsm licenses deactivate](https://help.tableau.com/current/server-linux/zh-cn/cli_licenses_tsm.htm#TSMDeactivate)。

使用 obliterate 脚本移除 Tableau Server 时，您可以通过使用“`-l`”开关，选择让脚本停用并删除 Tableau 产品密钥信息。这将停用并移除所有 Tableau 许可证信息，包括 Tableau Desktop（如果已安装）。如果您知道要停用密钥，我们建议您在运行脚本_之前_停用密钥。有关详细信息，请参见[从计算机中移除 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/remove_tableau.htm)。
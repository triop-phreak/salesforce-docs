---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5ea8584dbcd97384d78b22649636589c8b387033175498b7e86dbfecf775e4f
title: 多节点升级 -- 运行升级脚本
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/server-upgrade-baseline-multinode-run-script.md
canonical_url: https://help.tableau.com/current/server/zh-cn/server-upgrade-baseline-multinode-run-script.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 475cfdc206bb9eb4639deb3ce8fdb57a8f11cbdcc98f9e06184b36c49661663f
description: Run the upgrade script during a multi-node Tableau Server upgrade.
---
[跳转到主要内容](#main-content)

# 多节点升级 -- 运行升级脚本

**重要注意事项：**对于使用 Active Directory 身份验证的环境，运行升级脚本的帐户必须是域用户。此用户还必须是初始节点上本地管理员组的成员。使用不属于域的本地帐户运行脚本会导致 Active Directory 通信错误。

## 运行升级脚本

1. 在_群集中的每个节点_上安装新版本后，请在初始节点上运行升级脚本。如果 Tableau Server 正在运行，则脚本会告知您，并建议将其停止。必须停止 Tableau Server 才能运行升级脚本。
    
    如果安装程序的最后一个屏幕仍然打开，您可以选择“自动启动升级脚本”，并且一个命令窗口将打开以运行脚本。或者，您可以直接从命令提示符中运行脚本。
    
    **注意：**如果升级脚本失败，则命令窗口中将显示有关故障的详细信息，您可以重新运行脚本以再次尝试升级。脚本在失败时会重新启动。这样可以节省时间，如果您的升级失败，这是很好的第一步。有关详细信息，请参见[升级失败](https://help.tableau.com/current/server/zh-cn/trouble_install_upgrade.htm#CheckpointUpgradeTroubleshooting)。
    
    - 从安装程序中运行升级脚本：
        
        1. 选择“自动启动升级脚本”，并单击“确定”：
            
            ![一个对话框，指示 Tableau Server 升级仍在进行中。](/tableau/current/zh-cn/server/zh-cn/Img/tsm-installer-win_wix-tsm-to-tsm-upgrade-final-runscript.png)
        2. 将为脚本打开一个命令窗口。由于您以具有管理员权限的用户身份登录，因此脚本将使用您的凭据运行。如果看到提示，请输入您的密码。
        
        单击“确定”将关闭安装程序对话框。如果清除了用于自动启动升级脚本的选项，则需要从命令行手动运行该脚本。
    - 从命令提示符中运行升级脚本：
        
        1. 以管理员身份打开命令提示符。
            
            您必须打开一个新的命令窗口，因为安装程序会更新新安装的路径。
        2. 导航到您刚刚安装的新版本的 scripts 目录。
            
            默认情况下：
            
            `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`
        3. 运行升级脚本：
            
            `upgrade-tsm`
            
            由于您以具有管理员权限的用户身份登录，因此脚本将使用您的凭据运行。如果看到提示，请输入您的密码。您可以使用 `--username` 和 `--password` 选项指定其他用户和密码。
            
            若要查看 upgrade-tsm 脚本的所有选项，请使用 `-h` 选项：
            
            `upgrade-tsm -h`
        
        升级脚本需要一段时间才能完成。
2. 升级脚本完成时，启动 Tableau Server。您可以通过 TSM Web UI 或命令提示符执行此操作：
    
    - 在 TSM 中，单击“Tableau Server 已停止”，并单击“启动 Tableau Server”：
        
        ![选择了“启动 Tableau Server”选项的下拉菜单。](/tableau/current/zh-cn/server/zh-cn/Img/tsm-ui-start-server.png)
    - 从命令提示符中：
        
        1. 以管理员身份打开新的命令提示符。
        2. 输入此命令：
            
            `tsm start`

继续执行[验证 Tableau Server 升级](https://help.tableau.com/current/server/zh-cn/server-upgrade-baseline-verify-ug.htm)。
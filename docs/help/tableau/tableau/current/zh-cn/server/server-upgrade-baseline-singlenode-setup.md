---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b938e82a9074d711b4e3073a37691835115b55868d04f9eebfa5c64029b098a6
title: 单服务器升级 -- 运行安装程序
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/server-upgrade-baseline-singlenode-setup.md
canonical_url: https://help.tableau.com/current/server/zh-cn/server-upgrade-baseline-singlenode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 506bf9cba036f79922efc89f2e8fa3cb979168bc109228f2be7d4f090981b141
description: Run Setup to upgrade a single-node Tableau Server installation.
---
[跳转到主要内容](#main-content)

# 单服务器升级 -- 运行安装程序

## 运行安装程序

按照以下步骤来升级 Tableau Server 的单节点安装。

1. 使用本地管理员组成员的帐户登录到计算机。
    
    **注意：**如果 Tableau Server 使用 Active Director/LDAPy 进行身份验证，您在登录时必须使用域帐户。使用本地管理员帐户将导致运行升级脚本时出错。
2. 导航到您在其中复制了 Tableau Server 安装程序的文件夹，并运行安装程序。
3. 安装程序将检查系统资源以确认计算机满足最低要求和推荐配置。
4. 安装程序将显示现有版本的位置，并将新版本并排安装在同一位置中。您无法更改此位置。
5. 安装完成后，安装程序的最后一页会告知您升级尚未完成。您需要运行升级脚本 `upgrade-tsm` 来完成升级。如果 Tableau Server 正在运行，则脚本会告知您，并建议将其停止。必须停止 Tableau Server 才能完成升级。
    
    **注意：**如果升级脚本失败，则命令窗口中将显示有关故障的详细信息，您可以重新运行脚本以再次尝试升级。脚本在失败时会重新启动。这样可以节省时间，如果您的升级失败，这是很好的第一步。有关详细信息，请参见[升级失败](https://help.tableau.com/current/server/zh-cn/trouble_install_upgrade.htm#CheckpointUpgradeTroubleshooting)。
    
    通过两种方式之一来运行升级脚本。
    
    - 通过安装程序：
        
        1. 选择“自动启动升级脚本”，并单击“确定”：
            
            ![一个对话框，指示 Tableau Server 升级仍在进行中。](/tableau/current/zh-cn/server/zh-cn/Img/tsm-installer-win_wix-tsm-to-tsm-upgrade-final-runscript.png)
        2. 将为脚本打开一个命令窗口。由于您以具有管理员权限的用户身份登录，因此脚本将使用您的凭据运行。如果看到提示，请输入您的密码。
        
        单击“确定”将关闭安装程序对话框。如果清除了用于自动启动升级脚本的选项，则需要从命令行手动运行该脚本。
    - 在命令行上：
        
        1. 在初始节点上，以管理员身份打开命令提示符。
            
            您必须打开一个新的命令窗口，因为安装程序会更新新安装的路径。
        2. 导航到新安装位置中的 scripts 文件夹。
            
            默认情况下：
            
            `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`
        3. 运行升级脚本：
            
            `upgrade-tsm`
            
            由于您以具有管理员权限的用户身份登录，因此脚本将使用您的凭据运行。如果看到提示，请输入您的密码。使用 `--username` 和 `--password` 选项运行脚本时，您可以指定其他用户和密码。
            
            若要查看 `upgrade-tsm` 脚本的所有选项，请使用 `-h` 选项：  
            `upgrade-tsm -h`
6. 启动 Tableau Server。您可以通过 TSM Web UI 或命令提示符执行此操作：
    
    - 在 TSM 中，单击“Tableau Server 已停止”，并单击“启动 Tableau Server”：
        
        ![选择了“启动 Tableau Server”选项的下拉菜单。](/tableau/current/zh-cn/server/zh-cn/Img/tsm-ui-start-server.png)
    - 从命令提示符中：
        
        1. 以管理员身份打开新的命令提示符。
        2. 输入此命令：
            
            `tsm start`
            
            如果遇到指出无法识别命令的错误，请关闭所有命令窗口，然后以管理员身份打开命令提示符。
7. 升级过程会保留现有文件夹。可以通过版本代码来确定这些文件夹。例如：
    
    `C:\Program Files\Tableau\Tableau Server\packages\`

继续执行[验证 Tableau Server 升级](https://help.tableau.com/current/server/zh-cn/server-upgrade-baseline-verify-ug.htm)。
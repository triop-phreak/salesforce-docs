---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5128c72cdb706bd6881185f6ddfd2572b56f690067a39e1d16b6c4d97fa45674
title: 多节点升级 -- 运行升级脚本
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server-upgrade-baseline-multinode-run-script.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server-upgrade-baseline-multinode-run-script.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af8088a6e5dd763ffeca02aec5ef3cb0dda638ec0d20ed80e388482b032f4086
description: Run the upgrade script during a multi-node Tableau Server upgrade.
---
[跳转到主要内容](#main-content)

# 多节点升级 -- 运行升级脚本

**重要注意事项：**对于使用 Active Directory 身份验证的环境，运行升级脚本的帐户必须是域用户。此用户还必须是初始节点上本地管理员组的成员。使用不属于域的本地帐户运行脚本会导致 Active Directory 通信错误。

## 运行升级脚本

1. 在_群集中的每个节点_上安装新版本后，请在初始节点上运行升级脚本。
    
    如果在运行脚本时 Tableau Server 未停止，脚本将告知您，并建议停止服务器。您还可以选择在运行脚本之前使用 `tsm stop` 命令停止服务器。必须停止 Tableau Server 才能完成升级。
    
    您需要包括的选项取决于要升级到的版本：
    
    - 版本 2019.3 或更高版本：
        
        `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm --accepteula`
        
        其中 `<version_code>` 是要升级到的新版本的长格式，例如 `scripts.20183.18.1128.2033`。
        
        从版本 2019.3.0 开始，当您从 2019.2.x 或更高版本升级时，脚本将使用您登录的帐户运行。如果看到提示，请输入您的密码。有关详细信息，请参见[更新功能 - 升级前须知事项](https://help.tableau.com/current/server-linux/zh-cn/upgrade_know_before.htm#NoPasswordUpgrade-19-3)。在安装了初始节点的计算机上，可以使用 `-u` 选项并指定具有管理权限的用户，来指定具有管理权限的其他用户。系统将提示您输入管理用户的密码。
    - 版本 2018.1 至版本 2019.2.x：
        
        `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm -u <system_admin> --accepteula`
        
        其中 `<version_code>` 是要升级到的新版本的长格式，例如 `scripts.20183.18.1128.2033`，`system_admin` 安装了初始节点的计算机上具有管理权限的用户。系统将提示您输入管理用户的密码。
        
        从 2018.1 中开始，新增了 `-u` 选项。有关详细信息，请参阅[更新功能 - 升级前须知事项](https://help.tableau.com/current/server-linux/zh-cn/upgrade_know_before.htm#2018-1-upgrade-tsm)。
    
    若要查看 `upgrade-tsm` 脚本的所有可用选项，请使用 `-h` 选项。例如： 
    
    `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm -h`
2. 升级完成后，退出终端会话并再次登录。这样可确保您的会话将使用更新的 TSM 版本。
3. 启动 Tableau Server：
    
    `tsm start`

继续执行[验证 Tableau Server 升级](https://help.tableau.com/current/server-linux/zh-cn/server-upgrade-baseline-verify-ug.htm)。
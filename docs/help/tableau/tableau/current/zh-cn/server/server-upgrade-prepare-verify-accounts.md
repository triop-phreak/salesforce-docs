---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 361f099ee9211869f85a29cc3511b5273c2a0d97249ee419aa3626af1857f139
title: 服务器升级 - 验证帐户
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/current/server/zh-cn/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5efc622f80ad91e6bee9b1ccc173c54f4e8900670f3a2ed1a9df01ee664b8d8e
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[跳转到主要内容](#main-content)

# 服务器升级 - 验证帐户

在升级 Tableau Server 之前，请验证您是否拥有两个帐户的密码：

- 作为本地管理员组成员的帐户：用于安装 Tableau Server 的帐户必须是本地管理员组的成员。
- 运行身份服务帐户：如果您的组织使用 Active Directory 作为身份存储，并且/或者已将 Tableau Server 配置为连接到 Active Directory 中的数据源，则最好在运行升级时拥有运行身份服务帐户凭据。

Tableau Server 安装程序置不会在升级过程中修改现有目录权限。但是，在运行安装程序之前，最好验证任何非默认权限配置：

- 如果将 Tableau Server 安装到非默认驱动器上（默认值通常为 `C:\Program Files`），则验证运行身份服务帐户的权限是否符合[安装在非默认位置](https://help.tableau.com/current/server/zh-cn/runas_confirm_read_ex.htm#Installi)指定的必需权限。
- 此外，如果对运行 Tableau Server 的计算机具有确定范围的权限，请验证这些权限是否符合[Windows 帐户和权限](https://help.tableau.com/current/server/zh-cn/security_windows_accounts_perms.htm)中指定的所需的目录权限。

继续执行[服务器升级 - 备份 Tableau Server](https://help.tableau.com/current/server/zh-cn/server-upgrade-prepare-backup.htm)。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95d218ade552ea8092c814169af76d82b5c44b6676a05c13dd6474c012973d49
title: 所需的运行身份服务帐户设置
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/runas_confirm.md
canonical_url: https://help.tableau.com/current/server/zh-cn/runas_confirm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 57e33092592dfe1237b190fc19b280ca0fb795595aa01b947584e2d267aa6a26
description: Understand the required settings and permissions for the Run As service account.
---
[跳转到主要内容](#main-content)

# 所需的运行身份服务帐户设置

运行身份服务帐户需要允许其修改文件和注册表设置的权限。此外，因为运行身份服务帐户用作 Tableau Server 应用程序管理器服务 (tabsvc) 的安全上下文，因此还必须为帐户提供作为服务登录的权限。

在 Tableau Server 配置中更新运行身份服务帐户时会自动设置这些权限，如[更改运行身份服务帐户](https://help.tableau.com/current/server/zh-cn/runas_acct.htm)主题所述。

如果已更改了运行身份服务帐户，则我们建议为以前的帐户撤消权限。请参见[撤消运行身份服务帐户权限](https://help.tableau.com/current/server/zh-cn/runas_change.htm)。

您用于运行身份服务帐户的帐户不应是本地管理员或域管理员帐户的成员。相反，我们建议为运行身份服务帐户使用不是管理员的域用户帐户。使用不是这些管理员组成员的域帐户是一种很好的安全做法，可以帮助避免访问某些数据源和文件夹。有关创建运行身份服务帐户时的最佳做法的信息，请参见[创建运行身份服务帐户](https://help.tableau.com/current/server/zh-cn/runas_acct.htm#best)。

如果您最近更改了运行身份服务帐户或者收到权限错误，请使用本部分来确认 Tableau Server 满足此处详述的权限要求。如果您运行的是分布式安装，则所有运行身份服务帐户权限配置在所有节点中都必须相同。

**注意：** 不要隐藏 Tableau Server 安装程序创建的文件。

## 此部分中的其他文章
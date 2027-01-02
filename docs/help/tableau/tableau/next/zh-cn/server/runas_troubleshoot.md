---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 196741d56a38bc7d6b27d923433526fd2a0e35545bd51086eb85bf0d5b7b3ff3
title: 用户运行身份疑难解答
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server/runas_troubleshoot.md
canonical_url: https://help.tableau.com/v0.0/server/zh-cn/runas_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 883fd8dcd1cba7d23cfab7b9c646a98245de5eab0969713272af5fe7cf0d6753
description: Troubleshoot Run As service account permission issues in Tableau Server.
---
[跳转到主要内容](#main-content)

# 用户运行身份疑难解答

如[运行身份服务帐户](https://help.tableau.com/v0.0/server/zh-cn/runas.htm)主题中所述，Tableau Server 需要对它所安装到的计算机具有类似于管理的访问权限。因此，当您更新运行身份服务帐户时，后台进程将为该帐户配置对 Tableau 计算机的权限。然而，在一些复杂的部署方案中，您可能需要在本地 Tableau Server 计算机上验证或手动配置运行身份服务帐户权限。使用本部分来验证在部署内运行 Tableau Server 的计算机上配置权限的方式。此部分还包括描述如何设置权限以及如何为运行身份服务帐户配置安全策略的过程。

## 此部分中的其他文章
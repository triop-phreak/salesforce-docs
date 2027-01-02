---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 519761201a09b1f3375b9f5005aed7d0b1faa9ddeacd123b76e3cd4b783b22f5
title: 服务器升级 - 验证帐户
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server-linux/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-cn/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d0cbe4afa68a4ccc9499d94ff6f3ca2c0b091b3722cbb83afab5ce9018009c5
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[跳转到主要内容](#main-content)

# 服务器升级 - 验证帐户

在升级 Tableau Server 之前，请验证将用于运行 Tableau Server 安装程序的帐户是否具有 `sudo` 访问权限。

如果您的组织使用外部身份存储（LDAP 或 Active Directory），则最好拥有用于 LDAP 绑定的帐户的凭据或密钥表文件。

继续执行[服务器升级 - 备份 Tableau Server](https://help.tableau.com/v0.0/server-linux/zh-cn/server-upgrade-prepare-backup.htm)。
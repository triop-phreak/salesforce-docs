---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e01d63476a38cca7835806b5bd757d27c573b05cf88729cf42eb8082b20d64c3
title: 服务器升级 - 备份 Tableau Server
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server-linux/server-upgrade-prepare-backup.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-cn/server-upgrade-prepare-backup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e52067a4c292ccdc118304b6febbf848db8af0c500b5d87c8ba3100fc75f3f35
description: Back up Tableau Server before beginning an upgrade.
---
[跳转到主要内容](#main-content)

# 服务器升级 - 备份 Tableau Server

我们_强烈_建议您在开始升级过程之前备份安装的 Tableau Server。在开始升级之前进行的备份提供了设置升级环境的测试版本所需的数据，它还使您能够在升级过程失败时进行恢复。备份不是升级期间的包含步骤，除非升级包括对 PostGRES 的次要版本升级，然后创建仅 pg 升级以供升级期间内部使用。

**注意：** 

- 建议您在即将进行备份之前在您的生产环境中禁用订阅和计划，并在备份完成之后重新启用它们。当您在测试环境中恢复您的备份时，这样做将有助于避免您的用户收到重复的订阅和电子邮件。
- 如果具有大型安装或具有许多数据提取，完整备份可能需要大量时间。
- 从进行备份到进行升级这段时间所做的任何更改都将丢失，因为它们未包括在备份中。
- [移除不需要的文件](https://help.tableau.com/v0.0/server-linux/zh-cn/maintenance_cleanup.htm)。

若要备份服务器配置数据，请使用 `tsm settings` 命令。

使用 `tsm maintenance backup` 命令时，会将当前日期附加到备份文件：

tsm maintenance backup -f <backup\_file> -d

有关详细信息，请参见[tsm maintenance backup](https://help.tableau.com/v0.0/server-linux/zh-cn/cli_maintenance_tsm.htm#tsm)。

继续执行[服务器升级 - 下载安装程序](https://help.tableau.com/v0.0/server-linux/zh-cn/server-upgrade-prepare-download-setup.htm)。
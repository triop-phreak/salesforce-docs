---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21d09e987eca548eb6b04ef1855b13706119864230c9e2497df3dbf8b8221ddc
title: Tableau 服务管理器 (TSM) 命令超时
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/trouble_command_timeout.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/trouble_command_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc20b1a82a7409b5f2446be15ca6176ad9aacc9a2db454cb9f568ee813bc4805
description: Understand TSM command timeouts caused by repository failover.
---
[跳转到主要内容](#main-content)

# Tableau 服务管理器 (TSM) 命令超时

当 Tableau Server 配置为使用存储库的两个实例，并进行故障转移切换到备份存储库时，TSM 会尝试重新启动原始存储库，以使其可用作备份。如果出于任何原因无法完成此操作，后续 TSM 命令可能会因为在等待原始存储库恢复时超时而失败。

可能受影响的命令包括：

- tsm maintenance restore
- tsm maintenance reindex-search
- tsm reset
- tsm security regenerate-internal-tokens
- tsm sites export
- tsm sites import

如果其中任何命令失败，并且您有未恢复的存储库，请从服务器拓扑中移除该存储库，应用未完成的更改，并重新添加该存储库。
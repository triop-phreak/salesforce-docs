---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc8c8ef9083383c10c133a496e7eef7aced86dcd649dac16b960c910cf499448
title: 关于数据提取从 .tde 升级为 .hyper
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/extracting_upgrade.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/extracting_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 07c161bcc007bafcf476e5b038cf80f546900d0a2f4a257b89b516f3803de29b
description: Upgrade extracts from the legacy .tde format to the .hyper format.
---
[跳转到主要内容](#main-content)

# 数据提取升级为 .hyper 格式

在 Tableau 版本 2018 中，我们引入了 `.hyper` Tableau 数据提取格式以替换旧的 `.tde` 格式。自 2018 年以来，`.hyper` 格式一直是 Tableau 用于创建数据提取的标准格式，现在大部分数据提取都是 `.hyper` 文件。从 2023 年初开始，Tableau 将停止在 Tableau Cloud 和 Tableau Public 上支持 `.tde` 格式。有关此次弃用的更多详细信息，请参见 [Tableau 社区文章](https://community.tableau.com/s/feed/0D54T00001BHiGwSAL)。

## 停止支持 .tde 文件

从 2023 年开始，`.tde` Tableau 数据提取格式已弃用。此格式在 2018 年被替换为 `.hyper` 格式，但在 2023 年 3 月之前对上载的文件仍然有效。

- 自 2023 年 3 月起，此更改适用于 Tableau Cloud 和 Tableau Public。
- 从 Tableau Server 版本 2023.1.0 开始，已禁用上载 `.tde` 格式文件。
- 2024.2 是支持任何基于 .tde 的工作簿、数据源或书签的 Tableau Desktop 的最后一个版本。版本 2024.3 及更高版本仅支持 .hyper 格式。

## 使用 Tableau Desktop 手动升级 .tde 数据提取

如果在本地管理数据提取，您可以使用 Tableau Desktop 手动将 `.tde` 数据提取升级为 `.hyper` 数据提取。

**注意**：此功能仅在 Tableau Desktop 版本 2024.2 及更低版本中可用。

1. 在 Tableau Desktop 中，打开使用 `.tde` 数据提取的工作簿。
2. 从“数据”菜单中选择数据提取数据源，然后选择“数据提取”\>“升级”。
3. 选择“文件”\>“保存”，该操作将保存工作簿，并同时完成数据提取升级。
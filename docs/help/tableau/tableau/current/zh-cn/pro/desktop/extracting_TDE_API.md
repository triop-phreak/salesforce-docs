---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd8e140bd5766b3c5d47d060585acd2414fa4e52176c427bdd88f0215f592c49
title: Tableau Extract API
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/extracting_TDE_API.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/extracting_TDE_API.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1af867dc08039c15bcc30c70349b71d5220f91e0373542a8dca23a4cfaad4e61
description: Use the Tableau Hyper API to create and modify .hyper extract files programmatically.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# Tableau Hyper API

您可以使用 Tableau Hyper API 创建 `.hyper` 数据提取文件（在 Tableau 10.5 及更高版本中支持）。使用 Hyper API，您可以构建可以从这些文件中插入、读取、更新和删除数据的应用程序。

- 有关 Tableau Hyper API 的详细信息，请参阅 [Hyper API 文档](https://help.tableau.com/current/api/hyper_api/en-us/)。
- 有关 `.hyper` 格式的详细信息，请参见[数据提取升级为 .hyper 格式](https://help.tableau.com/current/pro/desktop/zh-cn/extracting_upgrade.htm)。

如果您使用的是 Tableau 10.5 及更高版本，您仍可以使用[从 Extract API 2.0 升级到 Hyper API](https://help.tableau.com/current/api/hyper_api/zh-cn/docs/hyper_api_upgrade.html) 创建 `.hyper`文件。但是，Hyper API 为您提供了更多用于处理数据提取文件的选项，并且性能有所提高。

Hyper API 在 Windows、Linux 和 macOS 上运行，并支持多种编程语言，包括 C++、Java 和 Python 以及 .NET (C#)。
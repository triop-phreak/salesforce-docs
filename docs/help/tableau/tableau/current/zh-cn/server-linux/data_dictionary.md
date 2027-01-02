---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ab0c977e9a29aa04280772ba048f87e21abd0a32cbcc077d543504802a6a48a
title: 关于 Tableau Server 数据字典（工作组数据库）
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/data_dictionary.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/data_dictionary.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df499d62203a163c0c3eb58af43726964031d24cd3f20e9b92baeafd2f2cb451
description: Understand the Tableau Server Data Dictionary describing the workgroup PostgreSQL repository database.
---
[跳转到主要内容](#main-content)

# 关于 Tableau Server 数据字典

Tableau Server 数据字典包括有关 Tableau Server 存储库的“工作组”PostgreSQL 数据库中的表和视图的信息。此数据库为 Tableau Server 提供永久存储，主要用于支持该应用程序。数据字典并未详尽描述数据库中的所有表和字段，但可供想要查询数据库来了解有关 Tableau Server 使用情况相关信息的客户使用。由于数据库及其内容旨在为 Tableau Server 提供支持，因此结构和内容可能会更改而不给出警告。这意味着通过直接查询数据库生成的任何自定义视图都可能会损坏。

> [!IMPORTANT]
> 
> **重要信息**：数据字典**按原样**提供支持。如需根据字典创建报告的帮助，包括向数据库写入查询或更新损坏的工作簿，请参与 Tableau 社区论坛。

[打开数据字典](https://tableau.github.io/tableau-data-dictionary/2026.3/data_dictionary.htm "数据字典")。
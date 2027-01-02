---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 75b6decfb38909ca0a88e5f8aaee18a0992084d85d1eb28e1c65b60134388d90
title: 开发人员资源
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/dev_resources.md
canonical_url: https://help.tableau.com/current/online/zh-cn/dev_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb8990bd02e144dbeedbac194b69be854468a6510b4b3d4d111f8118d80656bc
description: Overview of developer resources like the JavaScript API, REST API, and Developer Portal.
---
[跳转到主要内容](#main-content)

# 开发人员资源

有关与扩展和自动化 Tableau 相关的一切问题，可访问 [Tableau开发人员门户](https://www.tableau.com/zh-cn/developer)。在那里，您可以访问：

- **JavaScript API** — 将 Tableau 视图整合到您自己的 Web 应用程序中。
- **Tableau Cloud Manager REST API** — 在租户中集中管理和配置多个 Tableau Cloud 站点及其用户。
- **Tableau REST API** — 通过 HTTP 在 Tableau Server 或 Tableau Cloud 上管理预置、权限和发布。利用 REST API，您可以访问数据源、项目、工作簿、站点用户和站点背后的功能。您可以使用此访问权限来创建自定义应用程序，或通过脚本与服务器资源交互。
- **Tableau SDK** — 使用 C、C++、Java 或 Python 根据任何数据创建数据提取，然后发布数据提取。
- **Tableau 元数据 API**— 使用 GraphQL，您可以发现和查询 Tableau 内容及相关的外部资产和元数据。
- **Web 数据连接器** — 在 JavaScript 中创建 Tableau 连接，以连接到几乎任何可通过 HTTP 访问的数据。这可能包括内部 Web 服务、JSON 数据、XML 数据、REST API 和许多其他来源。
- ODBC 连接器 — 使用 ODBC（开放式数据库连接）创建连接，ODBC 是一系列广泛的数据源支持的数据访问协议。在 Tableau Desktop 中，您可以使用内置的 ODBC 连接器连接到遵循 ODBC 的任何来源。

除了获得这些资源之外，您还可以获得完整的文档和示例，并与 Tableau 开发人员社区合作。

### **Tableau Cloud 用户须知**

- 对 Tableau Cloud 进行 REST API 调用时，您需要使用您的站点所在实例的 URL。例如，https://10ay.online.tableau.com/
    
    有关信息，请参见[使用 URI 来指定资源](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_fundamentals.htm#using_uris_for_resources)下的**为 Tableau Cloud 指定资源**。
- 并非 Tableau REST API 中提供的所有方法都适用于 Tableau Cloud。有关信息，请参见 [API 参考](https://help.tableau.com/current/api/rest_api/en-us/help.htm#REST/rest_api_ref.htm)中按类别列出的 API 列表。

[转到开发人员社区](https://community.tableau.com/s/topic/0TO4T000000QF8eWAG/developers)
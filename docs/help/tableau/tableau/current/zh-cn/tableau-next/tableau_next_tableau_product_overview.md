---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4a44d694c4cd18ebe5d33bfe56faee2709cc74fc21d68aefb1983a23080ac389
title: Tableau 的产品和功能
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/tableau-next/tableau_next_tableau_product_overview.md
canonical_url: https://help.tableau.com/current/tableau-next/zh-cn/tableau_next_tableau_product_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9cd791fe6e2c4a137693ccee45a5e6dd3861b61346c0d014389bbdb080576eea
description: Understand Tableau's products and features across the Salesforce platform.
products:
  - Tableau Next
---
[跳转到主要内容](#main-content)

# Tableau 的产品和功能

Tableau 作为一个术语现在在 Salesforce 生态系统中用来指代分析。历史上称为 _Tableau_ 的产品在本主题中称为 _Tableau by Tableau_。这将这些产品和功能与 _Tableau Next_（与 Data Cloud 集成的 Salesforce 分析平台）和 _Tableau Semantics_（Data 360 和 Tableau Next 的语义层）区分开来。

## Salesforce 平台上的 Tableau

Salesforce 内部开发了一些使用 Tableau 品牌的分析产品。这些产品基于 Salesforce 代码库构建，是 Salesforce CRM 生态系统的原生产品。

- [Tableau Semantics](https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&type=5) - 集成到 Data 360 和 Tableau Next 中的语义层。
- [Tableau Next](https://www.salesforce.com/analytics/tableau-next/) - 一个内置于 Salesforce 中的代理分析平台，利用 [Data 360](https://www.salesforce.com/data/ "有关 Data Cloud 的信息") 的强大功能结合了 [CRM Analytics](https://www.salesforce.com/analytics/crm/)、Tableau by Tableau 和 AI 的优点。
    - 以 Tableau Next Creator 和 Tableau Next 使用者身份获得许可。
- [Agentforce Tableau](https://help.salesforce.com/s/articleView?id=analytics.tua_ai.htm&type=5) - Tableau Next 中的 Agentforce（即 Agentforce Tableau）是 Tableau Next 中的 AI 驱动的分析技能，包括 Concierge：Analytics Q&A、Data Pro 和 Inspector。

Salesforce CRM 中还集成了 Tableau by Tableau 功能。

- [Tableau Pulse](https://www.salesforce.com/analytics/tableau/pulse/) - Tableau Pulse 的专用版本，它将开箱即用的指标和 AI 驱动的见解直接引入 Salesforce 的工作流程。

## Tableau by Tableau

_Tableau by Tableau_ 是一个术语，我们用来描述在 [Tableau](https://www.tableau.com/zh-cn/products/tableau#product-portfolio) 生态系统中开发的产品组合。

- [Tableau Desktop](https://www.tableau.com/zh-cn/products/desktop) - 制作工具。原始 Tableau 产品，也是 Tableau 的核心（作为 Desktop 或 Web 制作），提供查看和理解数据的能力。
    - 可以单独用于创建可视化项和仪表板，或者将分析资产和精选数据源发布到 Tableau Cloud 或 Tableau Server。
- [Tableau Cloud](https://www.tableau.com/zh-cn/products/cloud-bi) 或 [Tableau Server](https://www.tableau.com/zh-cn/products/server) - 分析平台。Tableau Cloud 完全托管，Tableau Server 在本地。
    - 包含作为基于浏览器的 Tableau Desktop 的 Web 制作功能，以及分析资产的共享和使用平台。
- [Tableau Prep](https://www.tableau.com/zh-cn/products/prep) - 数据清理工具，用于创建 Tableau Desktop、Tableau Cloud 或 Tableau Server 使用的数据输出。
    - [Tableau Prep Builder](https://help.tableau.com/current/prep/zh-cn/prep_about.htm "关于 Prep Builder") - 数据清理工具本身，其中构建了流程来合并、清理和调整数据。
    - [Tableau Prep Conductor](https://help.tableau.com/current/online/zh-cn/prep_conductor_online_intro.htm "有关 Prep Conductor 的 Tableau 帮助") - 作为 Tableau Prep 产品的计划部分，Tableau Prep Conductor 在 Tableau Cloud 或 Tableau Server 中提供，用于计划和自动运行已发布的 Prep 流程。作为 Enterprise 和 Tableau+ 许可证捆绑包中的 Data Management 层的一部分提供。
- [Tableau Public](https://public.tableau.com/app/discover) - 在云中创建和共享数据可视化项的免费平台（用于代替 Tableau Desktop 以及 Tableau Cloud 或 Tableau Server）。Tableau Public 是开放的，不受管控，它不安全，适用于旨在公开提供的内容（数据新闻、娱乐内容、个人作品集等）。
- [Tableau Mobile](https://www.tableau.com/zh-cn/products/mobile) - App Store 和 Google Play 上的免费应用，用于使用 Tableau Cloud 或 Tableau Server 上发布的内容。
- [Tableau Reader](https://www.tableau.com/zh-cn/products/reader) - 用于使用 Tableau Desktop 工作簿的产品。Reader 是一款免费工具，没有安全或管控功能。

Tableau 产品中还有一些功能和工具。

- [Tableau Pulse](https://www.tableau.com/zh-cn/products/tableau-pulse) - 范围指标可在您工作的地方访问，作为 Tableau Cloud 的一部分提供（最初是独立产品，现在与 Tableau Cloud 捆绑在一起），并可在您已经使用的工具（例如 Slack 和电子邮件）中访问。
- [Tableau Agent](https://www.tableau.com/zh-cn/products/tableau-agent) - 帮助您创建可视化项或理解仪表板的 AI 助手。
    - [Tableau 中的 AI](https://www.tableau.com/zh-cn/blog/what-is-tableau-ai) 是整个产品中所有生成式 AI (GAI) 功能的组合，包括 Tableau Pulse 见解和 Tableau Agent。
- [Tableau Catalog](https://www.tableau.com/zh-cn/products/add-ons/catalog) - 用于世系、影响分析、数据质量警告等的数据管理工具。作为 Enterprise 和 Tableau+ 许可证捆绑包中的 Data Management 层的一部分提供
- [Tableau Cloud Manager](https://help.tableau.com/current/online/zh-cn/cloud_manager_intro.htm) (TCM) - 用于管理多个 Tableau Cloud 站点的免费管理工具
- [Tableau Bridge](https://help.tableau.com/current/online/zh-cn/to_bridge_faq.htm) - 用于将数据从非云数据源引入 Tableau Cloud 的免费工具。
- [Tableau Exchange](https://www.tableau.com/zh-cn/solutions/exchange) - Tableau 构建的扩展程序和第三方扩展程序的平台，包括加速器、可视化项扩展程序、仪表板扩展程序和数据连接器。（Salesforce 版本为 Marketplace。）

Tableau 的 Tableau 以[许可证](https://www.tableau.com/zh-cn/pricing/tableau-license-types)的形式出售。

- 用户许可证是分层的：
    - Tableau Viewer - Tableau Server 或 Tableau Cloud 上的使用席位。
    - Tableau Explorer - Tableau Server 或 Tableau Cloud 上的使用和数据探索席位。
    - Tableau Creator - Tableau Server 或 Tableau Cloud 上的制作席位，还允许访问 Tableau Desktop 和 Tableau Prep。
- 许可证可以作为捆绑版本 (SKU) 购买：
    - [Tableau+](https://www.tableau.com/zh-cn/blog/what-is-tableau-plus) - Tableau Cloud 的许可版本，包括适用于 Viewer（查看者）、Explorer 和 Creator 的用户许可证，以及对 Data 360 和 Data 360 积分的使用访问权限，以及 Tableau Pulse 的一些附加功能。Tableau+ 中还包括 Tableau Next。
    - [Tableau Enterprise](https://www.tableau.com/zh-cn/products/tableau#plans-pricing "链接到 Tableau Enterprise 相关信息") - Tableau Cloud 或 Tableau Server 的许可版本，包括用户许可证和其他功能。
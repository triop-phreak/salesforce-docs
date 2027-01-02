---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ec02f75e42a5b176ce3279ce3c028ae2396e11e7e8f235872bde2a3e1609dd7
title: 使用 Tableau Exchange 中合作伙伴构建的连接器
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/gallery_connectors.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/gallery_connectors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c1fcda9c729310e55a7edcd7cdeabae36cb0e0bc869eca8d7760c0737a25dcd
description: Find, install, and use partner-built connectors from the Tableau Exchange.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 使用 Tableau Exchange 中合作伙伴构建的连接器

Tableau Desktop 具有数十个由合作伙伴构建、合作伙伴支持的连接器，您可以在 Tableau Exchange 中进行选择。

有关创建自己的连接器并将其提交到 Tableau Exchang 的信息，请参见[使用 Tableau 连接器 SDK 构建的连接器](https://help.tableau.com/current/pro/desktop/zh-cn/examples_connector_sdk.htm)。

## 选择并安装合作伙伴构建的连接

“连接”窗格中提供了合作伙伴构建的连接器或其他自定义连接器。这些连接器列在“其他连接”下，也可从 [Tableau Exchange 连接器](https://extensiongallery.tableau.com/connectors)页面获得。

1. 单击左侧窗格中的“连接”。
2. 从“连接”窗格中的“其他连接器”部分，单击要使用的连接器。
3. 单击“安装并重新启动 Tableau”。
    
    安装连接器后，它将出现在“连接”窗格的**“到服务器”**部分。

**注意**：如果您收到连接器无法加载的警告，请从 [Tableau Exchange 连接器](https://extensiongallery.tableau.com/connectors)页面安装您需要的 .taco 文件。如果系统提示您安装驱动程序，请转到 [Tableau Exchange](https://extensiongallery.tableau.com/connectors) 了解驱动程序下载说明和位置。

## 建立连接

若要使用从 Tableau Exchange 安装的连接器连接到数据，请执行以下操作：

1. 启动 Tableau，并在“连接”下选择刚刚安装的连接器的名称。有关数据连接的完整列表，请在“至服务器”下选择“更多”。
2. 输入建立连接所需的信息。
    
    如果未列出表或架构名称，请单击搜索图标，或在文本框中输入名称并单击搜索图标，然后选择名称。

## 使用数据

使用合作伙伴构建的连接器连接到数据时，它提供的功能与 Tableau 支持的连接器相同。连接之后，您可以：

- [定义数据源](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_prepare.htm)
- [对数据进行可视化](https://help.tableau.com/current/pro/desktop/zh-cn/getstarted_buildmanual_ex1basic.htm)
- [发布到服务器](https://help.tableau.com/current/pro/desktop/zh-cn/publish_overview.htm)（当服务器安装了连接器时）

**注意**：合作伙伴构建的连接器当前不支持发布到 Tableau Cloud。

## 另请参见

- [设置数据源](https://help.tableau.com/current/public/desktop/zh-cn/datasource_prepare.htm) – 向此数据源中添加更多数据，或者在分析数据之前准备数据。
- [构建图表和分析数据](https://help.tableau.com/current/public/desktop/zh-cn/design_and_analyze.htm) – 开始数据分析。

- [使用 Tableau 连接器 SDK 构建的连接器](https://help.tableau.com/current/pro/desktop/zh-cn/examples_connector_sdk.htm) - 创建您自己的连接器并将其提交到 Tableau Exchange。

## 此部分中的其他文章
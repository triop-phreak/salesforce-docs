---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bed56af776ba0d27d5816d09f4b1ac150cb00959b770eda94db742ff7e82bd2b
title: Splunk（已停用）
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/examples_splunk.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/examples_splunk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0be3ea276c7b0fb90ca4de80e29b2eeeb1872c464c396bb2c2e50af53b86a187
description: Connect Tableau to Splunk data using the ODBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[跳转到主要内容](#main-content)

# Splunk（已停用）

**注意：**Splunk 连接器已停用。我们建议您使用 [Tableau Exchange 上的 Splunk 连接器](https://exchange.tableau.com/zh-cn/products/931 "Tableau Exchange 中有关 Dremio JDBC 连接器的信息的链接")来代替此连接器。按照 Exchange 页面上的说明使用 Splunk 连接器进行连接。

**注意**：Splunk ODBC 连接器与 Splunk Enterprise 6 兼容。

不过，您可以在 Splunk 数据和不同数据库（或文件）中的数据之间创建一个跨数据库联接，但有一个例外。向 Tableau 数据源中添加新连接之后，您必须双击左侧窗格中的表，将其添加到画布。在创建跨数据库联接时，您无法将像平常一样将表从左侧窗格拖到画布。有关跨数据库联接的详细信息，请参见[联接数据](https://help.tableau.com/current/pro/desktop/zh-cn/joining_tables.htm#integration)。

注意：在不支持的 Splunk 表之间创建跨数据库联接。Splunk 表中的跨数据库联接会导致 Tableau 数据源中除最后一个 Splunk 连接外的所有连接消失。

## 另请参见

- [设置数据源](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_prepare.htm) – 向此数据源中添加更多数据，或者在分析数据之前准备数据。
- [构建图表和分析数据](https://help.tableau.com/current/pro/desktop/zh-cn/design_and_analyze.htm) – 开始数据分析。
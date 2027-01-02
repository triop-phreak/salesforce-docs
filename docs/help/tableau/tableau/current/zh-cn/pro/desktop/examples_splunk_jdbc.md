---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a8888ee6e0d82d8137bceb8a0c971e70dce162f6a10f565dad989e8e7ab7d60
title: Splunk JDBC
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/examples_splunk_jdbc.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/examples_splunk_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bf637814e68de4b1a0166e40c575532c421fc74b1bb70454ea591c8197529e1a
description: Connect Tableau to Splunk data using the JDBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[跳转到主要内容](#main-content)

# Splunk JDBC

**注意：**我们建议您使用 [Tableau Exchange 上的 Splunk JDBC 连接器](https://exchange.tableau.com/zh-cn/products/931 "Tableau Exchange 中有关 Splunk JDBC 连接器的信息的链接")来代替此连接器。按照 Exchange 页面上的说明使用 Denodo JDBC 连接器进行连接。

本文介绍如何使用 Splunk JDBC 连接器将 Tableau 连接到 Splunk 数据并设置数据源。

## 开始之前

在开始之前，请收集以下连接信息：

- 服务器 URL，包括数据库的名称（如果有多个数据库）
- 用户名和密码
- 访问令牌
- HTTPEventCollectorToken

### 需要驱动程序

此连接器需要驱动程序才能与数据库通信。如果计算机上未安装该驱动程序，Tableau 将在连接对话框中显示一条错误消息，其中包含指向[驱动程序下载](https://www.tableau.com/zh-cn/support/drivers)页面的链接，您可在该页面中找到驱动程序链接和安装说明。

## 进行连接并设置数据源

1. 启动 Tableau，并在“连接”下选择“Splunk JDBC”。有关数据连接的完整列表，请在“至服务器”下选择“更多”。然后执行以下操作：
    
    1. 输入服务器 URL。应使用 HTTPS 连接到 Splunk 数据。
    2. 输入您的用户名和密码。
    3. 选择“登录”
        
        如果 Tableau 无法建立连接，请验证您的凭据是否正确。如果仍然无法连接，则说明您的计算机在定位服务器时遇到问题。请与您的网络管理员或数据库管理员联系以获得更多帮助。
2. 在数据源页面上，执行下列操作：
    
    1. （可选）在页面顶部选择默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。例如，使用可帮助其他数据源用户推断出要连接的数据源的数据源命名约定。
    2. 在“已保存搜索”下的文本框中输入保存的搜索名称，或从列表中选择保存的搜索，并将其拖到数据源页面顶部的框中。
    3. 选择工作表标签以开始分析。

## 另请参见

- [设置数据源](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_prepare.htm) – 向此数据源中添加更多数据，或者在分析数据之前准备数据。
- [构建图表和分析数据](https://help.tableau.com/current/pro/desktop/zh-cn/design_and_analyze.htm) – 开始数据分析。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f3b1d1847e3e53e785cf62e71ee037d9da57b587824aa47606ef9aaacc63d83
title: Jira
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/examples_jira.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/examples_jira.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 97a9dfc4e1d19ea1a5621c2bd19cfe6e76c45c31ba24fce6be1ad9c62b3fa3e9
description: Connect Tableau to Jira and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[跳转到主要内容](#main-content)

# Jira

本文介绍如何将 Tableau 连接到 Jira 并设置数据源。

## 开始之前

在开始之前，请收集以下连接信息：

- Jira 端点 URL
- 用户名
- API 令牌或密码

### 需要驱动程序

此连接器需要驱动程序才能与数据库通信。如果计算机上未安装该驱动程序，Tableau 将在连接对话框中显示一条错误消息，其中包含指向[驱动程序下载](https://www.tableau.com/zh-cn/support/drivers)页面的链接，您可在该页面中找到驱动程序链接和安装说明。

## 进行连接并设置数据源

1. 启动 Tableau，并在“连接”下选择“Jira”。有关数据连接的完整列表，请在“至服务器”下选择“更多”。然后执行以下操作：
    
    1. 输入 Jira 端点的**“URL”**和**“用户”**。
    2. 选择**“身份验证方案”**，并输入所需的 API 令牌或密码。
    3. 选择“登录”。
        
        如果 Tableau 无法建立连接，请验证您的凭据是否正确。如果仍然无法连接，则说明您的计算机在定位服务器时遇到问题。请与您的网络管理员或数据库管理员联系以获得更多帮助。
2. 在数据源页面上，执行下列操作： 
    
    1. （可选）在页面顶部选择默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。例如，使用可帮助其他数据源用户推断出要连接的数据源的数据源命名约定。
    2. 从“数据库”下拉列表中，选择搜索图标，或在文本框中输入架构名称并选择搜索图标，然后选择架构。
    3. 在“表”文本框中，选择表或使用搜索字段搜索表。
    4. 将表拖到画布，然后选择工作表标签以开始分析。

## 另请参见

- [设置数据源](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_prepare.htm) – 向此数据源中添加更多数据，或者在分析数据之前准备数据。
- [构建图表和分析数据](https://help.tableau.com/current/pro/desktop/zh-cn/design_and_analyze.htm) – 开始数据分析。
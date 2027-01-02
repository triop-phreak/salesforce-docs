---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1feab9667088a372400d11a9254fd3ab673f693447f244a1de8a602c5dae902
title: SAP SuccessFactors
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/examples_sapsuccessfactors.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/examples_sapsuccessfactors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd605896e389f9ce9c3a7065244b57a1675a2e038419738cb1b7037ea40dc100
description: Connect Tableau to the SAP SuccessFactors application and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[跳转到主要内容](#main-content)

# SAP SuccessFactors

本文介绍如何将 Tableau 连接到 SAP SuccessFactors 应用程序并设置数据源。

## 开始之前

在开始之前，请收集以下连接信息：

- 环境帐户 ID
- 身份验证信息

### 需要驱动程序

此连接器需要驱动程序才能与数据库通信。如果计算机上未安装该驱动程序，Tableau 将在连接对话框中显示一条错误消息，其中包含指向[驱动程序下载](https://www.tableau.com/zh-cn/support/drivers)页面的链接，您可在该页面中找到驱动程序链接和安装说明。

## 进行连接并设置数据源

1. 启动 Tableau，并在“连接”下选择“SuccessFactors”。有关数据连接的完整列表，请在“至服务器”下选择“更多”。然后执行以下操作：
    
    1. 输入应用程序 ID。
    2. 输入身份验证信息。
    3. 选择**“登录”**。
    
    **注意：**如果 Tableau 无法建立连接，请验证您的凭据是否正确。如果仍然无法连接，请与您的网络管理员或数据库管理员联系。
2. 在数据源页面上，执行下列操作：
    
    1. （可选）在页面顶部选择默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。例如，使用可帮助其他用户推断出要连接的数据源的数据源命名约定。
    2. 从**“数据库”**下拉列表中，选择一个数据库。
    3. 在**“表”**下，选择表或使用搜索字段按名称搜索表。
    
    ## 另请参见
    
    - [设置数据源](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_prepare.htm) – 向此数据源中添加更多数据，或者在分析数据之前准备数据。
    - [构建图表和分析数据](https://help.tableau.com/current/pro/desktop/zh-cn/design_and_analyze.htm) – 开始数据分析。
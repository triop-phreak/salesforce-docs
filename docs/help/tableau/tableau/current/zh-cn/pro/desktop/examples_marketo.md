---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b2f42540f169cf57630d8d1e5a324c4c3a73ecd1355d2c1f8896f1af4c8c66e0
title: Marketo
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/examples_marketo.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/examples_marketo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba66eecb99135c8b188b18f92c0f99f17072b41667b15211f5fcb61b2cfe5c81
description: Connect Tableau to Marketo and set up the data source.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# Marketo

本文介绍如何将 Tableau 连接到 Marketo 并设置数据源。

**注意：**此连接器替换下面[Marketo（已弃用）](#Marketo_deprecated)中记录的已弃用 Marketo 连接器。

## 开始之前

在开始之前，请收集以下连接信息：

- REST 端点 URL
- 客户端 ID
- 客户端密码

### 需要驱动程序

此连接器需要驱动程序才能与数据库通信。如果计算机上未安装该驱动程序，Tableau 将在连接对话框中显示一条错误消息，其中包含指向[驱动程序下载](https://www.tableau.com/zh-cn/support/drivers)页面的链接，您可在该页面中找到驱动程序链接和安装说明。

## 进行连接并设置数据源

1. 启动 Tableau，并在“连接”下选择“Marketo”。有关数据连接的完整列表，请在“至服务器”下选择“更多”。然后执行以下操作：
    1. 输入 REST 端点 URL。
    2. 输入 OAuth 客户端 ID 和密文。
    3. 选择是否使用批量数据提取 API。
    4. 选择“登录”。
        
        **注意：**如果 Tableau 无法建立连接，请验证您的凭据是否正确。如果仍然无法连接，请与您的数据库或网络管理员联系。
2. 在数据源页面上，完成以下步骤：
    1. （可选）在页面顶部选择默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。例如，使用可帮助其他数据源用户推断出要连接的数据源的数据源命名约定。
    2. 从“数据库”下拉列表中，选择一个数据库。
    3. 在“表”下，选择表或使用搜索字段按名称搜索表。
    4. 将表拖到画布，然后选择工作表标签以开始分析。

Marketo（已弃用）

> [!WARNING]
> 
> **警告：**Marketo 连接器将于 2026 年 7 月 1 日停用。该连接器已在 2023.1 版本中弃用。您可以使用该连接器，直至其停用为止。一旦连接器停用，它就会从 Tableau 用户界面中移除，使用该连接器的任何数据源将不再按预期工作。

**重要信息：**本主题介绍将在即将发布的版本中停用的已弃用连接器。一旦此已弃用的连接器停用，此文档将被移除。

## 开始之前

在开始之前，请收集以下连接信息：

- 自定义服务端点
- 客户端 ID
- 客户端密码

有关如何创建从 Marketo 中进行连接所需的自定义服务信息的详细信息，请参见 Marketo 网站上的 [Custom Service（自定义服务）](http://developers.marketo.com/documentation/rest/custom-service/)主题。

## 进行连接并设置数据源

1. 启动 Tableau，并在“连接”下选择“Marketo”。有关数据连接的完整列表，请在“至服务器”下选择“更多”。然后执行以下操作：
    1. 输入您的自定义服务端点、客户端 ID 和客户端密码。
    2. 选择“登录”。
    3. 选择“筛选器类型”：“相对日期范围”或“固定日期范围”，然后选择或指定范围。
    4. 选择“连接”以授权 Marketo 与 Tableau Desktop 安全地共享您的数据。  
        
        如果 Tableau 无法建立连接，请验证您的凭据是否正确。如果仍然无法连接，则说明您的计算机在定位服务器时遇到问题。请与您的网络管理员或 Marketo 管理员联系。
2. 在数据源页面上，执行下列操作：
    1. （可选）在页面顶部选择默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。例如，使用可帮助其他数据源用户推断出要连接的数据源的数据源命名约定。
    2. 在“表”下方，选择一个表并将它拖到画布的顶部。
    3. 选择工作表标签以开始分析。  
        
        选择工作表标签后，Tableau 将通过创建数据提取来导入数据。请注意，Tableau Desktop 只支持 Marketo 的数据提取。您可通过刷新数据提取来更新数据。有关详细信息，请参见[提取数据](https://help.tableau.com/current/pro/desktop/zh-cn/extracting_data.htm)。
        
        根据包含的数据量，创建数据提取可能需要一些时间。

### Bulk API 检索某些表的数据

Tableau 使用 Bulk API 来检索“**All Activities**”、“**Leads**”和“**Leads by List - <list name>**”表的数据，从而减少了 API 调用次数。有关详细信息，请参见 Marketo 网站上的[批量数据提取](https://developers.marketo.com/rest-api/bulk-extract/)文档。

您可以使用“Daily API Usage”（每日 API 使用情况）和“Weekly API Usage”（每周 API 使用情况）表来监视 API 使用情况。

## 使用加速器

您可以使用加速器快速构建专为 Tableau Desktop 和 Tableau Cloud 上的关键业务指标打造的信息性仪表板设计。有关详细信息，请参见[使用加速器快速可视化数据](https://help.tableau.com/current/pro/desktop/zh-cn/accelerators.htm)。

## 日期范围选择可能会影响性能

在执行分析时收集尽可能多的数据很有诱惑力，但是，从 Marketo 中检索记录可能很耗时间。Tableau 在检索数据之前并不知道特定日期范围内有多少数据。为此，您应首先限制日期范围，然后在评估性能之后再扩展。

为了能让您大致了解从 Marketo 中检索数据可能要花费多长时间，我们使用高速连接执行了一些测试。下表显示了在测试环境中检索给定数量的记录所花费的时间。

<table cellspacing="0" class="TableStyle-Basic-Border" style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;border-collapse: separate;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">记录数</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>检索所花费的时间</p></th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>1,000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>4.5 秒</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>10,000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>45 秒</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>100,000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>8 分钟</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>1,000,000</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>75 分钟</p></td></tr></tbody></table>

## 另请参见

- [设置数据源](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_prepare.htm) – 向此数据源中添加更多数据，或者在分析数据之前准备数据。
- [构建图表和分析数据](https://help.tableau.com/current/pro/desktop/zh-cn/design_and_analyze.htm) – 开始数据分析。
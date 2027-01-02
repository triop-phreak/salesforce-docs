---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a7d8c61074581d099cb2c9b141a39fb55381194a23cc134fe69647a9e65274b7
title: Oracle Eloqua
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/examples_eloqua.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/examples_eloqua.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd0829a7735e0e001abafe7b8202fa9aa037cf89fa89def8346d6eac7a69f608
description: Connect Tableau to Oracle Eloqua and set up the data source.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# Oracle Eloqua

本主题描述了如何将 Tableau 连接到 Oracle Eloqua 和设置数据源。

**注意：**此连接器替代了下面[Eloqua（已弃用）](#Eloqua_\(deprecated\))中记录的已弃用 Eloqua 连接器。

## 开始之前

在开始之前，请收集以下连接信息：

- 您必须是以下 Eloqua 安全组的成员：
    
    - 高级用户 - 营销
    - API 用户
- 公司名称
- 用户名
- 密码

### 需要驱动程序

此连接器需要驱动程序才能与数据库通信。如果计算机上未安装该驱动程序，Tableau 将在连接对话框中显示一条错误消息，其中包含指向[驱动程序下载](https://www.tableau.com/zh-cn/support/drivers)页面的链接，您可在该页面中找到驱动程序链接和安装说明。

## 进行连接并设置数据源

1. 选择 Tableau，并在“连接”下选择“Oracle Eloqua”。有关数据连接的完整列表，请在“至服务器”下选择“更多”。然后执行以下操作：
    1. 输入“用户”、“密码”和 “公司”。
    2. 选择**“架构”**。
    3. 选择“登录”。
        
        **注意：**如果 Tableau 无法建立连接，请验证您的凭据是否正确。如果仍然无法连接，则说明您的计算机在定位服务器时遇到问题。请与您的网络管理员或 Eloqua 管理员联系。
2. 在数据源页面上，执行下列操作：
    
    1. （可选）在页面顶部选择默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。例如，使用可帮助其他数据源用户推断出要连接的数据源的数据源命名约定。
    2. 从**“数据库”**下拉列表中，选择一个数据库。
    3. 在“表”下，选择表或使用搜索字段按名称搜索表。
    4. 将表拖到画布上，然后选择工作表标签以开始分析。

Eloqua（已弃用）

> [!WARNING]
> 
> **警告：**自 2023.1 版本起，Oracle Eloqua 连接器已弃用。您可以使用该连接器，直至其停用为止。一旦连接器停用，它就会从 Tableau 用户界面中移除，使用该连接器的任何数据源将不再按预期工作。已弃用的连接器将在替换连接器推出后的 1-2 个版本中停用。

**重要信息：**本主题介绍将在即将发布的版本中停用的已弃用连接器。一旦此已弃用的连接器停用，此文档将被移除。

## 开始之前

在开始之前，请收集并确认用于连接的此信息：

- 您必须是以下 Eloqua 安全组的成员：
    
    - 高级用户 - 营销
    - API 用户
- 公司名称
- 用户名
- 密码

## 进行连接并设置数据源

1. 选择 Tableau，并在“连接”下选择“Oracle Eloqua”。有关数据连接的完整列表，请在“至服务器”下选择“更多”。然后执行以下操作：
    1. 输入“公司名称”、“用户名”和“密码”，然后选择“登录”。
    2. 选择“筛选器类型”：“相对日期范围”或“固定日期范围”，然后选择或指定范围。
    3. 选择“连接”。
        
        如果 Tableau 无法建立连接，请验证您的凭据是否正确。如果仍然无法连接，则说明您的计算机在定位服务器时遇到问题。请与您的网络管理员或 Eloqua 管理员联系。
        
        验证了您的凭据之后，Eloqua 连接器将只会在必要时提示您进行身份验证。“注销”选项将再次启动身份验证过程。
        
        ![一个包含用于连接 Oracle Eloqua 的选项的窗口。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/example_eloqua_2.png)
2. 在数据源页面上，执行下列操作：
    
    1. （可选）在页面顶部选择默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。例如，使用可帮助其他数据源用户推断出要连接的数据源的数据源命名约定。
    2. 在“表”下方，选择一个表并将它拖到画布的顶部。
    3. 选择工作表标签以开始分析。
        
        选择工作表标签后，Tableau 将通过创建数据提取来导入数据。请注意，Tableau Desktop 只支持 Eloqua 的数据提取。您可通过刷新数据提取来更新数据。有关详细信息，请参见[提取数据](https://help.tableau.com/current/pro/desktop/zh-cn/extracting_data.htm)。
        
        根据包含的数据量，创建数据提取可能需要一些时间。

## 使用加速器

您可以使用加速器快速构建专为 Tableau Desktop 和 Tableau Cloud 上的关键业务指标打造的信息性仪表板设计。有关详细信息，请参见[使用加速器快速可视化数据](https://help.tableau.com/current/pro/desktop/zh-cn/accelerators.htm)。

日期范围选择可能会影响性能

在执行分析时收集尽可能多的数据很有诱惑力，但是，从 Eloqua 中检索记录可能很耗时间。Tableau 在检索数据之前并不知道特定日期范围内有多少数据。为此，您应首先限制日期范围，然后在评估性能之后再扩展。可以在“数据源”页面上修改日期范围。在“连接”下，选择连接的下拉箭头，并选择“编辑连接”。

为了能让您大致了解从 Eloqua 中检索数据可能要花费多长时间，我们使用高速连接执行了一些测试。下表显示了在测试环境中检索给定数量的记录所花费的时间。连接器每次请求检索 1000 条记录。

<table style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;border-collapse: separate;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">记录数</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>检索所花费的时间</p></th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>50,662 条记录</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>3 分钟 17 秒</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>95,214 行</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>6 分钟 14 秒</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>194,679 行</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>12 分钟 55 秒</p></td></tr></tbody></table>

Eloqua 限制

### 字段限制

某些 Eloqua 表可能经过自定义，包含超过 250 个字段。Tableau 当前会检索前 250 个字段，并忽略其余字段。当您选择“Events”（事件）、“Custom Objects”（自定义对象）、“Contracts”（合同）或“Accounts”（帐户）表时，如果存在的字段超过 Tableau 可检索的字段数，Tableau 将显示一条警告。

### 每日表请求限制

Tableau 请求的每个表都会计入 Eloqua 的每日请求限制数 2000。超过此限制时，Eloqua 操作人员可能会选择禁用 Tableau，在这种情况下，他们会与帐户所有者联系。您可以在 Eloqua 中使用 Eloqua Marketing Operations Center 来监视每日使用情况。

### 增量刷新

对于所有活动标签（“活动 - 全部”除外），您现在可以实现增量刷新。有关详细信息，请参见[刷新数据提取](https://help.tableau.com/current/pro/desktop/zh-cn/extracting_refresh.htm)。

## 另请参见

- [设置数据源](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_prepare.htm) – 向此数据源中添加更多数据，或者在分析数据之前准备数据。
- [构建图表和分析数据](https://help.tableau.com/current/pro/desktop/zh-cn/design_and_analyze.htm) – 开始数据分析。
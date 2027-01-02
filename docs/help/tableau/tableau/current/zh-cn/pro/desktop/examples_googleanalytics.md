---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 29eedc6444cbfb5b2fa05281d5160e990ea439ddc78c44ff72f550c75fe239d3
title: Google Analytics（分析）
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/examples_googleanalytics.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/examples_googleanalytics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1368f29c58d50917faf3bc44d8c9888cc10cd572c255f860fc72392dc9d1f82d
description: Connect Tableau to Google Analytics (Universal Analytics) and set up the data source.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# Google Analytics（分析）

**注意：**在使用 Google API 或将信息从 Google API 传输到其他应用程序时，Tableau 遵守[Google 的 API 服务用户数据政策](https://developers.google.com/terms/api-services-user-data-policy)和有限使用要求。

本文介绍如何将 Tableau 连接到 Google Analytics (GA) 并设置数据源。

**注意：**不支持 Google Analytics 4 属性。

## 开始之前

在开始之前，请收集以下连接信息：

- GA 电子邮件地址和密码

## 推荐配置

### 设置自定义 OAuth 客户端以使用贵公司的 IT 策略

您可以使用自定义 OAuth 客户端根据您自己的 IT 策略完全控制您的 OAuth 配置。使用您自己的 OAuth 客户端的选项使您免于受制于 Tableau 发布周期和 Tableau 的 OAuth 客户端轮换计划。有关如何配置您自己的 OAuth 客户端的信息，请参见[为站点配置自定义 OAuth](https://help.tableau.com/current/server/zh-cn/config_oauth_google.htm#custom)。

## 进行连接并设置数据源

1. 启动 Tableau，并在“连接”下选择“Google Analytics”。有关数据连接的完整列表，请在“至服务器”下选择“更多”。在 Tableau 在默认浏览器中打开的选项卡内，请执行以下操作：

1. 使用您的电子邮件或电话登录 GA，然后选择“下一步”以输入您的密码。

![Google Analytics 登录屏幕，包含用于输入您的电子邮件或电话号码的字段。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/example_googleanalytics2.png)

3. 选择“允许”，以便 Tableau Desktop 能够访问您的 GA 数据。
4. 收到通知时关闭浏览器窗口。

3. 在数据源页面上，执行下列操作：

1. （可选）在页面顶部选择默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。例如，使用可帮助其他数据源用户推断出要连接的数据源的数据源命名约定。
2. 按照数据源页面顶部的步骤进行操作以完成连接。
    
    1. 步骤 1 - 使用下拉菜单选择“帐户”、“属性”和“配置文件”。
    2. 步骤 2 – 为日期范围和分段选择筛选器。
        
        - 对于“日期范围”，您可以选择其中一个预定义的日期范围或者选择特定日期。选择日期范围时，GA 只能提供直至上一个整天的完整数据。例如，如果选择“前 30 天”，则将检索到昨天为止的过去 30 天的数据。
        - 对于“分段”，选择要筛选数据的分段。分段是可以为 GA 连接设置的现有筛选器。默认分段由 Google 定义，自定义分段由用户在 GA 网站上定义。分段还有助于防止通过筛选分段所定义的数据来进行抽样。例如，您可以利用分段来获取特定平台（例如平板电脑）或特定搜索引擎（例如 Google）的结果。
    3. **注意：** GA 会限制它在查询中返回的数据量。当您尝试检索的数据量超过 GA 在单一查询中所允许的数据量时，GA 会改为返回抽样数据。如果 Tableau 检测到您的 GA 查询可能会返回抽样数据，Tableau 会改为尝试绕过查询限制以返回所有数据。有关详细信息，请参见以下[所有数据与查询返回的抽样数据](#Return)。  
        
        步骤 3 – 使用“添加维度”和“添加度量”下拉菜单添加维度和度量，或者从“选择度量组”下拉菜单中选择预定义的一组度量。有些维度和度量不能一起使用。有关详细信息，请参见 Google 开发人员网站上的[维度和指标参考指南](https://developers.google.com/analytics/devguides/reporting/core/dimsmets)。
3. 选择工作表标签以开始分析。选择工作表标签后，Tableau 将通过创建数据提取来导入数据。Tableau Desktop 只支持 Google Analytics 的数据提取。您可通过刷新数据提取来更新数据。有关详细信息，请参见[提取数据](https://help.tableau.com/current/pro/desktop/zh-cn/extracting_data.htm)。

## 所有数据与查询返回的抽样数据

GA 可限制它从查询中返回的数据量，并改为提供抽样数据。抽样数据是随机的数据子集。对抽样数据执行分析时，可能会错过感兴趣的异常值，因此聚合可能不正确。如果 Tableau 检测到您的查询可能会返回抽样数据，默认情况下，Tableau 会根据您的查询创建多个查询，然后合并查询结果以返回所有数据。

当 Tableau 返回所有数据时，您可能会看到以下消息。

![查询返回采样数据。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/ga_alldata_queryreturns.png)

如果查询在查询限制范围内，则 GA 不会返回抽样数据，并且您看不到上述消息。

#### 排查返回所有数据的问题

如果您的查询继续返回抽样数据，请考虑以下原因：

- **缺少必需的上下文变量** - 不支持 Google Analytics 4 属性。
- **缺少日期维度** – 必须在查询中使用日期维度才能返回所有数据。
- **数据太多** – 查询包含的数据可能太多。缩小日期范围。最小日期范围为一天。
- **不可聚合的维度和度量** – 某些维度和度量无法分为多个查询。如果您怀疑查询中某个有问题的维度或度量，请将光标悬停在“所有数据”按钮上以查看显示要从查询中移除哪些维度或度量的工具提示。
- **旧版工作簿** – 在 Tableau Desktop 9.1 及更早版本中创建的工作簿无法返回所有数据。在 Tableau Desktop 9.2 及更高版本中打开旧版工作簿，并保存该工作簿。

#### 返回抽样数据

某些情况下，当工作簿性能很重要，或者有一些您想要在查询中使用的特定维度和度量不受 Tableau 的默认查询流程支持，请改用抽样数据。若要返回抽样数据，请选择“抽样数据”按钮。

![查询返回采样数据。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/ga_all_to_sampled.png)

## 另请参见

- [设置数据源](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_prepare.htm) – 向此数据源中添加更多数据，或者在分析数据之前准备数据。
- [构建图表和分析数据](https://help.tableau.com/current/pro/desktop/zh-cn/design_and_analyze.htm) – 开始数据分析。

[帮助您更加充分利用 Google Analytics 的 5 点技巧](https://www.tableau.com/zh-cn/learn/whitepapers/5-tips-get-more-google-analytics) - 阅读 Tableau 白皮书（需要注册或登录）。
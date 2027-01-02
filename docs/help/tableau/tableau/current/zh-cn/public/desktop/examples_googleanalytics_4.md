---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af176ed5f2e110ed16abbb2abddc75e4bc2516175f2d236e1d09ffea7bd7d8fb
title: Google Analytics 4
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/examples_googleanalytics_4.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/examples_googleanalytics_4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5550121a7f532f73829be0f470e169be60534cd52134180edd478bd0c57a9a3f
description: Connect Tableau to Google Analytics 4 and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# Google Analytics 4

**注意：**在使用 Google API 或将信息从 Google API 传输到其他应用程序时，Tableau 遵守[Google 的 API 服务用户数据政策](https://developers.google.com/terms/api-services-user-data-policy)和有限使用要求。

本文介绍如何将 Tableau 连接到 Google Analytics 4 并设置数据源。

## 开始之前

在开始之前，请收集以下连接信息：

- Google Analytics 电子邮件地址和密码

## 推荐配置

### 设置自定义 OAuth 客户端以使用贵公司的 IT 策略

您可以使用自定义 OAuth 客户端根据您自己的 IT 策略完全控制您的 OAuth 配置。使用您自己的 OAuth 客户端的选项使您免于受制于 Tableau 发布周期和 Tableau 的 OAuth 客户端轮换计划。有关如何配置您自己的 OAuth 客户端的信息，请参见[为站点配置自定义 OAuth](https://help.tableau.com/current/server/zh-cn/config_oauth_google.htm#custom)。

## 进行连接并设置数据源

1. 启动 Tableau，然后在**“连接”**下，从**“其他连接器”**列表中选择**“Google Analytics 4”**。
2. 选择**“安装并重新启动 Tableau”**以安装连接器。
3. Tableau 重新启动后，在**“连接”**下，从“已安装的连接器”列表中选择**“Google Analytics 4”**。
4. 使用 Google 电子邮件地址和密码登录。
5. 选中权限框以允许 Tableau 查看和下载您的 Google Analytics 数据。
6. 按照 Google Analytics 4 对话窗口中的步骤完成连接。

1. 选择**“帐户”**和**“属性”**。
2. 在**“日期范围”**中，选择默认日期范围或特定日期。

日期范围可以是“固定开始和结束日期”、“相对于固定开始日期”或“相对于刷新日期”（即创建或刷新连接的当前日期）。

4. 添加维度和指标（度量）。
    
    **注意：**有些维度和度量不能一起使用。有关详细信息，请参见 Google 开发人员网站上的[维度和指标参考指南](https://ga-dev-tools.google/ga4/dimensions-metrics-explorer/)。
5. 检查您的连接属性并选择**“连接”**。

1. （可选）在**“数据源”**页面上选择页面顶部的默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。
    
    例如，使用可帮助其他数据源用户推断出要连接的数据源的数据源命名约定。
2. 选择工作表标签以开始分析。选择工作表标签后，Tableau 将通过创建数据提取来导入数据。

**注意：**Tableau 只支持 Google Analytics 4 的数据提取。您可通过刷新数据提取来更新数据。有关详细信息，请参见[“提取数据”](https://help.tableau.com/current/pro/desktop/zh-cn/extracting_data.htm)。

## Google Analytics 4 疑难解答

### 报告类型

Google Analytics 4 连接器依赖于 Google Analytics Data API 的基本核心报告功能。目前不支持群组报告、数据透视报告、实时报告和漏斗报告。

## 配额

Google Analytics 4 连接器的使用受核心配额类别中 Google Analytics Data API 配额的限制。其他详细信息可以在 [Google Analytics Data API 指南](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas)中找到。

## 另请参见

- [设置数据源](https://help.tableau.com/current/public/desktop/zh-cn/datasource_prepare.htm) – 向此数据源中添加更多数据，或者在分析数据之前准备数据。
- [构建图表和分析数据](https://help.tableau.com/current/public/desktop/zh-cn/design_and_analyze.htm) – 开始数据分析。

[帮助您更加充分利用 Google Analytics 的 5 点技巧](https://www.tableau.com/zh-cn/learn/whitepapers/5-tips-get-more-google-analytics) - 阅读 Tableau 白皮书（需要注册或登录）。
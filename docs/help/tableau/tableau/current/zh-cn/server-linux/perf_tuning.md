---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d142f418c76a578fdc3157effcac1a69fd546b3a077192d8cc986aa4d6eae18b
title: 性能调整
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/perf_tuning.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/perf_tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4f65832fca9067141edf8dba838ad265cb2f4d9129828ae2c09f7a13b4aff211
description: Use collected performance data to identify ways to tune Tableau Server.
---
[跳转到主要内容](#main-content)

# 性能调整

本节介绍如何使用您收集的性能数据来确定提高 Tableau Server 性能的方式。因为两个服务器环境不可能完全相同，所以我们无法提供用于调整服务器性能的硬性快速规则。但是，您可以依据所收集的数据中的模式得出有关性能的结论。

例如，是否存在定期峰值？您在管理视图中注意到的任何模式是否与 监视工具中的类似模式相对应？通过观察像这样的模式，将能引导您完成测试和增量调整。

Tableau Server 的大多数性能调整都可归结为这些常规方法：

- **[针对用户流量进行优化](https://help.tableau.com/current/server-linux/zh-cn/perf_optimize_user_traffic.htm)：**这将调整服务器以快速响应用户请求和显示视图。
- **[针对数据提取进行优化](https://help.tableau.com/current/server-linux/zh-cn/perf_optimize_extracts.htm)：**这将调整服务器以针对发布的数据源刷新数据提取。如果组织有很多数据，并且数据需要尽可能保持最新，您可能需要针对数据提取刷新进行优化。
- **[针对数据提取查询密集型环境进行优化](https://help.tableau.com/current/server-linux/zh-cn/perf_tuning_long_queries_for_extracts.htm)：**这是一种专用服务器配置，用于针对将数据提取用作其数据源的工作簿的查询性能进行优化。

呈现视图和刷新数据提取在服务器上产生的负荷最大，所以应该针对您的组织最感兴趣的任务进行优化。

最佳做法是针对性能优化工作簿。有关如何优化工作簿的详细信息和资源，请参见[优化工作簿性能](https://help.tableau.com/current/pro/desktop/zh-cn/performance_tips.htm)。

## 此部分中的其他文章
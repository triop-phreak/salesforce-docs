---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ff56698c315cc10a3126f57b61fce538d252f9f1e46e8753ad5c13294349bda3
title: Performance Tuning
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/perf_tuning.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/perf_tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0b5b6aed25d031940b471622193c0a67fc788b932421fedbea40ae44ce32c75
description: Use collected performance data to identify ways to tune Tableau Server.
---
[Skip to main content](#main-content)

# Performance Tuning

This section describes how to use the performance data that you collect to identify ways to improve the performance of Tableau Server. Because no two server environments are identical, we can't provide hard and fast rules for tuning server performance. However, you can draw conclusions about performance from patterns in the data that you collected.

For example, are there recurring spikes? Do any of the patterns that you notice in the administrative views correspond to similar patterns in a monitoring tool? Observing patterns like this can guide you in testing and incremental tuning.

Most performance tuning for Tableau Server boils down to these general approaches:

- **[Optimize for User Traffic](https://help.tableau.com/v0.0/server-linux/en-us/perf_optimize_user_traffic.htm):** This tunes the server to respond to user requests and to display views quickly.
- **[Optimize for Extracts](https://help.tableau.com/v0.0/server-linux/en-us/perf_optimize_extracts.htm):** This tunes the server to refresh extracts for published data sources. You might want to optimize for extract refreshes if your organization has a lot of data and the data needs to be as up to date as possible.
- **[Optimize for Extract Query-Heavy Environments](https://help.tableau.com/v0.0/server-linux/en-us/perf_tuning_long_queries_for_extracts.htm):** This is a specialized server configuration to optimize for query performance of workbooks that use extracts as their data source.

Rendering views and refreshing extracts generate the most load on the server, so you should optimize for the task that your organization is most interested in.

As a best practice, optimize your workbooks for performance. For more information and resources on how to optimize your workbooks, see [Optimize Workbook Performance](https://help.tableau.com/current/pro/desktop/en-us/performance_tips.htm).

## Other articles in this section
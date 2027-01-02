---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 818198f1544115cec6a227eb66f44465c13b0d104ece3e8bcf411ae5072aa090
title: Performance Tuning
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/perf_tuning.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/perf_tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 746c9efddd79ca0bcf20aababb4c444f0785652bfe2a06878fdc198a5e824776
description: Use collected performance data to identify ways to tune Tableau Server.
---
[Skip to main content](#main-content)

# Performance Tuning

This section describes how to use the performance data that you collect to identify ways to improve the performance of Tableau Server. Because no two server environments are identical, we can't provide hard and fast rules for tuning server performance. However, you can draw conclusions about performance from patterns in the data that you collected.

For example, are there recurring spikes? Do any of the patterns that you notice in the administrative views correspond to similar patterns in a monitoring tool? Observing patterns like this can guide you in testing and incremental tuning.

Most performance tuning for Tableau Server boils down to these general approaches:

- **[Optimise for User Traffic](https://help.tableau.com/current/server-linux/en-gb/perf_optimize_user_traffic.htm):** This tunes the server to respond to user requests and to display views quickly.
- **[Optimise for Extracts](https://help.tableau.com/current/server-linux/en-gb/perf_optimize_extracts.htm):** This tunes the server to refresh extracts for published data sources. You might want to optimise for extract refreshes if your organisation has a lot of data and the data needs to be as up to date as possible.
- **[Optimise for Extract Query-Heavy Environments](https://help.tableau.com/current/server-linux/en-gb/perf_tuning_long_queries_for_extracts.htm):** This is a specialised server configuration to optimise for query performance of workbooks that use extracts as their data source.

Rendering views and refreshing extracts generate the most load on the server, so you should optimise for the task that your organisation is most interested in.

As a best practice, optimise your workbooks for performance. For more information and resources on how to optimise your workbooks, see [Optimise Workbook Performance](https://help.tableau.com/current/pro/desktop/en-gb/performance_tips.htm).

## Other articles in this section
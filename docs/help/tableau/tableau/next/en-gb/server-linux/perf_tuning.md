---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 81d05fc111419ee9d91ed75ba768f000bf53668931431820670bd0d535255f32
title: Performance Tuning
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/perf_tuning.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/perf_tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fdc0c14c6927aa656d693ae59b3fba3a46c2b9763e0b800c5298a95361b11b65
description: Use collected performance data to identify ways to tune Tableau Server.
---
[Skip to main content](#main-content)

# Performance Tuning

This section describes how to use the performance data that you collect to identify ways to improve the performance of Tableau Server. Because no two server environments are identical, we can't provide hard and fast rules for tuning server performance. However, you can draw conclusions about performance from patterns in the data that you collected.

For example, are there recurring spikes? Do any of the patterns that you notice in the administrative views correspond to similar patterns in a monitoring tool? Observing patterns like this can guide you in testing and incremental tuning.

Most performance tuning for Tableau Server boils down to these general approaches:

- **[Optimise for User Traffic](https://help.tableau.com/v0.0/server-linux/en-gb/perf_optimize_user_traffic.htm):** This tunes the server to respond to user requests and to display views quickly.
- **[Optimise for Extracts](https://help.tableau.com/v0.0/server-linux/en-gb/perf_optimize_extracts.htm):** This tunes the server to refresh extracts for published data sources. You might want to optimise for extract refreshes if your organisation has a lot of data and the data needs to be as up to date as possible.
- **[Optimise for Extract Query-Heavy Environments](https://help.tableau.com/v0.0/server-linux/en-gb/perf_tuning_long_queries_for_extracts.htm):** This is a specialised server configuration to optimise for query performance of workbooks that use extracts as their data source.

Rendering views and refreshing extracts generate the most load on the server, so you should optimise for the task that your organisation is most interested in.

As a best practice, optimise your workbooks for performance. For more information and resources on how to optimise your workbooks, see [Optimise Workbook Performance](https://help.tableau.com/current/pro/desktop/en-gb/performance_tips.htm).

## Other articles in this section
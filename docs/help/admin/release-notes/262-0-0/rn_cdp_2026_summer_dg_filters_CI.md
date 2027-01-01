---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 680cfacc6d7e4d731a378b1f239d1038fcddf16c97125e482899168af5aa78d7
title: Configure Sort and Limit Filters for Calculated Insight Nodes in Data Graphs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_dg_filters_CI.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_dg_filters_CI.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d07bc9e94d77c42c195207fdddd6fd3f48cb8430f06ede383e9b2632332bacc
description: Limit the number of records included at a calculated insight (CI) node in your data graph's JSON output with sort and limit filters. Specify a sort field and sort order to control which records are prioritized. You can now apply the sort and limit filter previously available only for data model object (DMO) nodes to CI nodes.
products:
  - Cross Cloud
release: "262"
---
# Configure Sort and Limit Filters for Calculated Insight Nodes in Data Graphs

Limit the number of records included at a calculated insight (CI) node in your data graph's JSON output with sort and limit filters. Specify a sort field and sort order to control which records are prioritized. You can now apply the sort and limit filter previously available only for data model object (DMO) nodes to CI nodes.

**Where:** This change applies to Data 360 in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available starting in June 2026.

**Why:** Full calculated insight records in a data graph can inflate data volume. Sort and limit filters for CI nodes enforce a strict record limit with custom sorting directly at the CI node level, so only the most relevant records appear in query results and avoid duplicate data or an increased payload size.

**How:** Sort and limit filter configuration for CI nodes is available through the Connect API only. To configure sort and limit filters for a CI node, retrieve your data graph metadata using the Connect API. Add the sort and limit filter configuration to the CI node, and specify your sort field, sort order, and record limit. Send the update request to rebuild the data graph

Sort and limit filters for CI nodes are opt-in. Unlike DMO nodes, which default to primary key sorting with a 100 record limit, CI nodes require explicit filter configuration.

After you set sort and limit filters on a CI node, you can update the configuration, but you can’t remove it entirely.

#### See Also

- [_Salesforce Help_: Manage Data Returned in Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_limit_child_records_data_graph.htm&language=en_US)
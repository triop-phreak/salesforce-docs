---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d83d5939ed3f623986624d1873fc855cd7126c663716f00dc95298765bafdf0f
title: Reuse Results for Data 360 Live Queries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_reuse_results_for_data360_queries.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_reuse_results_for_data360_queries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5507724f8980e03be5f01988bb9182d074eb59e3db67c8fde40a152c59e4f05
description: Balance dashboard performance and data freshness by configuring how long to reuse query results. CRM Analytics reuses results when you run the same query with the same data access. This reuse improves dashboard responsiveness and reduces repeated queries. Set how long results remain valid before retrieving fresh data.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Reuse Results for Data 360 Live Queries

Balance dashboard performance and data freshness by configuring how long to reuse query results. CRM Analytics reuses results when you run the same query with the same data access. This reuse improves dashboard responsiveness and reduces repeated queries. Set how long results remain valid before retrieving fresh data.

Data 360 typically doesn't use the cache for Bring Your Own Lake (BYOL) sources or for queries that include volatile functions (for example, now()), because it doesn't track underlying changes.

When you configure result reuse, you opt to use a snapshot for these scenarios instead of constantly querying the source. Reusing results reduces processing costs because Data 360 computes a single record instead of the full dataset.

- **[Configure Result Reuse for Data 360 Live Queries](https://help.salesforce.com/s/articleView?id=analytics.bi_configure_results_reuse_for_data360_queries.htm&release=264.0.0&type=5)**  
    Improve dashboard responsiveness by allowing results to be reused for a defined duration.
- **[Considerations and Limitations for Result Reuse in Data 360 Live Queries](https://help.salesforce.com/s/articleView?id=analytics.bi_result_reuse_considerations_limitations.htm&release=264.0.0&type=5)**  
    Keep these considerations and limitations in mind before reusing results for Data 360 live queries.
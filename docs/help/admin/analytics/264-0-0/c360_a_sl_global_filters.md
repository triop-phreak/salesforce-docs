---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae887684a14e5ba85e69b7de5da00a8be986ff78f50da5117d48eca9ebe2ca0e
title: Global Filters in Tableau Semantics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_global_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_global_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d060e985cd1d7e0a1d1c65ac94982f4ef6ef0796cb836c17397e75b6c6e48a4
description: Create global filters to ensure that all reports share the same focused, consistent baseline data. By restricting data at the model level, you filter out irrelevant records before they reach any downstream visualization.
products:
  - Data 360
release: "264"
---
# Global Filters in Tableau Semantics

Create global filters to ensure that all reports share the same focused, consistent baseline data. By restricting data at the model level, you filter out irrelevant records before they reach any downstream visualization.

For example, a global filter where Account Type equals Customer automatically excludes prospects and vendors from all queries.

Global filters are designed for data relevance. To filter out sensitive information for security purposes, use [Data Cloud policies](https://help.salesforce.com/s/articleView?id=data.c360_a_policy_based_governance_dg.htm&type=5&language=en_US) instead.

- **[Create a Global Filter](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_global_filters_create.htm&release=264.0.0&type=5)**  
    Create a global filter in your semantic model to get a focused view of your data. The semantic model applies the global filter before any other filters that are manually added.
- **[Edit or Delete a Global Filter](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_global_filters_edit.htm&release=264.0.0&type=5)**  
    You can modify or delete a filter in your semantic model.
- **[Combine Multiple Global Filters](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_global_filters_logic.htm&release=264.0.0&type=5)**  
    If you want to use more than one global filter, configure the relationship between them to control how they work together.
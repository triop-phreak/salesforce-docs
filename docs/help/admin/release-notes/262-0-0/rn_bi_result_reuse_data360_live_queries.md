---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5008671411b3f786ac33098c88cfd7d4f74f24c2e6a2f0402a4faaa186c18bea
title: Improve Dashboard Responsiveness with Result Reuse for Data 360 Live Queries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_bi_result_reuse_data360_live_queries.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_result_reuse_data360_live_queries.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1595535c21ddebb33126c0aa705c0ad224003d77c239b5ccba67cb56f0113c3
description: Reduce processing costs and balance data freshness by configuring how long to retain query results. When you run a query with identical data access, CRM Analytics retrieves the previous results. This reuse speeds up load times, especially for large or complex queries.
products:
  - Cross Cloud
release: "262"
---
# Improve Dashboard Responsiveness with Result Reuse for Data 360 Live Queries

Reduce processing costs and balance data freshness by configuring how long to retain query results. When you run a query with identical data access, CRM Analytics retrieves the previous results. This reuse speeds up load times, especially for large or complex queries.

**Where:** This change applies to CRM Analytics in Lightning Experience and Salesforce Classic. CRM Analytics is available in Developer Edition and for an extra cost in Enterprise, Performance, and Unlimited editions.

**How:** From Setup, in the Quick Find box, enter Analytics, and then select **Settings**. Select **Reuse previously retrieved results for Data 360 live queries**, and then enter a reuse duration between 1 and 24 hours.

#### See Also

- [_Salesforce Help_: Reuse Results for Data 360 Live Queries](https://help.salesforce.com/s/articleView?id=analytics.bi_reuse_results_for_data360_queries.htm&language=en_US)
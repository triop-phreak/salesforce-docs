---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24311028b4cabc962a64042adde202e6f397a7eecd6b874747d19e835ffd3dcd
title: Enhance Data with Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_data_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_data_insights.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9381392813e5340ad3c1911888fa20ac222b65f13bd52edb65d56fcf40dcf43d
description: Get the most out of your data in Data 360 by creating calculated, streaming, or real-time insights.
products:
  - Cross Cloud
release: "262"
---
# Enhance Data with Insights

Get the most out of your data in Data 360 by creating calculated, streaming, or real-time insights.

- **[Improve Query Performance on Materialized DMOs with Secondary Indexes](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_secondary_indexes_materialized_dmos.htm&release=262.0.0&type=5)**  
    Create secondary indexes on materialized Data Model Objects (DMOs) to significantly improve query performance and reduce credit usage when filtering or joining on non-primary key fields. Previously, secondary indexes were only available for Data Lake Objects (DLOs). Now you can create secondary indexes on materialized DMOs (Derived, Bridge, or Transform types). This improvement is especially valuable for queries on customer segments, aggregated metrics, or large DMOs with fields containing distinct values like customer IDs, email addresses, or zip codes.
- **[Enable Advanced Data Manipulation for Your Real-Time Insights](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_realtime_insights_advanced_functions.htm&release=262.0.0&type=5)**  
    You can now expand the analytical power of your Real-Time Insights by incorporating advanced data manipulation functions. This update enables more powerful aggregations such as Min and Max directly in the Aggregate node for instant data analysis. Additionally, you can now use the Case node for conditional logic and several Transform node functions, including string manipulation and data cleansing with RTrim, LTrim, Trim, Lowercase, Uppercase, and Null If.
- **[Run Queries with the Data 360 Direct API](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_query_direct_api.htm&release=262.0.0&type=5)**  
    Execute SQL queries directly against your Data 360 data with the new Data 360 Direct API. This API is optimized for high-volume integrations and bulk-extraction workloads of Data 360 data.
- **[Explore Your Data with the Data 360 Data Q&A Agent](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_data_qna_agent_ga.htm&release=262.0.0&type=5)**  
    Ask questions about your Data 360 data in natural language and get answers without writing SQL. The Data Q&A Agent interprets your question, generates and runs a SQL query, and returns an explanation, data table, and charts. Add semantic enrichments to improve the agent's understanding of your business terminology and calculations.
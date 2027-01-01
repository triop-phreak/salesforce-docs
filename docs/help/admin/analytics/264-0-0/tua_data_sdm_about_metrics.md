---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a319c56d0585a6285073fbd5bb3530f3aed9e2e39f82cdb68c648c36b347bfd
title: About Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_sdm_about_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c460900607f18a7a64d7325aadc8de58339b6639bce63a1b32ea7533beef828c
description: A metric is a business KPI that you can track over time and use to assess performance or business processes. A metric is derived from one or more measures. You can apply a sentiment to a metric (for example, up is good or bad), aggregation (for example, sum, non-cumulative, average, minimum, maximum), and other business contexts.
products:
  - Tableau Next
release: "264"
---
# About Metrics

A metric is a business KPI that you can track over time and use to assess performance or business processes. A metric is derived from one or more measures. You can apply a sentiment to a metric (for example, up is good or bad), aggregation (for example, sum, non-cumulative, average, minimum, maximum), and other business contexts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

In some cases, a metric has a behavior that is applied across all queries. For example, GDP is a metric that can only be calculated on a country level, and it should be calculated this way in different views of data.

Sub-metrics are detailed performance indicators that provide additional granularity to a main metric. They allow you to break down primary metrics into more specific, actionable data points, offering deeper insights and more precise analysis.

You can store metrics and reuse them across different experiences, while using semantic queries to visualize metrics over time.

Metrics can also be created directly in the Semantic Layer tab in Data 360. For more information, see [Create a Metric for a Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm&language=en_US).

- **[Add a Metric to a Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_add_metrics.htm&release=264.0.0&type=5)**  
    Within Tableau Next, create a metric based on a semantic model.
- **[Use Metric Templates from Marketplace](https://help.salesforce.com/s/articleView?id=analytics.tua_data_metrics_use_marketplace.htm&release=264.0.0&type=5)**  
    Creating effective metric insights is essential for monitoring performance and driving business decisions. You have two primary options for building these insights, developing custom key performance indicators (KPIs) from scratch or by using a pre-configured metrics template. Tableau Next metric templates offer a significant advantage by decreasing the time required to construct your KPIs.
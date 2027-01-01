---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b7a5918724ec37b114d2cca160976e84e64fd8da60e381a82881f0db990dcfa
title: Metrics in Tableau Semantics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d59545005e0bc53fafef1125819aa09c38542c65d9a651dff1bfe1ee4282a7fa
description: A metric is a KPI tracked over time, such as revenue over the past year. The core components of a metric are a measure or calculated field representing the KPI and a time dimension that tracks its progression over time.
products:
  - Data 360
release: "264"
---
# Metrics in Tableau Semantics

A metric is a KPI tracked over time, such as revenue over the past year. The core components of a metric are a measure or calculated field representing the KPI and a time dimension that tracks its progression over time.

For example, you can create a sales performance metric to track overall sales across all regions, helping you assess whether your business is meeting its targets over a set period.

Create metrics to have a single source of truth for all your business KPIs and to view the same metric in every dashboard, record page, or homepage of any platform.

For more granularity, you can add submetrics to a metric. For example, you can create a submetric for sales performance by product line to analyze how each product contributes to overall sales.

- **[Create a Metric for a Semantic Model in Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm&release=264.0.0&type=5)**  
    Create a metric to standardize how your organization measures performance.
- **[Set Data-Defined Goals](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_goal.htm&release=264.0.0&type=5)**  
    Data-defined goals are based on a measure in the semantic data model. With data-defined goals, anyone who filters or follows a sub-metric inherits the goal, and the goal stays synchronized when the source goal value changes. For example, you can create a data-defined goal based on the win rate measure. If the team has a data-defined win rate goal of 30%, and the West territory has its own goal of 28%, then users who filter the sub-metric to the West territory see the correct goal—28%. This way, users don’t need to create individual goals for each sub-metric, and your team stays in sync working towards the same goal. When a data-defined goal exists, individual goals for sub-metric can’t be created and vice versa.
- **[Submetric Goals in Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_goals.htm&release=264.0.0&type=5)**  
    Enhance your data with actionable insights by adding business goals to your submetrics. Tableau Semantics goals eliminate the need for external tools and manual processes. You can track your progress in real time, measure your progress consistently, and align data insights with business outcomes.
- **[Metrics and Goals in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_metrics.htm&release=264.0.0&type=5)**  
    A metric is a business KPI that you can track over time and use to assess performance or business processes. Sub-metrics are detailed performance indicators that provide additional granularity to a main metric. They allow you to break down primary metrics into more specific, actionable data points, offering deeper insights and more precise analysis.
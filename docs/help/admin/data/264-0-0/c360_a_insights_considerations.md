---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc4e7796d6ddae5c3d89fdf8166cbbe280aa19c4cba1df208a83c78025ce6fee
title: Authoring Considerations for Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_insights_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_insights_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 341e9425e9c47c541b2fceb05ad98f0d15b1f3cabf6c9043b99c130ef7749d66
description: With strategic planning your Data 360 insights deliver accurate, high-performance data visualizations for your business users. You can optimize your data processing with complex joins, relative time-windows, and advanced metric layering.
products:
  - Data 360
release: "264"
---
# Authoring Considerations for Insights

With strategic planning your Data 360 insights deliver accurate, high-performance data visualizations for your business users. You can optimize your data processing with complex joins, relative time-windows, and advanced metric layering.

These considerations help you select the right aggregation methods and date and time dimensions to maintain a reliable source of truth within your segments. Use the guidelines in this section to build scalable, multi-dimensional insights that drive actionable customer intelligence.

- For limitations and information about creating insights in a companion org, see [Data 360 Features on Companion Orgs](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_org_data_cloud_features.htm&release=264.0.0&type=5 "Use the Data Cloud One app on a companion org to access Data 360 features shared from a Data 360 home org. Full Access means that users with the appropriate permission set can create, update, and delete configurations for the feature on the org they’re logged into.").

- **[Define Relative Time-Window Metrics](https://help.salesforce.com/s/articleView?id=data.c360_a_insight_relative_time_metrics.htm&release=264.0.0&type=5)**  
    Get real-time Data Cloud insights with metrics based on rolling time windows. Determine metrics using relative timeframes, such as a specified number of past seconds, minutes, or days.
- **[Calculated Insights in Segmentation](https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights_in_segments.htm&release=264.0.0&type=5)**  
    Use a calculated insight to control data-driven insights in segmentation. You can also describe the calculated insight’s metrics and dimensions in a segmentation filter.
- **[Using the Join Clause for Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights_joins.htm&release=264.0.0&type=5)**  
    A calculated insight can simultaneously access multiple data model objects (DMOs). A calculated insight query that accesses multiple rows of the different DMOs at one time is called a join query. Data 360 supports four types of joins in a calculated insight: inner, left, right, and full.
- **[Metrics on Metrics](https://help.salesforce.com/s/articleView?id=data.c360_a_metrics_on_metrics.htm&release=264.0.0&type=5)**  
    Organize complex Calculated Insights (CI) SQL data into logical steps and stitch powerful workflows. With metrics on metrics you can improve and reuse metrics for multiple scenarios.
- **[Customer Data Subject Rights in Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_insights_data_subject_rights.htm&release=264.0.0&type=5)**  
    A customer’s data subject rights relate to the storage and use of their personal data. When an insight uses the individual data model object (DMO), Data 360 automatically applies your customers’ data subject rights requests to the insight output.
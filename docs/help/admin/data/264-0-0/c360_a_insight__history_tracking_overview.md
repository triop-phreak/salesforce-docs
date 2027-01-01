---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dddbdf7969dead589d6f129f4cce33c3b27fd68ad47ae535b405509d37b84f2e
title: Track Metrics with Calculated History Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_insight__history_tracking_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_insight__history_tracking_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4e8250e1fccd2c9c8b2b609b65d5e2e99733563c6aeb76ef6a38c8081f00aed
description: Track how your metrics evolve over time to make data-driven decisions.
products:
  - Data 360
release: "264"
---
# Track Metrics with Calculated History Insights

Track how your metrics evolve over time to make data-driven decisions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

Business metrics are essential for measuring success. However, important metrics like Sales Pipeline, Service Call Stats, or Brand Awareness Scores can be difficult to track over long periods of time. With calculated insight history in Data 360, you can see how these metrics and dimensions change over time..

Here's an example of how storing metric and dimensions using history tracking leads to more informed decisions. In this example, the source definition for Sales Pipeline is:

```
SELECT Region, Territory, Deal Stage, SUM(Opp Value) AS Pipeline Value
      FROM Opportunity
      GROUP BY Region, Territory, Deal Stage
```

When you turn on history tracking on a calculated insight, Data 360 creates a new calculated history insight. The calculated history insight captures data at a specific time and appends the calculated insight object values to the calculated history insight object.

![Overview of history tracking example.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_insight_history_track_overview.png)

As data in the source calculated insight changes, the calculated history insight tracks and records these changes. You can use Data Explorer to see your Calculated History Insights and how your company's data evolves over time. Use history tracking for use cases like these:

- Review which deal stage progression loses the most pipeline value
- Split or combine territories based on value trends
- Trend future value based on MoM, QoQ, YoY
- Compare Sales forecast to actual sales

![History tracking table showing how the data is made available on a schedule.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_insight_history_track_table.png)

## Get Started With History Tracking

- **[History Tracking Considerations](https://help.salesforce.com/s/articleView?id=data.c360_a_insight_history_tracking_considerations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind when using history tracking.
- **[Track Calculated Insight History](https://help.salesforce.com/s/articleView?id=data.c360_a_insight_apply_history_tracking.htm&release=264.0.0&type=5)**  
    When you start history tracking on a calculated insight, Data 360 creates a calculated history insight.
- **[Delete a History Tracking Calculated Insight](https://help.salesforce.com/s/articleView?id=data.c360_a_insight_delete_history_tracking.htm&release=264.0.0&type=5)**  
    If it’s no longer needed, you can delete a history tracking insight.
- **[Edit a History Tracking Calculated Insight](https://help.salesforce.com/s/articleView?id=data.c360_a_insight_history_track_edit.htm&release=264.0.0&type=5)**  
    You can modify the frequency, duration, and activation status of history tracking insights.
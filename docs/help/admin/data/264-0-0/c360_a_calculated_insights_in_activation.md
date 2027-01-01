---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fcb721dd21df6e712c314fd989680a51bb3e797cfb3826dbc321a9bcf4a8a74
title: Calculated Insights in Activation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_calculated_insights_in_activation.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights_in_activation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4827f1bc23a51da1a6fd713429b01599076f3a575c53c66792b37e48e9ab28d8
description: Use Data 360 Calculated Insights to enable activation journey decisions and message personalization.
products:
  - Data 360
release: "264"
---
# Calculated Insights in Activation

Use Data 360 Calculated Insights to enable activation journey decisions and message personalization.

Calculated Insights metrics can help drive content personalization in Marketing Cloud Engagement.

Drag your completed Calculated Insights metrics onto any new or existing activation. Add dimension filters to your Calculated Insights metric for more granular insights on an activation.

![Choosing a calculated insights stream for an activation target](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/CIforActivation.png)

Calculated Insights includes two different categories when creating metrics: aggregatable and non-aggregatable.

## Aggregatable Metrics

Dimension filters are optional for aggregatable metrics and you can still aggregate on the insight.

  
| Metric | Measure | Example |
| --- | --- | --- |
| DateTime | Total Purchases | Min = The first purchase ever made, and Max = Most recent purchase made |
| Numeric | Total Purchases | Sum = The number of total purchases made |

## Non-Aggregatable Metrics

At least one dimension filter is required for non-aggregatable metrics in order to narrow down the attribute to one specific value.

- Text
- Numeric

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

If the ‘Purchase Rank’ measure = 1, the ‘Product’ dimension = Pizza, and the ‘Date’ dimension = January, you can find one specific value since you added dimensions to the attribute. If you just had the ‘Purchase Rank’ measure, that itself is non-aggregatable and there would be no value.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

If a dimension filter is a Date or DateTime for non-aggregatable metrics, the insight appears but the non-aggregatable metric is hidden. All aggregate metrics are available to be added as attributes still.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c8d482cf21372166b29cc25427cc35ad6dd623df6bb6a2a785be7f48beb3970
title: Explore a First-Order Insight for a Date Variable
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_insight_variable_date.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_insight_variable_date.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bc0777aeac6e47fc22a9463324d1205c06c6b2baa8840a6a549e1e74d0beebe
description: When you select a date variable, Einstein displays a chart with the date variable along the horizontal axis.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Explore a First-Order Insight for a Date Variable

When you select a date variable, Einstein displays a chart with the date variable along the horizontal axis.

The following example shows a descriptive insight with a date explanatory variable.

![Descriptive line chart, showing dates on the horizontal axis](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_insight_variable_date.png)

To help orient you to what this chart reveals, refer to the headline on the left. In the chart, generally look for blue bars, starting from left to right.

Chart Axes  
| Axis | Description |
| --- | --- |
| Horizontal | _Explanatory Variable_ (date) for this insight. Sorted chronologically from left to right. |
| Vertical | _Outcome Variable_ for this model. |

To see statistical details, hover over a bar in the chart. The word Condition refers to what’s described in the insight heading.

Hover-Over Details  
| Field | Description |
| --- | --- |
| **Total** | Sum of Outcome Variable for all observations that meet the Condition. |
| **Count** | Number of observations that meet the Condition. |
| **Different from Average** | The average for Condition minus the global average. |
| **Outcome Variable** | Average of Outcome Variable for all observations that meet the Condition (**Sum** / **Count**). |
| **Global Average** | Global average of all variables. |
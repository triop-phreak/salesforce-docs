---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d45723a0820f21d3d57ff2b7ed602d7ba1e40d07b760cc95633b977e87890409
title: R2 Quality Alert
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_quality_alert_r2.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_quality_alert_r2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cc530e418290fc11bd172b30b31d504a7ffa38dc548c58dad21cca5bd4e5e30
description: Indicates that this model's R2 metric is so high or low that it warrants further examination.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# R2 Quality Alert

Indicates that this model's R2 metric is so high or low that it warrants further examination.

## Actions to Consider

- A low R2 indicates that the model doesn’t perform much better than random guessing. Consider improving the model before deploying it.
- A high R2 indicates that the model performs so well that data leakage can be a factor. Investigate and remove any variables that are implicated in data leakage.

## Detection Methodology

Einstein Discovery automatically alerts you when it detects an R2 with a value of:

- Below 0.1 (low)
- Above 0.95 (high)

#### See Also

- [Handle Quality Alerts](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_quality_alert.htm&release=264.0.0&type=5 "Einstein Discovery displays quality alerts when it detects issues in your training data, your model’s quality metrics, or during cross-validation.")
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a474e4d5f021af5c6ed822ad4d0e7faef09e2fbdfea2cb4fa7734a93550bacda
title: Area Under the Curve (AUC) Quality Alert
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_quality_alert_auc.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_quality_alert_auc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa9da7267fd4088de47f61d774308376563edaac58732373f830fb8244948c1a
description: Indicates that this binary classification model's AUC metric is so high or low that it warrants further examination.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Area Under the Curve (AUC) Quality Alert

Indicates that this binary classification model's AUC metric is so high or low that it warrants further examination.

## Actions to Consider

- A low AUC indicates that the model doesn’t perform much better than random guessing. Consider improving the model before deploying it.
- A high AUC indicates that the model performs so well that data leakage can be a factor. Investigate and remove any variables that are implicated in data leakage.

## Detection Methodology

Einstein Discovery automatically alerts you when it detects an AUC with a value of:

- Below 0.6 (low)
- Above 0.95 (high)

#### See Also

- [Handle Quality Alerts](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_quality_alert.htm&release=264.0.0&type=5 "Einstein Discovery displays quality alerts when it detects issues in your training data, your model’s quality metrics, or during cross-validation.")
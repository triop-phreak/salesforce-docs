---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d535584b0f33317a5814265efa1d826ffaba013eabea7d2033ade7421257f7b1
title: Cross-Validation Failure Alert
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_quality_alert_cross_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_quality_alert_cross_validation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e560ece13773edbe452fe6fd465138aebbf3e3a41064c10c84740687475724b
description: Indicates that cross-validation failed for this model.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Cross-Validation Failure Alert

Indicates that cross-validation failed for this model.

## Actions to Consider

One of the folds in K-fold cross-validation performed very differently from the other folds. Investigate your training data for outliers or anomalous data and filter accordingly.

## Detection Methodology

Einstein Discovery automatically alerts you when it detects a significant performance difference in one of the folds.

#### See Also

- [Handle Quality Alerts](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_quality_alert.htm&release=264.0.0&type=5 "Einstein Discovery displays quality alerts when it detects issues in your training data, your model’s quality metrics, or during cross-validation.")
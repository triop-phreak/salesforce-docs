---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a3dce3fe1531957bc80552a348e240e45f7211e72b88441e86d0afab67fb18b
title: Strongest Predictors Alert
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_data_alert_correlation_high.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_correlation_high.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 034bf6903719f44375d0d9ae5b39ca0906b4f25d6139dee47250efda40e098d2
description: Indicates a variable that is so highly correlated to the outcome that it must be examined for possible data leakage. Leakage occurs when the data used to train your model includes one or more variables that contain the information that you are trying to predict.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Strongest Predictors Alert

Indicates a variable that is so highly correlated to the outcome that it must be examined for possible data leakage. Leakage occurs when the data used to train your model includes one or more variables that contain the information that you are trying to predict.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

## Actions to Consider

A very high correlation (especially greater than 80%) can indicate possible data leakage. Consider excluding a variable from the model if, for example:

- there is an obvious mathematical relationship between this variable and the outcome (for example Cost and Price), or
- if the variable is known only after the outcome is known (for example Reason for Churn in a customer churn analysis)

## Detection Methodology

Einstein Discovery raises this data alert for a variable when its R-squared value with the outcome variable exceeds 0.3.

#### See Also

- [Handle Quality Alerts](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_quality_alert.htm&release=264.0.0&type=5 "Einstein Discovery displays quality alerts when it detects issues in your training data, your model’s quality metrics, or during cross-validation.")
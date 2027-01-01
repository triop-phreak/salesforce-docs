---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 629545565f6f946c314797a7e527eb4249571f01fbe60b0f47131decd89146f2
title: Potential Data Leakage Alert
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_data_alert_values_constant.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_values_constant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb1abc2eaeab5e5d0c29d190e171e5835483cea61791fb11700cfed48ae7246a
description: Indicates that a value in an explanatory variable always results in the same outcome value, which can indicate data leakage. Data leakage occurs when your training data contains the information that you’re trying to predict. Leakage results in models that score optimistically high in training but perform less accurately on live data. To produce more realistic models that perform better at predicting outcomes, investigate and remove leaky predictor variables from your model.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Potential Data Leakage Alert

Indicates that a value in an explanatory variable always results in the same outcome value, which can indicate data leakage. Data leakage occurs when your training data contains the information that you’re trying to predict. Leakage results in models that score optimistically high in training but perform less accurately on live data. To produce more realistic models that perform better at predicting outcomes, investigate and remove leaky predictor variables from your model.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

## Actions to Consider

Investigate the variable for data leakage. If found, exclude the variable from the model.

## Detection Methodology

Einstein Discovery automatically alerts you when it detects that an explanatory variable always leads to the same outcome.

#### See Also

- [Handle Quality Alerts](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_quality_alert.htm&release=264.0.0&type=5 "Einstein Discovery displays quality alerts when it detects issues in your training data, your model’s quality metrics, or during cross-validation.")
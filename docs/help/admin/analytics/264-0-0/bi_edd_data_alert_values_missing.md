---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 742f4cf8584827504da117d09534f47db01616cb55f8ff6d5fb0fd02964408bc
title: Missing Values Alert
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_data_alert_values_missing.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_values_missing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98be8966b0cbba51b72feebb8681fb98263616e230a25efc5a16747dd374f88c
description: Indicates that a variable is missing a high percentage of values, which can lower the quality of your insights or model.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Missing Values Alert

Indicates that a variable is missing a high percentage of values, which can lower the quality of your insights or model.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

## Actions to Consider

- For numeric variables, consider imputing missing values by configuring statistical imputation on a numeric variable. To learn more, see [Replace Missing Numerical Values](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_impute.htm&release=264.0.0&type=5 "Einstein Discovery allows you to replace missing numerical values in your model. Use the Replace Missing Variables transformation to enable statistical imputation on a numeric variable. Einstein Discovery automatically replaces missing values with data derived from another subset of your data.").
- Add the missing values in data prep and refresh your training data.
- Add the missing values in the source system and refresh your training data.

## Detection Methodology

Einstein Discovery raises this data alert for a variable when a threshold percentage of the values are unspecified.

#### See Also

- [Handle Quality Alerts](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_quality_alert.htm&release=264.0.0&type=5 "Einstein Discovery displays quality alerts when it detects issues in your training data, your model’s quality metrics, or during cross-validation.")
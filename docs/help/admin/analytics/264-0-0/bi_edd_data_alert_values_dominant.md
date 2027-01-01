---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 074ac109245e42c4c238cdcc30beae1027a9575dda0b4995174164bcc799b53f
title: Dominant Values Alert
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_data_alert_values_dominant.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_values_dominant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2f64c5658de23b489b58a41875936bef37d28b7b9ae60e28dd11461b372aeb6
description: Indicates that most values in a variable are in the same category, which can limit its contribution to the analysis.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Dominant Values Alert

Indicates that most values in a variable are in the same category, which can limit its contribution to the analysis.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

## Actions to Consider

Consider updating this variable in the dataset with a more even distribution of data values. Alternatively, consider removing the variable from the model.

## Detection Methodology

Einstein Discovery raises this data alert for a variable when one value occurs 90% of the time (the value has a relative frequency of 0.9 or higher).

#### See Also

- [Handle Quality Alerts](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_quality_alert.htm&release=264.0.0&type=5 "Einstein Discovery displays quality alerts when it detects issues in your training data, your model’s quality metrics, or during cross-validation.")
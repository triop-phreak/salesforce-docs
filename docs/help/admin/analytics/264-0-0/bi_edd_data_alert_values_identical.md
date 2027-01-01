---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 566e16334113f0b7d7f855bc0475a19e5188d3cbd113fe1e005ccec394e8a5c1
title: Identical Values Alert
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_data_alert_values_identical.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_values_identical.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 186b569c4992c6de08f8c1039478783432d9af969f379632cda8851c28da2536
description: Indicates that all values in a variable are identical.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Identical Values Alert

Indicates that all values in a variable are identical.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

## Action to Consider

Remove the variable from the model. Keeping it adds no value to the analysis and increases the complexity of the model with no additional benefit.

## Detection Methodology

Einstein Discovery raises this data alert for a variable when it contains only one value.

#### See Also

- [Handle Quality Alerts](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_quality_alert.htm&release=264.0.0&type=5 "Einstein Discovery displays quality alerts when it detects issues in your training data, your model’s quality metrics, or during cross-validation.")
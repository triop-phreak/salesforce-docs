---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 717cf5d837ef37ec0d8cbf7d71c505db5c67a8c4126d0343efb2444608c173b7
title: No Correlation Alert
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_data_alert_correlation_no.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_correlation_no.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ffc01afb7d28ac368e679b3928d9b050a31607c9705bc304d8167cdfce303b4
description: Indicates that this variable explains no variation in the outcome and has no statistical significance.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# No Correlation Alert

Indicates that this variable explains no variation in the outcome and has no statistical significance.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

## Action to Consider

Exclude this variable from the model. Keeping it adds no value to the analysis and increases the complexity of the model with no additional benefit.

## Detection Methodology

Einstein Discovery automatically alerts you when it detects a variable with no correlation to the outcome.

#### See Also

- [Handle Quality Alerts](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_quality_alert.htm&release=264.0.0&type=5 "Einstein Discovery displays quality alerts when it detects issues in your training data, your model’s quality metrics, or during cross-validation.")
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f4412334f27d573dc6b6dc5d428d242b31e9f3c3ffdf68d2b6e8edbeed8b59a
title: Disparate Impact Alert
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_data_alert_disparate_impact.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_disparate_impact.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05b0a56f105c37cf057fdcefcc286736597a5c5360075c79188babb65e365b09
description: Indicates that there is a significant discrepancy in the way different classes are being treated, which can signal bias.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Disparate Impact Alert

Indicates that there is a significant discrepancy in the way different classes are being treated, which can signal bias.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Disparate impact is detected only for variables marked as sensitive. The alert appears as a subtab on an insight card associated with the sensitive variable.

## Actions to Consider

Investigate the variable further to determine whether it's reflecting discriminatory practices. Consider removing any biased variables from your story to remove their influence and to produce more ethical and accountable insights and models. To learn more, see [Detect and Remove Bias from a Model](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_bias.htm&release=264.0.0&type=5 "Einstein Discovery helps you practice ethical use of AI by detecting bias in your data so that you can remove its distorting effects on your analysis and predictions. Bias indicates that variables are being treated unequally in your model.").

## Detection Methodology

Einstein Discovery raises this data alert when, for a sensitive variable, the selection data for one group is less than 80% of the group with the highest selection rate. The 80% threshold is the widely used standard for detecting disparate impact.

#### See Also

- [Handle Quality Alerts](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_quality_alert.htm&release=264.0.0&type=5 "Einstein Discovery displays quality alerts when it detects issues in your training data, your model’s quality metrics, or during cross-validation.")
- [Detect and Remove Bias from a Model](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_bias.htm&release=264.0.0&type=5 "Einstein Discovery helps you practice ethical use of AI by detecting bias in your data so that you can remove its distorting effects on your analysis and predictions. Bias indicates that variables are being treated unequally in your model.")
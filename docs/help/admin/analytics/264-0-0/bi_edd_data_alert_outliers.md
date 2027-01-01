---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e89ecd9f54a57b17367492a95a9e41669f17b2e46a69e45c4de0775631ea8868
title: Outliers Alert
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_data_alert_outliers.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_outliers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 542488273c8c9cd8e33c979ca7880edacc4f2e70ff3527ae960c9b7bb448ea22
description: Indicates the presence of uncommonly large or small numbers, potentially from data entry errors or rare events. Outliers influence averages, which can affect the accuracy of insights, predictions, and improvements.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Outliers Alert

Indicates the presence of uncommonly large or small numbers, potentially from data entry errors or rare events. Outliers influence averages, which can affect the accuracy of insights, predictions, and improvements.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

## Actions to Consider

There are two types of outliers:

- incorrect values due to data entry errors, process errors, or other problems
- correct values that reflect an extraordinary, non-recurring event, or infrequent event

Investigate deeper to determine which outliers to keep and which to omit from your model. Exclude incorrect values from your model and consider fixing them at the source.

## Detection Methodology

For a variable, Einstein Discovery:

- calculates the global mean and global standard deviation of its values
- designates an outlier as any value that is greater than, or less than, five standard deviations away from the global mean

The alert indicates that at least one outlier was detected.

#### See Also

- [Handle Quality Alerts](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_quality_alert.htm&release=264.0.0&type=5 "Einstein Discovery displays quality alerts when it detects issues in your training data, your model’s quality metrics, or during cross-validation.")
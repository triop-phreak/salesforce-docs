---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89859b1cd0122032626530fdb998917db39fa84c5cee3d1d9c16e4908e0c019a
title: Recommended Buckets Alert
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_data_alert_buckets.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_buckets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 510bcb09b32e2e9aea7f6f0107d299e4800ee36ebd22ba7ebb6e4cfae4d063a7
description: Indicates that, for a numerical value, Einstein Discovery devised an alternative set of buckets (grouping of data points based on ranges).
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Recommended Buckets Alert

Indicates that, for a numerical value, Einstein Discovery devised an alternative set of buckets (grouping of data points based on ranges).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

## Actions to Consider

Bucketing is key to making your insights interpretable. Try using the recommended buckets in your model to see whether they improve the interpretability of your insights.

## Detection Methodology

Einstein Discovery uses Kernel Clustering Density, an unsupervised machine learning algorithm, to analyze numerical data. The alert indicates that the clustering algorithm determined an alternate set of bucket ranges (not the default bucketing by decile or quartile).

#### See Also

- [Handle Quality Alerts](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_quality_alert.htm&release=264.0.0&type=5 "Einstein Discovery displays quality alerts when it detects issues in your training data, your model’s quality metrics, or during cross-validation.")